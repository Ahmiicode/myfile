import { SITE } from "@/lib/seo";

const WHATSAPP_NUMBER = "923273217355";
// Enquiries from the contact form are delivered to this inbox (via FormSubmit).
const FORM_RECIPIENT = "ahmednaeem0710@gmail.com";

// Shared by the /contact page form and the homepage form.
// Returns { message, ok, whatsappUrl? } and never throws.
export async function submitContact(formData, method) {
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");
  const subject = formData.get("subject");

  if (method === "whatsapp") {
    const text = encodeURIComponent(
      `Hi Ahmad, I am ${name}.\n\nEmail: ${email}\nSubject: ${subject}\n\nProject Details:\n${message}`
    );
    return {
      ok: true,
      message: "Redirecting to WhatsApp... 🚀",
      whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
    };
  }

  // Never leave the button on "Sending..." forever: give up after 15 seconds.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${FORM_RECIPIENT}`, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `New enquiry from ${name}: ${subject}`,
        _replyto: email,
        _template: "table",
        _captcha: "false",
      }),
    });
    const data = await response.json();
    if (response.ok && String(data.success) === "true") return { ok: true, message: "Message sent successfully 🚀" };
    return { ok: false, message: `Something went wrong. Please email me directly at ${SITE.email}.` };
  } catch {
    return { ok: false, message: `Could not send the message. Please email me directly at ${SITE.email}.` };
  } finally {
    clearTimeout(timer);
  }
}
