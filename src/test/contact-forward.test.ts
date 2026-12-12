import { describe, expect, it, vi } from "vitest";
import { forwardContact } from "@/lib/contact-forward.server";

const message = { name: "Test Visitor", email: "visitor@example.com", message: "Please contact me about a project." };

describe("contact delivery", () => {
  it("always forwards to the owner's Gmail and preserves visitor reply-to", async () => {
    const request = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({ success: "true" })));
    expect(await forwardContact(message, "https://portfolio.example", request)).toBe(true);
    expect(request.mock.calls[0]?.[0]).toBe("https://formsubmit.co/ajax/haseebsafdardev@gmail.com");
    const options = request.mock.calls[0]?.[1];
    expect(JSON.parse(String(options?.body))._replyto).toBe("visitor@example.com");
  });
  it("does not claim forwarding when a relay returns a failure with HTTP 200", async () => {
    const request = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({ success: false })));
    expect(await forwardContact(message, "", request)).toBe(false);
  });
  it("retains failure status when forwarding is unavailable", async () => {
    const request = vi.fn<typeof fetch>().mockResolvedValue(new Response("Unavailable", { status: 503 }));
    expect(await forwardContact(message, "", request)).toBe(false);
  });
});