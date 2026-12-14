// Single source for FAQs. Used by the homepage accordion, the /faq page and FAQ schema.
export const faqGroups = [
  {
    title: "Web development services",
    items: [
      {
        question: "What types of websites and applications do you build?",
        answer:
          "I specialize in developing high-performance custom web applications using Next.js and the MERN stack. I also build conversion-focused e-commerce stores on Shopify and WordPress.",
      },
      {
        question: "Who do you work with?",
        answer:
          "I work with small and medium businesses, business owners, startup founders, e-commerce brands and companies that need custom software. I work remotely, so clients can be based anywhere.",
      },
      {
        question: "Do you redesign existing websites?",
        answer:
          "Yes. I help businesses upgrade outdated websites by moving them to modern technologies like Next.js or a headless CMS setup, with the goal of improving speed and user experience.",
      },
    ],
  },
  {
    title: "Next.js and React",
    items: [
      {
        question: "Why would a business choose Next.js?",
        answer:
          "Next.js lets pages be rendered on the server, which helps them load quickly and be easier for search engines to read. It is a good fit for business websites, landing pages and web applications that need good performance.",
      },
      {
        question: "Are your websites optimized for Google SEO?",
        answer:
          "I build with SEO fundamentals in mind: clean page structure, metadata, fast loading and mobile-first responsive design. These support better search visibility, but nobody can guarantee a specific ranking on Google.",
      },
    ],
  },
  {
    title: "Shopify and WordPress",
    items: [
      {
        question: "Should I choose Shopify, WordPress or a custom website?",
        answer:
          "It depends on your goals. Shopify is a strong choice for getting an online store running quickly. WordPress with WooCommerce gives more control over content and hosting. A custom Next.js or MERN build suits businesses with specific features that ready-made platforms can't handle. I'm happy to talk through the options before you commit.",
      },
      {
        question: "Can you work on a store or website I already have?",
        answer:
          "Yes. I can customize or improve existing Shopify, WordPress and WooCommerce websites, as long as I can get the access needed to work on them.",
      },
    ],
  },
  {
    title: "Custom software",
    items: [
      {
        question: "What kind of custom software can you build?",
        answer:
          "I build web-based tools such as admin dashboards, business management systems and custom CRMs. They are designed around your workflow, for example to replace spreadsheets or to keep customer and order information in one place.",
      },
    ],
  },
  {
    title: "Project timelines",
    items: [
      {
        question: "How long does it take to complete a project?",
        answer:
          "It depends on the scope. As a rough guide, a landing page can take around 1-2 weeks, while a complex full-stack application or custom e-commerce platform can take several weeks or more. I give a clearer estimate once I understand your requirements.",
      },
    ],
  },
  {
    title: "Pricing and quotations",
    items: [
      {
        question: "How much does a project cost?",
        answer:
          "I don't use fixed price lists because every project is different. Cost depends on the features, number of pages, integrations and timeline. Send me the details of your project and I'll reply with a quotation.",
      },
      {
        question: "How do I request a quote?",
        answer:
          "Use the contact form or email me with a short description of your business, what you need and any deadline you have. I'll follow up with questions and a proposal.",
      },
    ],
  },
  {
    title: "Maintenance and support",
    items: [
      {
        question: "Do you provide ongoing maintenance and support?",
        answer:
          "Yes, I offer post-launch support and maintenance. This covers things like updates, fixes and improvements so your website stays secure and keeps working as your business grows. The details are agreed per project.",
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);

// Short list shown on the homepage accordion.
export const homeFaqs = [
  allFaqs[0], // types of websites
  allFaqs[4], // SEO
  allFaqs.find((f) => f.question.startsWith("How long")),
  allFaqs.find((f) => f.question.startsWith("Do you redesign")),
  allFaqs.find((f) => f.question.startsWith("Do you provide ongoing")),
];
