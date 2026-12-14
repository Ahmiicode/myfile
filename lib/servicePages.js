// Content for the dedicated service pages (rendered by components/ServicePage.jsx).
// Rules for this file: no invented clients, results, prices or technologies.
// `projects` are exact titles from assets/assets.js (workData) and only list
// projects whose platform is known from the portfolio data.

export const servicePages = {
  "nextjs-development": {
    name: "Next.js Development",
    metaTitle: "Hire a Next.js Developer (Freelance)",
    metaDescription:
      "Freelance Next.js developer building fast, SEO-friendly business websites and web applications for clients worldwide. Get a quotation.",
    h1: "Next.js developer for",
    highlight: "fast business websites",
    intro:
      "I build websites and web applications with Next.js and React for businesses that want pages that load quickly, are easy for search engines to read, and are straightforward to grow.",
    problem: {
      heading: "What Next.js is good for",
      paragraphs: [
        "Many business websites are slow to load or hide their content behind heavy scripts, which frustrates visitors and makes it harder for search engines to understand the page. Next.js can render pages on the server, so the content arrives ready to read.",
        "It is a React framework, so the same project can hold a marketing website, a blog, a customer portal and an admin area. You are not forced to choose between a simple site now and a web application later.",
      ],
    },
    build: {
      heading: "What I can build with Next.js",
      items: [
        { title: "Business and company websites", text: "Multi-page websites with clean structure, metadata and responsive design." },
        { title: "Landing pages", text: "Focused pages for a service, product or campaign, built to load fast on mobile." },
        { title: "Web applications", text: "Dashboards, booking systems and portals with login, forms and a database behind them." },
        { title: "Website rebuilds", text: "Moving an outdated or slow website to Next.js while keeping the content and URLs that already work." },
        { title: "Blogs and content sites", text: "Article pages with categories, metadata and structured data for search." },
      ],
    },
    benefits: [
      { title: "Speed", text: "Server-rendered pages and optimized images help pages load quickly, including on slower mobile connections." },
      { title: "Search-friendly structure", text: "Titles, descriptions, canonical URLs, sitemaps and structured data are built in from the start rather than added later." },
      { title: "Room to grow", text: "You can add pages, features and integrations without rebuilding the whole site." },
    ],
    fit: {
      heading: "Is Next.js the right choice?",
      items: [
        "A good fit if you want a custom design, strong performance and the option to add custom features later.",
        "A good fit if you are replacing a slow or hard-to-maintain website.",
        "If you mainly want to edit pages yourself without a developer, WordPress may be simpler. I'll tell you honestly which suits you better.",
      ],
    },
    process: [
      { title: "Requirements", text: "We agree the pages, features and goals, and I give a quotation and timeline." },
      { title: "Design and build", text: "I build the pages in Next.js and share progress so you can give feedback." },
      { title: "Test and launch", text: "I test on phones and desktops, then help you deploy the site." },
      { title: "Support", text: "I can fix issues and make improvements after launch." },
    ],
    faqs: [
      { question: "Is Next.js better than WordPress?", answer: "Neither is better in every case. Next.js suits custom designs, performance and web applications. WordPress suits teams who want to manage content themselves with plugins. I can build with either and will recommend one based on what you need." },
      { question: "Will a Next.js website rank on Google?", answer: "Next.js gives you a solid technical base for SEO, but rankings also depend on your content, competition and reputation. No developer can guarantee a position on Google." },
      { question: "Can you move my existing website to Next.js?", answer: "Yes. I can rebuild an existing site in Next.js, and I plan the move so important pages and URLs are not lost." },
      { question: "How long does a Next.js website take?", answer: "A simple business website can take a couple of weeks, while a web application takes longer. I give an estimate after I understand the scope." },
    ],
    related: ["react-development", "mern-stack-development", "website-maintenance"],
    projects: ["Dental Doctor Full Stack Website", "Salad — Modern Real Estate Platform", "Nevora Labs"],
  },

  "react-development": {
    name: "React Development",
    metaTitle: "React Developer for Hire (Freelance)",
    metaDescription:
      "Freelance React developer building interactive user interfaces, dashboards and single-page web applications for businesses worldwide.",
    h1: "React developer for",
    highlight: "interactive web apps",
    intro:
      "I build interactive user interfaces with React: dashboards, tools and single-page applications that feel quick and are easy for your team and customers to use.",
    problem: {
      heading: "When React is the right tool",
      paragraphs: [
        "If your product needs a lot of interaction, such as filtering data, live updates, multi-step forms or a dashboard, a traditional page-by-page website can feel slow and clumsy. React lets the interface update instantly without reloading the whole page.",
        "React is also component-based, so buttons, tables and forms are built once and reused. That keeps the interface consistent and makes later changes quicker.",
      ],
    },
    build: {
      heading: "What I can build with React",
      items: [
        { title: "Single-page applications", text: "Fast, app-like interfaces for tools and customer portals." },
        { title: "Admin dashboards", text: "Tables, charts, filters and forms for managing data." },
        { title: "Design to code", text: "Turning a Figma or other design into clean, responsive React components." },
        { title: "Interactive widgets", text: "Calculators, booking forms, product configurators and similar features." },
        { title: "API-connected front ends", text: "A React interface connected to your existing back end or third-party APIs." },
      ],
    },
    benefits: [
      { title: "Smooth user experience", text: "Pages respond instantly to clicks and input, which helps people complete tasks." },
      { title: "Consistent design", text: "Reusable components keep the interface uniform across the whole application." },
      { title: "Easier maintenance", text: "A well-structured component codebase is simpler to extend and fix." },
    ],
    fit: {
      heading: "React or Next.js?",
      items: [
        "Choose React alone for tools and dashboards that sit behind a login, where search visibility is not important.",
        "Choose Next.js, which is built on React, for public websites that need to rank on search engines.",
        "Not sure? Describe the project and I'll suggest the simpler option.",
      ],
    },
    process: [
      { title: "Scope", text: "We list the screens and actions users need and agree on priorities." },
      { title: "Interface build", text: "I build the components and screens and connect them to data." },
      { title: "Review", text: "You test, I refine, and we fix what doesn't feel right." },
      { title: "Handover", text: "I deliver the project and explain how it is organized." },
    ],
    faqs: [
      { question: "What is the difference between React and Next.js?", answer: "React is a library for building user interfaces. Next.js is a framework built on React that adds routing, server rendering and SEO features, which makes it better for public websites." },
      { question: "Can you build only the front end?", answer: "Yes. I can build the React interface and connect it to your existing API or back end." },
      { question: "Can you convert my Figma design to React?", answer: "Yes, I convert designs into responsive, reusable React components." },
      { question: "Is a React app good for SEO?", answer: "A plain client-rendered React app can be harder for search engines to read. For public pages I usually recommend Next.js instead." },
    ],
    related: ["nextjs-development", "mern-stack-development", "custom-software-development"],
    projects: ["Astroship — Location-Based React App", "Carflow Frontend"],
  },

  "shopify-development": {
    name: "Shopify Development",
    metaTitle: "Shopify Developer for Hire (Freelance)",
    metaDescription:
      "Freelance Shopify developer for store setup, theme customization and storefront improvements. Remote service for businesses in the USA, UK, UAE, Canada, Australia and worldwide.",
    h1: "Shopify developer for",
    highlight: "online stores",
    intro:
      "I help businesses set up and improve Shopify stores: structuring products, customizing themes and making the shopping experience clear and easy on mobile.",
    problem: {
      heading: "Why a Shopify store needs more than a theme",
      paragraphs: [
        "Shopify makes it quick to open a store, but a default theme rarely matches a brand or answers the questions customers ask before buying. Visitors leave when products are hard to find, pages are cluttered or checkout feels uncertain.",
        "Good store development is about the details: how collections are organized, how product pages explain the product, and how fast the pages feel on a phone.",
      ],
    },
    build: {
      heading: "What I can do on Shopify",
      items: [
        { title: "Store setup", text: "Products, collections, navigation, policies and basic settings organized properly." },
        { title: "Theme customization", text: "Adjusting layout, sections and styling so the store matches your brand." },
        { title: "Product page improvements", text: "Clearer images, descriptions, variants and calls to action." },
        { title: "Speed and mobile polish", text: "Reviewing heavy images and layout issues that slow the store down on phones." },
        { title: "Existing store fixes", text: "Fixing layout problems and making requested changes on a store you already run." },
      ],
    },
    benefits: [
      { title: "A store that looks like your brand", text: "Customers trust shops that look consistent and professional." },
      { title: "Easier shopping", text: "Clear navigation and product pages reduce friction between browsing and buying." },
      { title: "Manageable for you", text: "A tidy store structure is easier to update when you add products or run offers." },
    ],
    fit: {
      heading: "Is Shopify right for you?",
      items: [
        "Shopify suits businesses that want to start selling quickly without managing hosting themselves.",
        "If you prefer full control over your hosting and plugins, WooCommerce may fit better; see my WooCommerce page.",
        "If your needs are unusual, a custom-built store may be worth considering. I'll explain the trade-offs.",
      ],
    },
    process: [
      { title: "Discuss your store", text: "Products, brand, audience and what you want to change." },
      { title: "Build and customize", text: "I set up or adjust the store and show you progress." },
      { title: "Test the buying journey", text: "I check browsing, product pages and checkout on mobile and desktop." },
      { title: "Launch and handover", text: "I help you go live and show you how to manage the store." },
    ],
    faqs: [
      { question: "Can you work on my existing Shopify store?", answer: "Yes. With access to your store, I can customize the theme, fix layout issues and make improvements." },
      { question: "Do you design the theme from scratch?", answer: "I can customize an existing theme to match your brand. Fully custom theme work depends on the scope, so describe what you need and I'll advise." },
      { question: "Do I need to pay for Shopify separately?", answer: "Yes. Shopify's subscription, apps and payment fees are paid to Shopify and app providers. My fee is for the development work." },
      { question: "Can you work with a store in my country?", answer: "Yes. I work remotely with stores around the world. Payment options depend on what Shopify and its payment providers support in your country, and I can help you work through the options." },
    ],
    related: ["woocommerce-development", "wordpress-development", "website-maintenance"],
    projects: ["Dressica E-commerce", "American Fusion Store", "Portray PK", "Saawarna Store"],
  },

  "wordpress-development": {
    name: "WordPress Development",
    metaTitle: "WordPress Developer for Hire (Freelance)",
    metaDescription:
      "Freelance WordPress developer building and customizing business websites and blogs you can update yourself. Remote service for clients worldwide.",
    h1: "WordPress developer for",
    highlight: "websites you can manage",
    intro:
      "I build and customize WordPress websites for businesses that want to update their own content, from service sites and blogs to restaurant and company websites.",
    problem: {
      heading: "Why businesses choose WordPress",
      paragraphs: [
        "Many owners want a website they can edit without calling a developer every time a price, photo or page changes. WordPress is built around that: you log in, edit the page and publish.",
        "The risk is a site that becomes slow or messy from too many plugins and a generic theme. Good WordPress development keeps the setup lean, the design on-brand and the editing simple.",
      ],
    },
    build: {
      heading: "What I can do with WordPress",
      items: [
        { title: "Business websites", text: "Service pages, about and contact pages, and clear calls to action." },
        { title: "Theme customization", text: "Adjusting an existing theme so the site matches your brand." },
        { title: "Blogs and content sections", text: "A structure for articles that is easy to publish and organize." },
        { title: "Plugin setup", text: "Choosing and configuring plugins for forms, SEO basics and similar needs, without piling on unnecessary ones." },
        { title: "Fixes and redesigns", text: "Improving an existing WordPress site that looks outdated or has layout problems." },
      ],
    },
    benefits: [
      { title: "You stay in control", text: "Edit text, images and pages yourself through the WordPress dashboard." },
      { title: "Lower starting effort", text: "A well-built WordPress site can launch faster than a fully custom application." },
      { title: "Flexible", text: "Plugins can add forms, galleries or online selling when you need them." },
    ],
    fit: {
      heading: "WordPress or a custom site?",
      items: [
        "WordPress is a good fit for brochure websites, blogs and small business sites you want to manage yourself.",
        "For unusual features or top performance, a custom Next.js build may be better.",
        "If you plan to sell products, see my WooCommerce and Shopify pages.",
      ],
    },
    process: [
      { title: "Plan the site", text: "We decide the pages, content and look you want." },
      { title: "Build", text: "I set up WordPress, the theme and the required plugins." },
      { title: "Train and review", text: "I show you how to edit content and we review the site together." },
      { title: "Launch and support", text: "I help you go live and can help with updates afterwards." },
    ],
    faqs: [
      { question: "Can I edit the website myself?", answer: "Yes. A WordPress site is set up so you can edit text, images and pages from the dashboard, and I can show you how." },
      { question: "Are WordPress websites secure?", answer: "WordPress is widely used, which also makes it a common target. Keeping WordPress, themes and plugins updated and using few, trusted plugins reduces risk. No site can be guaranteed 100% secure." },
      { question: "Can you fix or redesign my existing WordPress site?", answer: "Yes. Tell me what is wrong or what you'd like to change and I'll review the site and give you a quotation." },
      { question: "Do you also build blogs?", answer: "Yes. I can set up a blog with categories and a clean layout that is easy to publish to." },
    ],
    related: ["woocommerce-development", "website-maintenance", "nextjs-development"],
    projects: ["Grill Yard — Restaurant Website", "WP-Plumb — Plumbing Services Website", "Natuvexa Wellness", "Creative Kit"],
  },

  "woocommerce-development": {
    name: "WooCommerce Development",
    metaTitle: "WooCommerce Developer for Online Stores",
    metaDescription:
      "Freelance WooCommerce developer for WordPress online stores: products, orders, payments and customization. Remote service for businesses worldwide.",
    h1: "WooCommerce developer for",
    highlight: "stores you own",
    intro:
      "I build online stores on WordPress using WooCommerce for businesses that want full control over their store, hosting and how orders and products are managed.",
    problem: {
      heading: "What WooCommerce offers",
      paragraphs: [
        "WooCommerce is a free plugin that turns a WordPress website into an online store. You host the store yourself, which means more control and fewer platform restrictions, but also more responsibility for setup, updates and performance.",
        "A store that is configured carelessly can be slow and confusing to use. The work is in the structure: products and variations, shipping and payment options, and a checkout that customers understand.",
      ],
    },
    build: {
      heading: "What I can set up with WooCommerce",
      items: [
        { title: "Product catalog", text: "Products, categories, attributes and variations organized clearly." },
        { title: "Checkout and payments", text: "Configuring available payment methods and checkout steps for your market." },
        { title: "Shipping options", text: "Delivery zones and rates set up the way your business ships." },
        { title: "Store design", text: "A theme and layout customized to your brand and easy to browse on mobile." },
        { title: "Store improvements", text: "Cleaning up and improving an existing WooCommerce store." },
      ],
    },
    benefits: [
      { title: "Ownership and control", text: "Your store, data and hosting are yours." },
      { title: "Flexible", text: "Extensions can add features as your store grows." },
      { title: "Built on WordPress", text: "Content such as blog posts and landing pages lives alongside your shop." },
    ],
    fit: {
      heading: "WooCommerce or Shopify?",
      items: [
        "WooCommerce suits owners who want control and are comfortable with some hosting and update responsibility.",
        "Shopify suits owners who prefer a managed platform that handles hosting for them.",
        "Payment options depend on what each platform and provider supports in your country. I'll help you check before you decide.",
      ],
    },
    process: [
      { title: "Plan the store", text: "Products, shipping, payments and the look you want." },
      { title: "Set up and customize", text: "I configure WooCommerce and customize the theme." },
      { title: "Test orders", text: "I test the buying process from product page to confirmation." },
      { title: "Launch", text: "I help you go live and show you how to manage orders and products." },
    ],
    faqs: [
      { question: "Is WooCommerce free?", answer: "The WooCommerce plugin itself is free, but you will pay for hosting, a domain and possibly extensions or payment fees. My fee is for the development work." },
      { question: "Can you improve my existing WooCommerce store?", answer: "Yes. With access to the store, I can review it and fix layout, structure or usability problems." },
      { question: "Which payment methods can the store use?", answer: "That depends on the payment providers available in your country and what extensions support. We'll check what suits your business before building." },
      { question: "How is it different from Shopify?", answer: "WooCommerce gives you more control and self-hosting; Shopify is a managed platform. See the Shopify page for a comparison." },
    ],
    related: ["wordpress-development", "shopify-development", "website-maintenance"],
    projects: [],
  },

  "custom-software-development": {
    name: "Custom Software Development",
    metaTitle: "Custom Software Development Services",
    metaDescription:
      "Custom web-based software built around how your business works. Freelance developer working remotely with businesses in the USA, UK, UAE, Saudi Arabia and worldwide.",
    h1: "Custom software",
    highlight: "built around your business",
    intro:
      "I build web-based software for businesses whose processes don't fit off-the-shelf tools: internal systems, customer portals and tools that replace spreadsheets and manual work.",
    problem: {
      heading: "When ready-made software isn't enough",
      paragraphs: [
        "Many businesses run on spreadsheets, chat messages and paper records. It works until the team grows, mistakes appear or nobody can find the latest version of anything.",
        "Ready-made software helps if your process is standard. When it isn't, you either bend your business to the tool or pay for features you don't use. Custom software is built around the way you actually work.",
      ],
    },
    build: {
      heading: "What I can build",
      items: [
        { title: "Internal tools", text: "Systems for your team to manage orders, tasks, records or requests." },
        { title: "Customer portals", text: "Logins where customers can view information, submit requests or track progress." },
        { title: "Admin dashboards", text: "A control panel to view and manage your data in one place." },
        { title: "Workflow systems", text: "Digital versions of approval, booking or reporting processes." },
        { title: "Integrations", text: "Connecting your software to other services through their APIs." },
      ],
    },
    benefits: [
      { title: "Less manual work", text: "Repeated tasks such as data entry and report building can be reduced." },
      { title: "One source of truth", text: "Records live in one system instead of scattered files." },
      { title: "Fits your process", text: "The software is shaped around your workflow, not the other way around." },
    ],
    fit: {
      heading: "Is custom software worth it?",
      items: [
        "It makes sense when you've outgrown spreadsheets or no ready-made tool matches your workflow.",
        "If an off-the-shelf product already does what you need, I'll tell you rather than build something unnecessary.",
        "Starting with a small first version is often wiser than a large build at once.",
      ],
    },
    process: [
      { title: "Understand the workflow", text: "I ask how the work happens today and where the problems are." },
      { title: "Define a first version", text: "We agree on the essential features and a realistic scope." },
      { title: "Build and review", text: "I develop in stages and you test as we go." },
      { title: "Launch and improve", text: "We go live and improve based on real use." },
    ],
    faqs: [
      { question: "How much does custom software cost?", answer: "It depends entirely on scope, so I don't use a fixed price list. Describe what you need and I'll provide a quotation." },
      { question: "Which technologies do you use?", answer: "I usually build with the MERN stack or Next.js (MongoDB, Express, React and Node.js), choosing what fits the project." },
      { question: "Will I own the software?", answer: "Ownership and handover terms are agreed in writing before the project starts." },
      { question: "Can you improve software I already have?", answer: "Possibly. It depends on the existing code, so I'd need to review it first." },
    ],
    related: ["business-management-software", "crm-development", "mern-stack-development"],
    projects: [],
  },

  "mern-stack-development": {
    name: "MERN Stack Development",
    metaTitle: "MERN Stack Developer for Hire",
    metaDescription:
      "Freelance MERN stack developer building full-stack web applications with MongoDB, Express, React and Node.js for clients worldwide.",
    h1: "MERN stack developer for",
    highlight: "full-stack web apps",
    intro:
      "I build full-stack web applications with the MERN stack: MongoDB, Express, React and Node.js, covering the interface, the server and the database in one JavaScript codebase.",
    problem: {
      heading: "What the MERN stack means",
      paragraphs: [
        "MERN combines four JavaScript technologies: MongoDB stores your data, Express and Node.js run the server and APIs, and React builds the user interface. Using one language across the stack keeps a project consistent.",
        "For a business, that means one developer can deliver the whole application, from the screens people use to the database behind them, without hand-offs between separate specialists.",
      ],
    },
    build: {
      heading: "What I can build with MERN",
      items: [
        { title: "User accounts and logins", text: "Registration, login and role-based access." },
        { title: "Data-driven applications", text: "Systems that create, store and display records." },
        { title: "REST APIs", text: "Back-end endpoints for your own front end or other apps." },
        { title: "Dashboards", text: "Admin and reporting interfaces built in React." },
        { title: "Booking and request systems", text: "Forms and workflows that collect and process customer requests." },
      ],
    },
    benefits: [
      { title: "One developer, whole application", text: "Front end, back end and database are handled together." },
      { title: "Flexible data model", text: "MongoDB handles changing data structures well." },
      { title: "Large ecosystem", text: "Mature libraries exist for most common needs." },
    ],
    fit: {
      heading: "Is MERN the right stack?",
      items: [
        "A good fit for custom web applications, dashboards and APIs.",
        "For a content-focused public website, Next.js or WordPress may be a simpler choice.",
        "I'll recommend the stack that fits the project, not the one that sounds impressive.",
      ],
    },
    process: [
      { title: "Plan data and screens", text: "We outline what data is stored and which screens are needed." },
      { title: "Build the API and interface", text: "I develop the back end and the React front end together." },
      { title: "Test", text: "I test the main user journeys and fix issues." },
      { title: "Deploy", text: "I help deploy the application and hand over." },
    ],
    faqs: [
      { question: "What does MERN stand for?", answer: "MongoDB, Express, React and Node.js." },
      { question: "MERN or Next.js?", answer: "Next.js can also serve as the front end of a full-stack app. I'd choose based on whether search visibility and server rendering matter for your project." },
      { question: "Can you add features to an existing MERN app?", answer: "Possibly, after I review the existing code." },
      { question: "Do you build only web apps?", answer: "My focus is web applications and websites; I don't build native mobile apps." },
    ],
    related: ["custom-software-development", "react-development", "nextjs-development"],
    projects: [],
  },

  "business-management-software": {
    name: "Business Management Software",
    metaTitle: "Custom Business Management Software",
    metaDescription:
      "Custom web-based business management software for inventory, orders, sales and records. Replace spreadsheets with one organized system. Freelance developer, remote service.",
    h1: "Business management software",
    highlight: "instead of spreadsheets",
    intro:
      "I build web-based systems that help small and medium businesses track stock, orders, sales and records in one place instead of across spreadsheets and notebooks.",
    problem: {
      heading: "The problem with running a business on spreadsheets",
      paragraphs: [
        "Shops, distributors and service businesses often track stock, sales and customers in Excel, WhatsApp chats or paper registers. Mistakes creep in, different people hold different versions, and it takes time to answer simple questions like what is in stock or who owes money.",
        "A management system puts these records in one place with the right access for each person. You can buy ready-made software for standard needs, or have one built around your own workflow when no tool fits.",
      ],
    },
    build: {
      heading: "Systems I can build",
      items: [
        { title: "Inventory and stock tracking", text: "Products, quantities, stock movements and low-stock visibility." },
        { title: "Orders and invoicing", text: "Creating orders and generating invoices or receipts." },
        { title: "Sales and customer records", text: "Who bought what, and outstanding balances." },
        { title: "Staff access and roles", text: "Different permissions for owners, managers and staff." },
        { title: "Reports and dashboards", text: "Summaries of sales, stock and activity." },
      ],
    },
    benefits: [
      { title: "Fewer mistakes", text: "Data is entered once and shared, instead of copied between files." },
      { title: "Faster answers", text: "Stock, sales and balances are easy to look up." },
      { title: "Control", text: "Staff see only what their role allows." },
    ],
    fit: {
      heading: "Custom or ready-made?",
      items: [
        "Ready-made POS or inventory software is often enough for standard retail; I'll say so if it suits you.",
        "Custom software makes sense when your workflow is unusual or you need exactly the features you use.",
        "A small first version covering your biggest pain point is usually the best place to start.",
      ],
    },
    process: [
      { title: "Map how you work", text: "Understanding current records, steps and pain points." },
      { title: "Agree the first version", text: "Choosing the essential features." },
      { title: "Build and test with real data", text: "You try it with your own examples." },
      { title: "Roll out", text: "Move your data in, train your staff and improve over time." },
    ],
    faqs: [
      { question: "Is this a ready-made product I can buy?", answer: "No. I build custom systems for each business rather than selling a fixed product." },
      { question: "Can it import my Excel data?", answer: "Often yes, importing from spreadsheets can usually be built. We'd confirm this once I see your files." },
      { question: "Can staff use it on a phone?", answer: "A web-based system can be designed to work on phones and computers through a browser." },
      { question: "What does it cost?", answer: "It depends on the features, so I provide a quotation after understanding your needs." },
    ],
    related: ["custom-software-development", "crm-development", "mern-stack-development"],
    projects: [],
  },

  "crm-development": {
    name: "CRM Development",
    metaTitle: "Custom CRM Development Services",
    metaDescription:
      "Custom CRM development to track leads, customers and follow-ups in one place. Freelance developer offering remote CRM systems for businesses worldwide.",
    h1: "Custom CRM development",
    highlight: "for your sales process",
    intro:
      "I build custom CRM systems that help businesses keep track of leads, customers and follow-ups, shaped around how your team actually sells and supports clients.",
    problem: {
      heading: "What a CRM solves",
      paragraphs: [
        "When leads arrive through calls, WhatsApp, forms and referrals, details end up in different places. Follow-ups get missed, nobody remembers what was promised, and a colleague has to ask the customer again.",
        "A CRM (customer relationship management) system gives each lead and customer one record with their history, status and next step.",
      ],
    },
    build: {
      heading: "What a custom CRM can include",
      items: [
        { title: "Lead and customer records", text: "Contact details, source, notes and history." },
        { title: "Pipeline stages", text: "Move leads through stages from inquiry to closed." },
        { title: "Follow-up reminders", text: "Tasks and dates so follow-ups aren't forgotten." },
        { title: "Team access", text: "Roles and assignment of leads to team members." },
        { title: "Reports", text: "Overview of leads, conversions and activity." },
      ],
    },
    benefits: [
      { title: "No lost leads", text: "Every inquiry has a record and a next step." },
      { title: "Shared history", text: "Anyone on the team can see past conversations." },
      { title: "Your own process", text: "Stages and fields match your business, not a generic template." },
    ],
    fit: {
      heading: "Custom CRM or off-the-shelf?",
      items: [
        "Off-the-shelf CRMs work well for standard sales processes, and I'll tell you if one fits.",
        "A custom CRM makes sense when your process is distinctive or you want only the features you use.",
        "Starting with a simple pipeline and growing it is usually better than a large first build.",
      ],
    },
    process: [
      { title: "Map your sales steps", text: "How leads arrive and what happens next." },
      { title: "Design the records and stages", text: "Agree fields, stages and roles." },
      { title: "Build and test", text: "You try the CRM with real examples." },
      { title: "Launch", text: "Import existing contacts and begin using it." },
    ],
    faqs: [
      { question: "What is a CRM?", answer: "A customer relationship management system is software for tracking leads and customers, their history and the next action." },
      { question: "Can you import contacts from Excel?", answer: "Usually yes, contact lists in spreadsheets can generally be imported." },
      { question: "Can it connect to WhatsApp or email?", answer: "Some connections are possible depending on the available APIs; we would check what is feasible for your case." },
      { question: "How much does a custom CRM cost?", answer: "It depends on the features and users, so I provide a quotation after discussing your needs." },
    ],
    related: ["business-management-software", "custom-software-development", "ai-automation-for-business"],
    projects: [],
  },

  "website-maintenance": {
    name: "Website Maintenance",
    metaTitle: "Website Maintenance Services",
    metaDescription:
      "Website maintenance services for WordPress, Shopify, Next.js and React sites: updates, fixes and improvements by a freelance developer. Remote service worldwide.",
    h1: "Website maintenance",
    highlight: "and ongoing support",
    intro:
      "I help businesses keep their websites updated, working and improving after launch: fixes, updates and small changes handled by one developer who knows the project.",
    problem: {
      heading: "Why websites need maintenance",
      paragraphs: [
        "A website is not finished at launch. Plugins and frameworks release updates, content goes out of date, and small problems appear: a broken form, a slow page, a layout issue on a new phone.",
        "Neglected sites can become slow, look unprofessional or develop security gaps. Regular care is cheaper and calmer than emergency repairs.",
      ],
    },
    build: {
      heading: "What maintenance can cover",
      items: [
        { title: "Updates", text: "Updating WordPress core, themes and plugins, or project dependencies on custom sites." },
        { title: "Fixes", text: "Fixing broken pages, forms, layouts and similar issues." },
        { title: "Content changes", text: "Updating text, images, prices and pages." },
        { title: "Performance checks", text: "Looking for heavy images and issues that slow pages down." },
        { title: "Small improvements", text: "New sections, forms or adjustments as your needs change." },
      ],
    },
    benefits: [
      { title: "Fewer surprises", text: "Regular updates reduce the chance of sudden problems." },
      { title: "A contact when things break", text: "You know who to ask for help." },
      { title: "A site that keeps up", text: "Your website changes along with your business." },
    ],
    fit: {
      heading: "What to expect",
      items: [
        "I can maintain WordPress, Shopify, Next.js and React sites; I'll need the right access to work on them.",
        "Maintenance reduces risk but can't promise a site will never have problems or be hacked.",
        "The scope and arrangement are agreed in advance and tailored to your site.",
      ],
    },
    process: [
      { title: "Review the site", text: "I look at what you have and what needs attention." },
      { title: "Agree the scope", text: "We decide what is covered and how requests are made." },
      { title: "Regular care", text: "I carry out updates and fixes." },
      { title: "Report back", text: "I tell you what was done and what I recommend next." },
    ],
    faqs: [
      { question: "Can you maintain a website you didn't build?", answer: "Often yes, after I review it and get access." },
      { question: "Which platforms do you support?", answer: "WordPress, WooCommerce, Shopify, and custom Next.js and React sites." },
      { question: "Is this a fixed monthly plan?", answer: "The arrangement is agreed per project, so I don't list fixed packages here." },
      { question: "Do you guarantee my site won't be hacked?", answer: "No. Maintenance lowers risk but nobody can guarantee a site is never compromised." },
    ],
    related: ["wordpress-development", "shopify-development", "nextjs-development"],
    projects: [],
  },

  "ai-integration-development": {
    name: "AI Integration Development",
    metaTitle: "AI Integration for Websites & Apps",
    metaDescription:
      "AI API integration for websites and business applications: add AI-powered features to your web app. Freelance web developer, remote service for clients worldwide.",
    h1: "AI integration for",
    highlight: "websites and web apps",
    intro:
      "I add AI-powered features to websites and web applications by connecting them to existing AI services through their APIs, then building the interface and logic around them.",
    problem: {
      heading: "What AI integration means here",
      paragraphs: [
        "Businesses don't need to build their own AI models to benefit from AI. Many providers offer AI through APIs, and a web developer can connect your website or application to one so it can summarize text, answer questions, draft content or classify incoming messages.",
        "My part is the web development: the interface, the back end that talks to the AI service, the handling of your data, and the checks around the results. I don't train or build AI models from scratch.",
      ],
    },
    build: {
      heading: "What I can add to your website or app",
      items: [
        { title: "AI features in web apps", text: "Summaries, text drafting, answers from your own content and similar features." },
        { title: "Forms and request handling", text: "Using AI to sort, summarize or draft replies to incoming requests." },
        { title: "Content tools", text: "Internal tools that help your team write or review text faster." },
        { title: "Back-end API connections", text: "Secure server-side calls to an AI provider, so keys are not exposed in the browser." },
        { title: "Review steps", text: "Interfaces where a person checks AI output before it is used." },
      ],
    },
    benefits: [
      { title: "Less repetitive work", text: "Routine writing and sorting tasks can be sped up." },
      { title: "Built into your own system", text: "AI sits inside your website or app rather than in a separate tool." },
      { title: "Controlled results", text: "You decide what the AI can see and where a person must approve." },
    ],
    fit: {
      heading: "Things to know first",
      items: [
        "AI can give wrong answers, so important outputs should be reviewed by a person.",
        "AI provider usage is billed by the provider, and costs depend on how much it is used.",
        "Think about what data you send to a provider. I'll help you keep sensitive details out where possible.",
        "I focus on practical integrations of existing AI services, not on training models.",
      ],
    },
    process: [
      { title: "Choose the use case", text: "We pick one clear task where AI will actually help." },
      { title: "Prototype", text: "I build a small version and test it with real examples." },
      { title: "Add safeguards", text: "We add limits, fallbacks and review steps." },
      { title: "Launch and adjust", text: "We go live and adjust based on how it performs." },
    ],
    faqs: [
      { question: "Do you build your own AI models?", answer: "No. I integrate existing AI services into websites and applications through their APIs." },
      { question: "Which AI provider do you use?", answer: "It depends on the project and your preferences; we'd choose a provider that suits the task and budget." },
      { question: "Can AI be added to an existing website?", answer: "Often yes, depending on how the site is built. I'd review it first." },
      { question: "Is it safe to use customer data with AI?", answer: "It depends on the data and the provider's terms. I recommend sending only what is necessary and reviewing the provider's policies; for sensitive data, seek appropriate advice." },
    ],
    related: ["ai-chatbot-development", "ai-automation-for-business", "custom-software-development"],
    projects: [],
  },

  "ai-chatbot-development": {
    name: "AI Chatbot Development",
    metaTitle: "AI Chatbot Development for Websites",
    metaDescription:
      "Add an AI chatbot to your website to answer FAQs and capture leads. Freelance developer integrating chatbots with your business information. Remote service worldwide.",
    h1: "AI chatbot development",
    highlight: "for your website",
    intro:
      "I add AI chatbots to websites so visitors can get quick answers about your business at any hour, with a clear route to a real person when needed.",
    problem: {
      heading: "What a website chatbot can do for a business",
      paragraphs: [
        "Customers often ask the same things: prices, opening hours, delivery, how to book. When nobody replies quickly, many leave. A chatbot can answer routine questions from information you provide and pass the rest to you.",
        "A chatbot works best when it is limited to what it knows about your business. A bot that guesses can damage trust, so careful setup matters more than clever features.",
      ],
    },
    build: {
      heading: "What I can set up",
      items: [
        { title: "Website chat widget", text: "A chat window added to your website that matches your branding." },
        { title: "FAQ and business information answers", text: "Answers based on your own FAQs, services and policies." },
        { title: "Lead capture", text: "Collecting a visitor's name and contact details and sending them to you." },
        { title: "Hand-off to a person", text: "Links to WhatsApp, email or a contact form when the bot can't help." },
        { title: "API-based AI connection", text: "Connecting the chatbot to an AI provider through its API." },
      ],
    },
    benefits: [
      { title: "Answers outside office hours", text: "Visitors get a response even when you're offline." },
      { title: "Fewer repeated questions", text: "Your time goes to conversations that need you." },
      { title: "More captured inquiries", text: "Interested visitors have an easy way to leave details." },
    ],
    fit: {
      heading: "Honest limits",
      items: [
        "A chatbot can still give wrong or incomplete answers, so it should be tested and kept to approved information.",
        "AI provider usage is billed by the provider, so costs depend on how many conversations happen.",
        "For some businesses, a good FAQ section or a WhatsApp button is enough. I'll say so if that's the better choice.",
      ],
    },
    process: [
      { title: "Collect your information", text: "FAQs, services, policies and tone of voice." },
      { title: "Build and connect", text: "I add the chat to your site and connect it to the AI service." },
      { title: "Test with real questions", text: "We try common and tricky questions and fix weak answers." },
      { title: "Launch and review", text: "We go live and review conversations to improve it." },
    ],
    faqs: [
      { question: "Can a chatbot be added to a WordPress or Shopify site?", answer: "Often yes. The method depends on the platform, and I'd check your site first." },
      { question: "Will it only answer from my business information?", answer: "It can be set up to focus on the information you give it, and to say when it doesn't know. No AI is perfect, so testing is important." },
      { question: "Can leads come to my email or WhatsApp?", answer: "Yes, captured details can be sent to your email, and the chat can link visitors to WhatsApp." },
      { question: "What does an AI chatbot cost?", answer: "There's my development fee, plus the AI provider's usage costs. I provide a quotation after learning what you need." },
    ],
    related: ["ai-integration-development", "ai-automation-for-business", "wordpress-development"],
    projects: [],
  },

  "ai-automation-for-business": {
    name: "AI Automation for Business",
    metaTitle: "AI Automation for Small Business",
    metaDescription:
      "Practical AI automation for small businesses: reduce repetitive work with AI-assisted workflows built into your web tools. Freelance developer, remote service.",
    h1: "AI automation for",
    highlight: "small businesses",
    intro:
      "I help small businesses reduce repetitive manual work by building web-based workflows that use AI services for tasks like sorting requests, drafting replies and summarizing information.",
    problem: {
      heading: "Where AI automation can realistically help",
      paragraphs: [
        "Most small businesses lose time on repeating tasks: reading incoming inquiries, copying details between systems, writing similar replies and compiling reports. Some of this can be automated, and AI is useful where the input is messy text rather than neat numbers.",
        "The practical approach is to pick one repetitive task, automate that well and keep a person in charge of decisions. I focus on useful workflows rather than big promises.",
      ],
    },
    build: {
      heading: "Examples of workflows I can build",
      items: [
        { title: "Inquiry sorting", text: "Reading incoming form messages and tagging them by type or urgency." },
        { title: "Reply drafting", text: "Drafting responses for a person to review and send." },
        { title: "Summaries and reports", text: "Turning long notes or messages into short summaries." },
        { title: "Data entry assistance", text: "Pulling key details from text into your records." },
        { title: "Connecting your tools", text: "Linking your website, forms and internal systems through APIs." },
      ],
    },
    benefits: [
      { title: "Time back", text: "Staff spend less time on routine reading and typing." },
      { title: "Consistency", text: "Similar requests are handled in a similar way." },
      { title: "You stay in control", text: "Important actions can require a person's approval." },
    ],
    fit: {
      heading: "Start small and check the results",
      items: [
        "Begin with one task you do often and can describe clearly.",
        "AI can make mistakes, so outputs affecting customers or money should be reviewed.",
        "Some tasks need no AI at all and are better solved with simple automation or a better form. I'll say so.",
      ],
    },
    process: [
      { title: "Find the task", text: "We list repetitive tasks and pick the best first candidate." },
      { title: "Design the workflow", text: "Define inputs, the AI step, and the human check." },
      { title: "Build and test", text: "I build it and test it on real examples." },
      { title: "Improve", text: "We refine it based on results." },
    ],
    faqs: [
      { question: "What kind of tasks can be automated?", answer: "Repetitive text-based tasks such as sorting inquiries, drafting replies and summarizing information are common starting points." },
      { question: "Will AI replace my staff?", answer: "I design workflows to assist people, not replace judgement. Important decisions can stay with your team." },
      { question: "Do I need special software?", answer: "Usually not; workflows are built into web tools and connected through APIs. We'd confirm this for your case." },
      { question: "How do I know if it's worth it?", answer: "Tell me the task and how often it happens. I'll give an honest view on whether automation is worthwhile." },
    ],
    related: ["ai-integration-development", "ai-chatbot-development", "business-management-software"],
    projects: [],
  },
};

export const serviceSlugs = Object.keys(servicePages);
