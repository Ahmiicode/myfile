// Server-rendered FAQ list using native <details>, so all answers are in the HTML.
export default function FaqGroups({ groups }) {
  return (
    <div className="flex flex-col gap-16">
      {groups.map((group) => (
        <div key={group.title}>
          <h2 className="mb-6 border-b-2 border-black pb-4 text-2xl font-black uppercase tracking-tight md:text-3xl">
            {group.title}
          </h2>
          <div className="flex flex-col">
            {group.items.map((faq) => (
              <details key={faq.question} className="group border-b border-black/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-black tracking-tight transition-colors group-open:text-[#2F4B3A] md:text-xl">
                    {faq.question}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl font-black leading-none transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-8 pr-10 text-base font-medium leading-relaxed text-black/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
