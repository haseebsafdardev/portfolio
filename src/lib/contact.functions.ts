import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

// Public endpoint: validates, stores a private backup, then forwards to the owner's Gmail.
export const submitContact = createServerFn({ method: "POST" })
  .validator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    // Bots fill the hidden field; pretend it worked and drop it.
    if (data.website) return { ok: true, forwarded: false };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("contact_messages")
      .insert({ name: data.name, email: data.email, subject: data.subject ?? null, message: data.message })
      .select("id")
      .single();
    if (error || !row) {
      console.error("contact insert failed", error?.message);
      throw new Error("Could not save the message");
    }

    const { getRequestHeader } = await import("@tanstack/react-start/server");
    const { forwardContact } = await import("./contact-forward.server");
    const forwarded = await forwardContact(data, getRequestHeader("origin") || "");
    return { ok: true, forwarded };
  });
