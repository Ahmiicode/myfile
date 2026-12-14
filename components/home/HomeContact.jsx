'use client';

import { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { submitContact } from "@/lib/submitContact";
import { SITE } from "@/lib/seo";

const field =
  "w-full rounded-2xl border border-white/10 bg-[#09090B] px-5 py-4 text-sm text-[#F4F4F5] placeholder:text-[#A1A1AA]/60 outline-none transition-colors focus:border-[#8B5CF6]";
const label = "mb-2 block text-xs font-bold uppercase tracking-widest text-[#A1A1AA]";

export default function HomeContact() {
  const [method, setMethod] = useState("email");
  const [result, setResult] = useState("");
  const [sending, setSending] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setSending(true);
    if (method !== "whatsapp") setResult("Sending...");
    const outcome = await submitContact(new FormData(form), method);
    if (outcome.whatsappUrl) window.open(outcome.whatsappUrl, "_blank");
    setResult(outcome.message);
    if (outcome.ok) form.reset();
    setSending(false);
  };

  return (
    <section id="contact" className="relative scroll-mt-8 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#18181B] p-6 shadow-[0_0_80px_-30px_#8B5CF6] sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8B5CF6]/20 blur-[100px]" aria-hidden="true" />
          <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-[#8B5CF6]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
                Contact
              </p>
              <h2 className="text-4xl font-bold leading-[1.05] tracking-tighter text-[#F4F4F5] sm:text-5xl">
                Let&apos;s build <span className="text-[#C4B5FD]">something great.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#A1A1AA]">
                Tell me about your project and I&apos;ll reply with questions and a quotation.
              </p>
              <div className="mt-8 space-y-3">
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#09090B] p-4 transition-colors hover:border-[#8B5CF6]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#C4B5FD]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="break-all text-sm font-bold text-[#F4F4F5]">{SITE.email}</span>
                </a>
                <a href="https://wa.me/923273217355" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#09090B] p-4 transition-colors hover:border-[#8B5CF6]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#C4B5FD]"><MessageCircle className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="text-sm font-bold text-[#F4F4F5]">Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <form onSubmit={onSubmit}>
              <div className="mb-6 inline-flex rounded-2xl border border-white/10 bg-[#09090B] p-1" role="group" aria-label="Contact method">
                {[
                  { id: "email", text: "Send Email" },
                  { id: "whatsapp", text: "WhatsApp" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    aria-pressed={method === m.id}
                    className={`rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all ${
                      method === m.id ? "bg-[#8B5CF6] text-[#09090B]" : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                    }`}
                  >
                    {m.text}
                  </button>
                ))}
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="home-name" className={label}>Your name</label>
                  <input id="home-name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={field} />
                </div>
                <div>
                  <label htmlFor="home-email" className={label}>Your email</label>
                  <input id="home-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="home-subject" className={label}>Subject</label>
                <input id="home-subject" name="subject" type="text" required placeholder="e.g. New Shopify store, custom CRM" className={field} />
              </div>
              <div className="mt-5">
                <label htmlFor="home-message" className={label}>Project details</label>
                <textarea id="home-message" name="message" rows={5} required placeholder="Tell me about your goals and timeline..." className={field} />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#8B5CF6] px-8 py-4 text-sm font-bold uppercase tracking-widest text-[#09090B] shadow-[0_0_40px_-8px_#8B5CF6] transition-all hover:-translate-y-0.5 hover:bg-[#C4B5FD] disabled:opacity-60"
              >
                {method === "whatsapp" ? "Send to WhatsApp" : "Send Email"} <Send className="h-4 w-4" aria-hidden="true" />
              </button>
              <p role="status" aria-live="polite" className="mt-4 min-h-6 text-center text-sm font-semibold text-[#C4B5FD]">
                {result}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
