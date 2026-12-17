// Plain, crawlable service pages. Written to answer the questions people (and the AI
// assistants they ask) actually type. Keep claims factual: no invented clients or stats.
//
// PRICES & TIMELINES ARE ESTIMATES: typical small-studio ranges in USD, not PipraLab's
// confirmed rates. Review every `engagements` entry before launch.

export type Service = {
  slug: string;
  n: string;
  name: string;
  title: string; // <title> / h1, phrased the way people search
  answer: string; // one-paragraph direct answer: what we do, for whom
  build: { t: string; d: string }[];
  forWho: string[];
  process: { t: string; d: string }[];
  stack: string[];
  engagements: { name: string; time: string; price: string; d: string }[];
  faqs: { q: string; a: string }[];
};

export const PROCESS_INTRO = "Every engagement starts with a short discovery phase, so the estimate you get is based on your systems, not a guess.";

export const SERVICE_PAGES: Service[] = [
  {
    slug: "ai-agents",
    n: "01",
    name: "AI Agents",
    title: "AI agent development for real business tasks",
    answer:
      "PipraLab designs and builds AI agents that complete multi-step work on their own: answering and resolving support tickets, researching and qualifying leads, operating internal tools, and drafting documents for review. Each agent uses your data and your systems through defined tools, runs inside guardrails, logs every action, and hands off to a person when it is unsure.",
    build: [
      { t: "Customer support agents", d: "Resolve common requests end to end (refunds, order status, account changes) and escalate the rest with a written summary." },
      { t: "Sales and research agents", d: "Enrich and qualify inbound leads, research accounts, draft first replies and book meetings into your CRM." },
      { t: "Internal operations agents", d: "Work across your admin panels, spreadsheets and ticketing tools to carry out routine requests from staff." },
      { t: "Knowledge assistants", d: "Answer questions from your documentation, policies and past tickets, with links to the sources used." },
    ],
    forWho: [
      "Teams handling a high volume of repetitive requests that follow known rules",
      "Companies that tried a chatbot and found it could talk but not act",
      "Founders adding agentic features to an existing product",
    ],
    process: [
      { t: "Discovery", d: "Map the task, the systems it touches, and what a correct outcome looks like. Collect real examples." },
      { t: "Evaluation set first", d: "Turn real past cases into a test suite so quality is measured, not assumed." },
      { t: "Build with guardrails", d: "Tools with narrow permissions, confidence thresholds, human approval for risky actions, full audit log." },
      { t: "Pilot, measure, expand", d: "Run on a slice of live traffic, compare against the evaluation set, then widen scope." },
    ],
    stack: ["Claude, GPT and open-weight models (chosen per task)", "Retrieval over your documents", "Tool calling into your APIs", "Evaluation suites", "TypeScript / Python"],
    engagements: [
      { name: "Pilot agent", time: "3–5 weeks", price: "$8k – $15k", d: "One workflow, one channel, evaluation suite, human handoff." },
      { name: "Production agent", time: "6–10 weeks", price: "$20k – $45k", d: "Multiple integrations, permissions, monitoring, escalation rules, admin controls." },
      { name: "Run & improve", time: "Monthly", price: "from $1.5k / month", d: "Monitoring, model updates, new skills, monthly quality report." },
    ],
    faqs: [
      { q: "How much does it cost to build an AI agent for customer support?", a: "A focused pilot that handles one type of request typically costs $8k–$15k and takes 3–5 weeks. A production agent connected to your helpdesk, order system and CRM, with escalation and monitoring, is usually $20k–$45k. Model usage costs are separate and depend on volume; we estimate them during discovery." },
      { q: "How long does it take to build an AI agent?", a: "Three to five weeks for a pilot on a single workflow; six to ten weeks for a production agent with several integrations. The biggest variable is access to your systems and real examples to test against." },
      { q: "What is the difference between an AI agent and a chatbot?", a: "A chatbot answers questions. An agent takes actions: it looks up the order, issues the refund, updates the CRM and tells the customer it is done, all within permissions you define." },
      { q: "How do you stop an AI agent from making mistakes?", a: "We measure it against a test set built from your real cases before launch, restrict each tool to the minimum permissions, require human approval for risky or high-value actions, and route low-confidence cases to a person. Every action is logged." },
      { q: "Which AI model do you use?", a: "Whichever fits the task: Claude, GPT or open-weight models. We keep the model behind an interface so it can be swapped as prices and quality change, which avoids lock-in to one provider." },
      { q: "Can the agent work with Zendesk, HubSpot, Slack or our own tools?", a: "Yes. Anything with an API can become a tool the agent uses. For internal systems without an API, we build a small, secure one." },
      { q: "Who owns the code and the data?", a: "You do. Code is delivered to your repository, and your data stays in your accounts and is not used to train third-party models." },
    ],
  },
  {
    slug: "ai-automation",
    n: "02",
    name: "AI Automation",
    title: "AI automation for business operations and back-office work",
    answer:
      "PipraLab automates repetitive operational work with AI and conventional software together: extracting data from documents, routing and drafting responses to inbound requests, syncing records between systems, and running approval workflows. We automate what is predictable, keep people on the decisions that need judgment, and make every step traceable.",
    build: [
      { t: "Document processing", d: "Invoices, contracts, forms and IDs read, validated against your rules and entered into your systems." },
      { t: "Inbox and request triage", d: "Emails and tickets classified, prioritised, routed and pre-drafted for review." },
      { t: "System-to-system workflows", d: "CRM, ERP, accounting and spreadsheet updates that currently happen by copy and paste." },
      { t: "Reporting automation", d: "Recurring reports assembled, summarised and delivered without manual collation." },
    ],
    forWho: [
      "Operations, finance and support teams losing hours to manual data entry",
      "Businesses whose growth is limited by back-office headcount",
      "Teams with an existing Zapier / Make setup that has outgrown itself",
    ],
    process: [
      { t: "Process audit", d: "Time each step of the current workflow and find where automation pays back fastest." },
      { t: "Design", d: "Decide what is automated, what needs AI, and where a person approves." },
      { t: "Build and test on real data", d: "Run against past cases before touching live work." },
      { t: "Roll out and measure", d: "Track time saved and error rates; hand over with documentation." },
    ],
    stack: ["Document AI and OCR", "LLM classification and extraction", "Workflow orchestration", "Your existing tools via API", "Python / TypeScript"],
    engagements: [
      { name: "Single workflow", time: "2–4 weeks", price: "$5k – $12k", d: "One process automated end to end, with monitoring." },
      { name: "Operations programme", time: "5–8 weeks", price: "$15k – $35k", d: "Several connected workflows across documents and systems." },
      { name: "Run & extend", time: "Monthly", price: "from $1.5k / month", d: "Maintenance, new automations, exception handling." },
    ],
    faqs: [
      { q: "How much does AI automation cost for a small business?", a: "Automating a single workflow, such as invoice entry or ticket triage, typically costs $5k–$12k. A programme covering several connected processes is usually $15k–$35k. We start with the workflow that saves the most time so it pays back first." },
      { q: "Which business processes are worth automating with AI?", a: "High-volume work that follows mostly consistent rules but involves unstructured input: documents, emails, forms, free-text requests. If a new hire could learn it from a checklist, it is usually a good candidate." },
      { q: "Can AI extract data from invoices and contracts accurately?", a: "Yes, for most documents, but not perfectly. We validate extracted fields against your rules and route anything uncertain to a person, so errors are caught instead of silently entered." },
      { q: "How is this different from Zapier or Make?", a: "Those tools move data between apps well. We use them when they fit. Custom automation is worth it when the work involves reading unstructured content, complex rules, high volume or sensitive data that needs tighter control." },
      { q: "Will automation replace my staff?", a: "In practice it removes the repetitive part of their work so the same team can handle more volume and spend time on exceptions and customers." },
      { q: "How long does it take to automate a workflow?", a: "Two to four weeks for a single workflow, including testing on your past data." },
    ],
  },
  {
    slug: "software-engineering",
    n: "03",
    name: "Software Engineering",
    title: "Custom software development: web apps, mobile apps and internal tools",
    answer:
      "PipraLab builds custom web applications, mobile apps, APIs and internal tools for companies that need software shaped around how they work. We write maintainable, tested code, deliver it to your repository, and document it so your team or any competent team can carry it forward.",
    build: [
      { t: "Web applications", d: "Customer portals, marketplaces, dashboards and booking systems." },
      { t: "Mobile apps", d: "Cross-platform iOS and Android apps with a shared codebase." },
      { t: "APIs and backends", d: "Typed, versioned APIs and the services behind them." },
      { t: "Internal tools", d: "Admin panels and operational tools that replace spreadsheets." },
    ],
    forWho: [
      "Startups building a first version that has to survive real users",
      "Businesses replacing spreadsheets or legacy systems",
      "Product teams that need extra engineering capacity",
    ],
    process: [
      { t: "Discovery & scope", d: "Agree what the first release must do and what can wait." },
      { t: "Architecture", d: "Choose boring, proven technology suited to the problem." },
      { t: "Build in short cycles", d: "Working software every one to two weeks, reviewed with you." },
      { t: "Launch & handover", d: "Deployment, monitoring, documentation and support." },
    ],
    stack: ["TypeScript, React, Next.js", "React Native / Expo", "Node.js, Python", "PostgreSQL", "Automated tests and CI"],
    engagements: [
      { name: "Code audit or rescue plan", time: "1–2 weeks", price: "$3k – $6k", d: "Review of an existing codebase with a prioritised plan." },
      { name: "MVP web or mobile app", time: "8–12 weeks", price: "$25k – $60k", d: "First production release with core features." },
      { name: "Embedded engineering", time: "Monthly", price: "from $6k / month per engineer", d: "Ongoing development alongside your team." },
    ],
    faqs: [
      { q: "How much does it cost to build a custom web app?", a: "A first production version with core features typically costs $25k–$60k and takes 8–12 weeks. The range depends mostly on the number of user roles, integrations and how much needs to work offline or in real time." },
      { q: "How much does it cost to build a mobile app for iOS and Android?", a: "With a shared cross-platform codebase, an MVP usually falls in the same $25k–$60k range as a web app. App store review and device testing add one to two weeks." },
      { q: "Who owns the source code?", a: "You do, from the first commit. Code lives in your repository." },
      { q: "Can you take over an existing project from another developer?", a: "Yes. We start with a one to two week audit, tell you plainly what is sound and what is risky, and give a plan before any rewrite is considered." },
      { q: "Do you provide support after launch?", a: "Yes, through a monthly arrangement for fixes, updates and new features, or a handover to your own team with documentation." },
    ],
  },
  {
    slug: "saas-development",
    n: "04",
    name: "SaaS Development",
    title: "SaaS product development: from MVP to multi-tenant platform",
    answer:
      "PipraLab builds SaaS products from first version to scalable platform: multi-tenant architecture, authentication and SSO, subscription billing, onboarding, admin tools and product analytics. We handle the foundations every SaaS needs so your effort goes into the features that make yours different.",
    build: [
      { t: "SaaS MVPs", d: "A launchable first version with sign-up, billing and the core workflow." },
      { t: "Multi-tenant platforms", d: "Data isolation, roles and permissions, team accounts, audit logs." },
      { t: "Billing and subscriptions", d: "Plans, trials, usage-based pricing, invoices and dunning." },
      { t: "AI features in SaaS", d: "Assistants, summarisation, search and automation built into your product." },
    ],
    forWho: [
      "Founders turning a validated idea into a paid product",
      "Agencies or service businesses productising what they do",
      "Existing SaaS teams adding SSO, billing or AI features",
    ],
    process: [
      { t: "Product scoping", d: "Define the smallest version customers will pay for." },
      { t: "Foundations", d: "Auth, tenancy, billing and deployment set up properly from day one." },
      { t: "Core features", d: "Built in weekly cycles with you and early users." },
      { t: "Launch & iterate", d: "Analytics and feedback loops in place before launch." },
    ],
    stack: ["Next.js, TypeScript", "PostgreSQL with tenant isolation", "Stripe billing", "SSO (SAML / OIDC)", "Product analytics"],
    engagements: [
      { name: "SaaS MVP", time: "10–16 weeks", price: "$35k – $80k", d: "Launch-ready product with auth, billing and core features." },
      { name: "Platform build", time: "4–8 months", price: "from $80k", d: "Multi-tenant platform with enterprise features." },
      { name: "Add-on modules", time: "2–4 weeks each", price: "$6k – $15k", d: "SSO, billing, analytics or AI features for an existing product." },
    ],
    faqs: [
      { q: "How much does it cost to build a SaaS MVP?", a: "Typically $35k–$80k over 10–16 weeks for a version you can charge for, including sign-up, subscription billing, the core workflow and an admin panel. Simpler single-workflow products sit at the lower end." },
      { q: "How long does it take to build a SaaS product?", a: "Ten to sixteen weeks for an MVP. A multi-tenant platform with enterprise features such as SSO, audit logs and granular permissions usually takes four to eight months." },
      { q: "What tech stack should a SaaS use?", a: "For most products: TypeScript with Next.js, PostgreSQL and Stripe. It is widely known, easy to hire for and scales well beyond the early stages. We choose differently only when the product needs it." },
      { q: "Can you add AI features to our existing SaaS?", a: "Yes. Common additions are in-product assistants, document summarisation, smarter search and workflow automation, usually as a 2–4 week module." },
      { q: "Do you help with SaaS pricing and billing setup?", a: "We implement plans, trials, seats and usage-based billing with Stripe, and can advise on the structure based on what we have seen work." },
    ],
  },
  {
    slug: "cloud-engineering",
    n: "05",
    name: "Cloud Engineering",
    title: "Cloud engineering: architecture, migration and cost optimisation on AWS, GCP and Azure",
    answer:
      "PipraLab designs, migrates and optimises cloud infrastructure on AWS, Google Cloud and Azure. We build architectures that are reliable, secure and cost-aware, defined as code so they can be reviewed, reproduced and changed safely.",
    build: [
      { t: "Cloud architecture", d: "Designs for new products that scale without over-engineering." },
      { t: "Migrations", d: "From on-premise, VPS hosting or another cloud, with minimal downtime." },
      { t: "Cost optimisation", d: "Find and remove waste in compute, storage and data transfer." },
      { t: "Security hardening", d: "Least-privilege access, network isolation, secrets and backups." },
    ],
    forWho: [
      "Companies whose cloud bill grew faster than their usage",
      "Teams moving off a single server or shared hosting",
      "Startups preparing for a security review or enterprise customers",
    ],
    process: [
      { t: "Assessment", d: "Review current setup, costs, risks and requirements." },
      { t: "Target architecture", d: "A documented design with costs estimated up front." },
      { t: "Implement as code", d: "Terraform or equivalent, reviewed like application code." },
      { t: "Cut over & hand over", d: "Planned migration, runbooks and monitoring." },
    ],
    stack: ["AWS, Google Cloud, Azure", "Terraform / OpenTofu", "Docker, Kubernetes where justified", "Managed databases", "Cloud cost tooling"],
    engagements: [
      { name: "Architecture or cost review", time: "1–2 weeks", price: "$3k – $7k", d: "Findings and a prioritised plan with expected savings." },
      { name: "Cost optimisation", time: "2–4 weeks", price: "$5k – $12k", d: "Implement the savings, not just recommend them." },
      { name: "Cloud migration", time: "4–12 weeks", price: "$15k – $60k", d: "Planned move with infrastructure as code and rollback." },
    ],
    faqs: [
      { q: "How much does a cloud migration cost?", a: "A typical migration of a web application and its database costs $15k–$60k over 4–12 weeks, depending on the number of services, data volume and downtime tolerance. An assessment beforehand fixes the scope." },
      { q: "How can I reduce my AWS bill?", a: "The usual wins are right-sizing instances, removing idle resources, using savings plans or reserved capacity, moving cold data to cheaper storage and cutting data-transfer costs. A 1–2 week review shows which apply to you." },
      { q: "Should we use AWS, Google Cloud or Azure?", a: "For most products any of the three works. The deciding factors are usually existing team experience, credits, specific managed services you need, and where your customers require data to live." },
      { q: "Do we need Kubernetes?", a: "Often not. Many products run more simply and cheaply on managed container or serverless platforms. We recommend Kubernetes when the number of services and the team size justify it." },
      { q: "Can you migrate without downtime?", a: "Usually close to zero, using replication and a planned cut-over window. We agree the acceptable downtime and a rollback plan before starting." },
    ],
  },
  {
    slug: "devops",
    n: "06",
    name: "DevOps",
    title: "DevOps services: CI/CD pipelines, infrastructure as code and observability",
    answer:
      "PipraLab sets up the delivery systems that let teams ship safely and often: automated CI/CD pipelines, infrastructure as code, preview environments, monitoring, alerting and incident runbooks. The goal is that releasing is routine and problems are found by your alerts, not your customers.",
    build: [
      { t: "CI/CD pipelines", d: "Automated tests, builds and deployments on every merge." },
      { t: "Infrastructure as code", d: "Environments defined in version control and reproducible." },
      { t: "Observability", d: "Logs, metrics, tracing, dashboards and alerts that mean something." },
      { t: "Release practices", d: "Preview environments, feature flags and safe rollbacks." },
    ],
    forWho: [
      "Teams deploying by hand or afraid to deploy on Fridays",
      "Startups without a dedicated DevOps engineer",
      "Companies that learn about outages from customers",
    ],
    process: [
      { t: "Delivery audit", d: "Measure how code currently gets to production and where it breaks." },
      { t: "Pipeline & IaC", d: "Automate build, test and deploy; codify environments." },
      { t: "Observability", d: "Instrument the system and define alerts tied to user impact." },
      { t: "Train & hand over", d: "Runbooks and walkthroughs so your team owns it." },
    ],
    stack: ["GitHub Actions, GitLab CI", "Terraform / OpenTofu", "Docker", "OpenTelemetry, Grafana, Sentry", "Feature flags"],
    engagements: [
      { name: "CI/CD setup", time: "1–3 weeks", price: "$4k – $10k", d: "Automated test and deploy pipeline for your stack." },
      { name: "Platform foundations", time: "4–8 weeks", price: "$12k – $30k", d: "IaC, environments, observability and runbooks." },
      { name: "Managed DevOps", time: "Monthly", price: "from $2k / month", d: "Ongoing maintenance, upgrades and on-call support." },
    ],
    faqs: [
      { q: "How much does it cost to set up a CI/CD pipeline?", a: "For a typical web application, $4k–$10k over 1–3 weeks, including automated tests, builds and deployment to staging and production." },
      { q: "Do we need a full-time DevOps engineer?", a: "Many small teams do not. A solid initial setup plus a monthly support arrangement often covers what a startup needs until the infrastructure grows." },
      { q: "What is infrastructure as code and why does it matter?", a: "It means your servers, databases and networks are defined in files under version control. Changes are reviewed, environments are reproducible, and recovering from mistakes is fast." },
      { q: "How do we know about production problems before customers do?", a: "With monitoring tied to what users experience: error rates, latency and failed key actions, with alerts routed to the right person and a runbook for each." },
      { q: "Can you work with our existing CI or cloud setup?", a: "Yes. We improve what you have before suggesting replacements." },
    ],
  },
];

export const findService = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
