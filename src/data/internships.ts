export type Internship = {
  id: string;
  title: string;
  summary: string;
  duration: string;
  focus: string;
  mode: "On-site" | "Remote" | "Hybrid";
  applicationDeadline: string;
  highlights: string[];
  tools: string[];
};

export const internships: Internship[] = [
  {
    id: "ux_design",
    title: "Product Design & UX Research",
    summary:
      "Design inclusive digital experiences through user research, rapid prototyping, and design systems.",
    duration: "12 weeks | Summer 2024",
    focus: "Human-centered UX | Accessibility",
    mode: "Hybrid",
    applicationDeadline: "April 30, 2024",
    highlights: [
      "1:1 mentorship with senior product designers",
      "Weekly usability testing with real users",
      "Design ops & component library deep dive"
    ],
    tools: ["Figma", "Maze", "Notion"]
  },
  {
    id: "frontend_engineering",
    title: "Frontend Engineering",
    summary:
      "Build performant web interfaces with modern frameworks, accessibility-first engineering, and design collaboration.",
    duration: "14 weeks | Summer 2024",
    focus: "Next.js | TypeScript | Design Systems",
    mode: "Remote",
    applicationDeadline: "April 15, 2024",
    highlights: [
      "Ship features to 200K+ monthly users",
      "Cross-functional pairing with designers",
      "Performance & accessibility sprints"
    ],
    tools: ["Next.js", "Storybook", "Playwright"]
  },
  {
    id: "backend_platform",
    title: "Backend Platform",
    summary:
      "Design resilient APIs and data pipelines, implement observability, and optimize cloud infrastructure costs.",
    duration: "16 weeks | Summer 2024",
    focus: "Scalable Microservices | Observability",
    mode: "Hybrid",
    applicationDeadline: "May 7, 2024",
    highlights: [
      "Hands-on with serverless & container workloads",
      "Incident response game days",
      "Technical architecture reviews"
    ],
    tools: ["Node.js", "PostgreSQL", "AWS"]
  },
  {
    id: "data_science",
    title: "Data Science & Analytics",
    summary:
      "Transform raw product data into actionable insights through modeling, visualization, and experimentation.",
    duration: "12 weeks | Fall 2024",
    focus: "Applied ML | Experimentation",
    mode: "Remote",
    applicationDeadline: "June 10, 2024",
    highlights: [
      "Real-world experimentation frameworks",
      "Mentorship from staff data scientists",
      "Executive readout & storytelling practice"
    ],
    tools: ["Python", "dbt", "Tableau"]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Engineering",
    summary:
      "Secure systems through threat modeling, penetration testing, and building automated defense mechanisms.",
    duration: "10 weeks | Summer 2024",
    focus: "Application Security | Threat Detection",
    mode: "On-site",
    applicationDeadline: "April 1, 2024",
    highlights: [
      "Purple team workshops with industry experts",
      "Build automated security scanners",
      "Incident response simulations"
    ],
    tools: ["Burp Suite", "Splunk", "Python"]
  },
  {
    id: "ai_research",
    title: "Applied AI Research",
    summary:
      "Prototype intelligent features, evaluate LLM capabilities, and ship ethically-grounded AI user workflows.",
    duration: "14 weeks | Summer 2024",
    focus: "Responsible AI | Prototyping",
    mode: "Hybrid",
    applicationDeadline: "May 1, 2024",
    highlights: [
      "Rapid iteration with multimodal models",
      "Human-in-the-loop evaluation labs",
      "AI governance & policy cohort"
    ],
    tools: ["PyTorch", "LangChain", "Weights & Biases"]
  },
  {
    id: "product_management",
    title: "Product Management",
    summary:
      "Define product strategy, map customer journeys, and orchestrate delivery across engineering and design teams.",
    duration: "12 weeks | Summer 2024",
    focus: "Discovery | Roadmapping | Delivery",
    mode: "Hybrid",
    applicationDeadline: "April 18, 2024",
    highlights: [
      "Own a roadmap track end-to-end",
      "Shadow executive steering meetings",
      "Launch metrics & KPI storytelling"
    ],
    tools: ["Miro", "Linear", "Amplitude"]
  },
  {
    id: "marketing_growth",
    title: "Growth Marketing",
    summary:
      "Run multi-channel growth campaigns, analyze funnel performance, and experiment with lifecycle automation.",
    duration: "10 weeks | Summer 2024",
    focus: "Lifecycle Marketing | Experimentation",
    mode: "Remote",
    applicationDeadline: "May 10, 2024",
    highlights: [
      "Design A/B experiments from concept to readout",
      "Launch GTM campaigns with sales enablement",
      "Content strategy with brand studio"
    ],
    tools: ["HubSpot", "Segment", "Looker"]
  },
  {
    id: "people_ops",
    title: "People Operations",
    summary:
      "Elevate employee experience through onboarding journeys, talent programs, and culture initiatives.",
    duration: "12 weeks | Fall 2024",
    focus: "Employee Experience | Cultural Programs",
    mode: "Hybrid",
    applicationDeadline: "July 1, 2024",
    highlights: [
      "Design onboarding rituals with DEI lens",
      "Salary benchmarking & people analytics",
      "Leadership coaching clinics"
    ],
    tools: ["Workday", "CultureAmp", "Airtable"]
  },
  {
    id: "finance_ops",
    title: "Finance & Business Operations",
    summary:
      "Model growth scenarios, streamline operations, and build dashboards that guide executive decisions.",
    duration: "14 weeks | Fall 2024",
    focus: "Strategic Finance | BizOps",
    mode: "Remote",
    applicationDeadline: "June 24, 2024",
    highlights: [
      "Own forecasting model improvements",
      "Executive QBR storytelling",
      "Cross-functional OKR alignment"
    ],
    tools: ["Excel", "Mode", "SQL"]
  }
];
