export const OWNER_INBOX = "haseebsafdardev@gmail.com";

export async function forwardContact(
  message: { name: string; email: string; subject?: string | undefined; message: string },
  origin: string,
  request: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const response = await request(`https://formsubmit.co/ajax/${OWNER_INBOX}`, {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(origin ? { Origin: origin, Referer: `${origin}/contact` } : {}),
      },
      body: JSON.stringify({
        _subject: `Portfolio message: ${message.subject ?? `from ${message.name}`}`,
        _replyto: message.email,
        _template: "table",
        _captcha: "false",
        name: message.name,
        email: message.email,
        subject: message.subject ?? "",
        message: message.message,
      }),
    });
    if (!response.ok) return false;
    const result: unknown = await response.json();
    return typeof result === "object" && result !== null && "success" in result && (result.success === true || result.success === "true");
  } catch {
    console.error("Contact forwarding unavailable; message retained in storage");
    return false;
  }
}