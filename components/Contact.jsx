'use client';

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { submitContact } from "@/lib/submitContact";

const services = [
  "A business website",
  "An online store",
  "A custom web app or software",
  "An AI chatbot or automation",
  "Not sure yet",
];

const sizes = [
  { label: "Small", hint: "A simple site or landing page" },
  { label: "Medium", hint: "A multi-page site or online store" },
  { label: "Large", hint: "A custom app or larger system" },
];

const TOTAL = 3;

const field =
  "w-full rounded-xl border border-black/15 bg-white px-4 py-3.5 text-base outline-none transition-colors focus:border-[#2F4B3A]";

// One question at a time: what → how big → your details.
const Contact = () => {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [size, setSize] = useState("");
  const [method, setMethod] = useState("email");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // { ok, message }

  const pick = (setter, value) => {
    setter(value);
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(1);
    setService("");
    setSize("");
    setResult(null);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const details = (data.get("details") || "").toString().trim();

    const formData = new FormData();
    formData.append("name", data.get("name"));
    formData.append("email", data.get("email"));
    formData.append("subject", `${service} (${size})`);
    formData.append(
      "message",
      `Looking for: ${service}\nProject size: ${size}\n\n${details || "No extra details provided."}`
    );

    setSending(true);
    const outcome = await submitContact(formData, method);
    setSending(false);
    if (outcome.whatsappUrl) window.open(outcome.whatsappUrl, "_blank");
    setResult({ ok: outcome.ok, message: outcome.message });
  };

  const progress = result?.ok ? 100 : (step / TOTAL) * 100;

  return (
    <section id="contact" className="relative bg-[#F8F6F1] px-6 py-20 text-black md:px-[10%] md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F4B3A]">One question at a time</p>
        <h2 className="mt-3 text-4xl text-black md:text-5xl">
          Let&apos;s start a <span className="italic text-[#2F4B3A]">project.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-black/65 md:text-lg">
          Answer a few quick questions and I&apos;ll reply with questions and a quotation.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-black/10 bg-white p-6 shadow-sm md:p-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-black/50">
          {result?.ok ? "Done" : `Step ${step} of ${TOTAL}`}
        </p>
        <div className="mx-auto mt-3 h-1.5 w-40 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
          <motion.div
            className="h-full rounded-full bg-[#2F4B3A]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {result?.ok ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-10 text-center"
            >
              <h3 className="text-2xl text-black md:text-3xl">Thank you!</h3>
              <p className="mt-3 text-base text-black/65">{result.message}</p>
              <button type="button" onClick={reset} className="mt-6 text-sm font-semibold text-[#2F4B3A] underline underline-offset-4">
                Send another message
              </button>
            </motion.div>
          ) : step === 1 ? (
            <motion.div key="s1" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <h3 className="mt-8 text-center text-3xl text-black">What do you need?</h3>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {services.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => pick(setService, s)}
                    className="rounded-xl border border-black/15 bg-[#F8F6F1] px-5 py-3 text-base font-semibold text-black transition-colors hover:border-[#2F4B3A] hover:bg-[#2F4B3A] hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : step === 2 ? (
            <motion.div key="s2" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <h3 className="mt-8 text-center text-3xl text-black">How big is the project?</h3>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {sizes.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => pick(setSize, s.label)}
                    className="w-full rounded-xl border border-black/15 bg-[#F8F6F1] px-5 py-3 text-left transition-colors hover:border-[#2F4B3A] sm:w-auto sm:min-w-[9.5rem] sm:text-center"
                  >
                    <span className="block text-base font-semibold text-black">{s.label}</span>
                    <span className="block text-xs text-black/55">{s.hint}</span>
                  </button>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button type="button" onClick={() => setStep(1)} className="text-sm font-semibold text-black/60 hover:text-black">
                  ← Back
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="s3"
              onSubmit={onSubmit}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="mt-8 text-center text-3xl text-black">Where can I reach you?</h3>
              <p className="mt-2 text-center text-sm text-black/55">
                {service} · {size}
              </p>

              <div className="mt-8 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-black/70">Your name</label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={field} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-black/70">Your email</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={field} />
                </div>
                <div>
                  <label htmlFor="contact-details" className="mb-1.5 block text-sm font-medium text-black/70">
                    Anything else I should know? <span className="text-black/40">(optional)</span>
                  </label>
                  <textarea id="contact-details" name="details" rows="4" placeholder="Goals, timeline or links" className={field} />
                </div>
              </div>

              <div className="mt-6 flex justify-center">
                <div className="inline-flex rounded-full border border-black/15 bg-[#F8F6F1] p-1" role="group" aria-label="How should I send this?">
                  {[
                    { id: "email", label: "Send by email" },
                    { id: "whatsapp", label: "Send on WhatsApp" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id)}
                      aria-pressed={method === m.id}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        method === m.id ? "bg-[#2F4B3A] text-white" : "text-black/60 hover:text-black"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="mt-6 w-full rounded-full bg-[#2F4B3A] py-4 text-base font-semibold text-white transition-colors hover:bg-[#1F3A2D] disabled:opacity-60"
              >
                {sending ? "Sending..." : method === "whatsapp" ? "Continue on WhatsApp" : "Send message"}
              </button>

              {result && !result.ok && <p className="mt-4 text-center text-sm font-medium text-red-700">{result.message}</p>}

              <div className="mt-5 text-center">
                <button type="button" onClick={() => setStep(2)} className="text-sm font-semibold text-black/60 hover:text-black">
                  ← Back
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Contact;
