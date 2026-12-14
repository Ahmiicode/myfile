// Blog posts. Rules: general, accurate guidance only. No invented clients, results,
// statistics, prices or ranking promises. Inline links use [text](/path).
//
// To add a post, add an object to the top of `posts`:
// { slug, title, metaTitle, excerpt, category, date (YYYY-MM-DD), readingTime,
//   takeaways: [..], sections: [{ heading, paragraphs: [..], list?: [..] }] }

export const posts = [
  {
    slug: "ai-chatbot-for-business-website",
    title: "Does Your Business Website Need an AI Chatbot?",
    metaTitle: "AI Chatbot for a Business Website: Do You Need One?",
    excerpt:
      "What an AI chatbot can and cannot do on a business website, when it is worth adding, and what to prepare before building one.",
    category: "AI",
    date: "2026-12-14",
    readingTime: "5 min read",
    takeaways: [
      "A chatbot is worth it when visitors keep asking the same questions or you miss enquiries outside working hours.",
      "It should answer from your real information and hand over to you when it is unsure.",
      "Good content and clear rules matter more than the chatbot widget itself.",
    ],
    sections: [
      {
        heading: "What an AI chatbot actually does",
        paragraphs: [
          "An AI chatbot on a website answers visitor questions in plain language, any time of day. Instead of searching through pages, the visitor types a question like \"Do you build online stores?\" or \"How long does a project take?\" and gets an answer straight away.",
          "A well-built one can also collect the visitor's name, email and project details and pass them to you, so a conversation turns into a lead instead of a closed tab.",
        ],
      },
      {
        heading: "When it is worth adding",
        paragraphs: ["A chatbot makes sense when at least one of these is true:"],
        list: [
          "Visitors repeatedly ask the same questions about services, delivery time or process.",
          "You receive enquiries at night or on weekends and reply too late.",
          "Your site has a lot of information and people struggle to find what they need.",
          "You want to qualify enquiries before spending time on a call.",
        ],
      },
      {
        heading: "When it is not worth it",
        paragraphs: [
          "If your website has only a few pages and you reply to messages quickly, a clear contact form and a WhatsApp button may be enough. A chatbot that gives vague or wrong answers can hurt trust more than having no chatbot at all.",
        ],
      },
      {
        heading: "What to prepare before building one",
        paragraphs: ["The chatbot is only as good as the information behind it. Before any development starts, gather:"],
        list: [
          "A list of the questions customers really ask.",
          "Accurate answers: services, process, timelines, policies and contact details.",
          "Rules for what it should not answer, for example prices you quote only after a call.",
          "A clear hand-over: when it should ask for contact details or send the visitor to you.",
        ],
      },
      {
        heading: "How it is built",
        paragraphs: [
          "A business chatbot is normally built by connecting your website to an existing AI service and giving it your own information and rules. That is integration work, not training a new AI model from scratch, and it is the practical route for most businesses.",
          "If you want one for your site, see my [AI chatbot development](/ai-chatbot-development) service, or read about wider [AI automation for business](/ai-automation-for-business).",
        ],
      },
    ],
  },
  {
    slug: "ai-automation-for-small-business",
    title: "AI Automation for Small Business: 7 Practical Ideas",
    metaTitle: "AI Automation for Small Business: 7 Practical Ideas",
    excerpt:
      "Seven everyday tasks a small business can automate with AI and simple workflows, and how to decide what to automate first.",
    category: "AI",
    date: "2026-12-13",
    readingTime: "6 min read",
    takeaways: [
      "Automate repetitive, rule-based tasks first. They are the easiest to get right.",
      "Keep a human in the loop for anything that affects customers or money.",
      "Start with one workflow, measure whether it saves time, then add more.",
    ],
    sections: [
      {
        heading: "What AI automation means",
        paragraphs: [
          "AI automation connects the tools you already use so that repeated work happens without manual effort, and adds an AI step where a task needs to read, summarise or write text. It is less about robots and more about not retyping the same information five times a day.",
        ],
      },
      {
        heading: "Seven practical ideas",
        paragraphs: ["These are common starting points for small businesses:"],
        list: [
          "Lead capture: save every website form or chat enquiry to a sheet or CRM and notify you instantly.",
          "Instant acknowledgement: send a clear confirmation email when someone contacts you.",
          "Enquiry sorting: tag incoming messages by topic so urgent ones are seen first.",
          "Draft replies: prepare a suggested answer to common questions for you to review and send.",
          "Summaries: turn long emails, documents or meeting notes into short summaries.",
          "Order updates: notify customers when an order status changes.",
          "Reports: collect numbers from several tools into one weekly summary.",
        ],
      },
      {
        heading: "Where to be careful",
        paragraphs: [
          "AI can make mistakes, so anything that is sent to customers or changes money should be reviewed by a person, at least at the start. Also think about what data you send to an AI service. Avoid passing sensitive customer details unless you understand how the service handles them.",
        ],
      },
      {
        heading: "How to choose what to automate first",
        paragraphs: ["Pick the task that is repetitive, happens often and has clear rules. Ask yourself:"],
        list: [
          "Do I or my team do this more than a few times a week?",
          "Is the correct outcome easy to describe?",
          "What is the cost of a mistake, and can a person check the result?",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "Start with one workflow, run it for a few weeks, and check that it really saves time. If it does, build the next one. I help businesses plan and build these workflows, see [AI automation for business](/ai-automation-for-business) and [AI integration development](/ai-integration-development).",
        ],
      },
    ],
  },
  {
    slug: "nextjs-vs-wordpress",
    title: "Next.js vs WordPress: Which Should You Choose?",
    metaTitle: "Next.js vs WordPress: Which Should You Choose?",
    excerpt:
      "A plain comparison of Next.js and WordPress for business websites: who each suits, and the trade-offs in speed, editing and cost.",
    category: "Web Development",
    date: "2026-12-12",
    readingTime: "6 min read",
    takeaways: [
      "WordPress suits content-led sites you want to edit yourself with minimal setup.",
      "Next.js suits custom, performance-focused sites and web applications.",
      "The right choice depends on your needs, not on which is more popular.",
    ],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Neither is better in every case. WordPress is a ready-made content management system. Next.js is a React framework for building custom websites and applications. The question is how much customisation you need and who will update the site.",
        ],
      },
      {
        heading: "When WordPress is a good fit",
        list: [
          "You want to publish and edit pages and blog posts yourself.",
          "You need a standard business site, blog or small online store quickly.",
          "You want to use existing themes and plugins instead of custom development.",
        ],
        paragraphs: [],
      },
      {
        heading: "When Next.js is a good fit",
        list: [
          "You need custom features, dashboards, portals or integrations.",
          "Page speed and a tailored design are a high priority.",
          "You want one codebase for the website and the application behind it.",
        ],
        paragraphs: [],
      },
      {
        heading: "Speed and SEO",
        paragraphs: [
          "Both can rank well in search. Search engines care about useful content, a clear structure and a fast, mobile-friendly experience. Next.js gives developers fine control over rendering and performance. WordPress can also be fast, but results depend heavily on the theme, plugins and hosting.",
        ],
      },
      {
        heading: "Editing and maintenance",
        paragraphs: [
          "WordPress has a familiar editor, which is a real advantage for non-technical teams. A Next.js site can be connected to a content system so you can edit content too, but that is part of the build. WordPress also needs regular updates for the core, themes and plugins, which is why [website maintenance](/website-maintenance) matters.",
        ],
      },
      {
        heading: "How to decide",
        paragraphs: [
          "Write down what the site must do in the next year. If it is mostly pages and posts you will manage yourself, look at WordPress. If it needs custom logic or you want a highly tailored result, look at Next.js. I build both, see [Next.js development](/nextjs-development) and [WordPress development](/wordpress-development).",
        ],
      },
    ],
  },
  {
    slug: "shopify-vs-woocommerce",
    title: "Shopify vs WooCommerce: Choosing an Online Store Platform",
    metaTitle: "Shopify vs WooCommerce: Which Store Platform?",
    excerpt:
      "How Shopify and WooCommerce differ in setup, control, upkeep and flexibility, and how to pick the right one for your online store.",
    category: "E-commerce",
    date: "2026-12-11",
    readingTime: "5 min read",
    takeaways: [
      "Shopify is a hosted platform: quicker to launch and less to maintain.",
      "WooCommerce runs on WordPress: more control, but you manage hosting and updates.",
      "Compare the full cost, including apps, plugins, hosting and transaction fees.",
    ],
    sections: [
      {
        heading: "The main difference",
        paragraphs: [
          "Shopify is a hosted store platform. Hosting, security updates and the checkout system are handled for you. WooCommerce is a plugin that turns a WordPress website into a store, so you host and look after it yourself in exchange for more control.",
        ],
      },
      {
        heading: "Why people choose Shopify",
        list: [
          "Faster to set up and launch.",
          "Less technical upkeep, since the platform is managed.",
          "A large app store for extra features.",
        ],
        paragraphs: [],
      },
      {
        heading: "Why people choose WooCommerce",
        list: [
          "Full control over the code, data and hosting.",
          "Works naturally with a WordPress content site or blog.",
          "Flexible for custom product rules and unusual requirements.",
        ],
        paragraphs: [],
      },
      {
        heading: "Compare the real cost",
        paragraphs: [
          "Do not compare only the starting price. Add up the platform plan, themes, apps or plugins, hosting, payment fees and any developer time. The cheapest option on paper is not always the cheapest once you add what your store actually needs. Check current pricing and payment fees on each provider's own website, because they change.",
        ],
      },
      {
        heading: "Which one should you pick?",
        paragraphs: [
          "If you want to start selling soon with little upkeep, Shopify is usually the simpler route. If you need deep customisation or already run a WordPress site, WooCommerce can be a better fit. I work with both: see [Shopify development](/shopify-development) and [WooCommerce development](/woocommerce-development).",
        ],
      },
    ],
  },
  {
    slug: "website-speed-and-seo-basics",
    title: "Website Speed and SEO: The Basics Every Business Owner Should Know",
    metaTitle: "Website Speed and SEO: The Basics Explained",
    excerpt:
      "Why page speed matters for visitors and search, what Core Web Vitals measure, and the practical fixes that usually help most.",
    category: "SEO",
    date: "2026-12-10",
    readingTime: "6 min read",
    takeaways: [
      "Speed helps visitors first. Search engines also consider page experience.",
      "Large images and heavy scripts are common causes of slow pages.",
      "Test with free tools before and after any change.",
    ],
    sections: [
      {
        heading: "Why speed matters",
        paragraphs: [
          "People leave pages that load slowly or jump around while loading. A fast, stable page makes it easier to read, browse and contact you. Google has said it uses page experience signals, including Core Web Vitals, but they are only one part of how pages are ranked. Great content that answers the searcher's question still matters most.",
        ],
      },
      {
        heading: "What Core Web Vitals measure",
        list: [
          "Largest Contentful Paint (LCP): how quickly the main content appears.",
          "Interaction to Next Paint (INP): how quickly the page responds when someone taps or clicks.",
          "Cumulative Layout Shift (CLS): how much the layout moves around while loading.",
        ],
        paragraphs: [],
      },
      {
        heading: "Common causes of a slow website",
        list: [
          "Very large, uncompressed images.",
          "Too many plugins, scripts or third-party widgets.",
          "Cheap hosting or no caching.",
          "Fonts and animations that block the first view.",
        ],
        paragraphs: [],
      },
      {
        heading: "Fixes that usually help",
        list: [
          "Resize and compress images, and use modern formats like WebP or AVIF.",
          "Remove plugins and scripts you do not use.",
          "Use reliable hosting and enable caching.",
          "Give images set dimensions so the layout does not jump.",
          "Keep the first screen simple and load heavier parts later.",
        ],
        paragraphs: [],
      },
      {
        heading: "How to check your site",
        paragraphs: [
          "Test your pages with free tools such as Google PageSpeed Insights and the Core Web Vitals report in Google Search Console. Test again after every change so you know what helped. Speed is also part of the build: I use Next.js for fast sites, see [Next.js development](/nextjs-development), and I can keep an existing site healthy with [website maintenance](/website-maintenance).",
        ],
      },
    ],
  },
];

export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}
