import { SITE } from "@/lib/seo";

const WHATSAPP_NUMBER = "923273217355";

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

  formData.append("access_key", "62cc866d-0c97-4530-8383-4a3b40aaff56");
  formData.append("from_name", "Builds By Ahmad website");

  try {
    const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
    const data = await response.json();
    if (data.success) return { ok: true, message: "Message sent successfully 🚀" };
    return { ok: false, message: `Something went wrong. Please email me directly at ${SITE.email}.` };
  } catch {
    return { ok: false, message: `Could not send the message. Please email me directly at ${SITE.email}.` };
  }
}
