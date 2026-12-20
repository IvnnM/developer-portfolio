export type Education = {
  degree: string;
  major: string;
  institution: string;
  period: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  skills: readonly string[];
};

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  achievements: readonly string[];
};

export type Project = {
  slug: string;
  title: string;
  organization: string;
  summary: string;
  technologies: readonly string[];
  demoUrl?: string;
};

export type CaseStudyItem = {
  title: string;
  description: string;
};

export type ProjectPreviewImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectPreview = CaseStudyItem & {
  id: string;
  image?: ProjectPreviewImage;
};

export type CaseStudy = {
  role: {
    intro: readonly string[];
    contributions: readonly string[];
  };
  problem: {
    intro: readonly string[];
    challenges: readonly CaseStudyItem[];
    closing: string;
  };
  solution: {
    intro: readonly string[];
    qrIntro: string;
    qrFeatures: readonly CaseStudyItem[];
    closing: string;
  };
  features: readonly CaseStudyItem[];
  outcomes: {
    intro: string;
    improvements: readonly CaseStudyItem[];
    closing: string;
  };
  previews: readonly ProjectPreview[];
};

export type Profile = {
  name: string;
  title: string;
};

export const profile: Profile = {
  name: "Ivan Medrano",
  title: "Full-Stack Developer",
};

export const aboutParagraphs: readonly string[] = [
  "I'm a Full-Stack Developer with over a year of experience building and maintaining production web and mobile applications for local and international clients. I work across frontend and backend development, translating business requirements into practical software solutions, integrating APIs and third-party services, and delivering applications across web, iOS, and Android.",
  "My experience spans logistics, e-commerce, and business management systems, with a focus on building reliable applications that solve real operational problems.",
];

export const education: Education = {
  degree: "Bachelor of Science in Information Technology",
  major: "Major in Business Analytics",
  institution: "Batangas State University",
  period: "2021–2025",
};

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Vue.js",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Quasar",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: ["PHP", "Laravel", "REST APIs"],
  },
  {
    id: "mobile",
    title: "Mobile",
    skills: ["React Native (iOS and Android)"],
  },
  {
    id: "databases-services",
    title: "Databases & Services",
    skills: ["MySQL", "PostgreSQL", "Supabase", "Firebase"],
  },
  {
    id: "tools-platforms",
    title: "Tools & Platforms",
    skills: [
      "Git & GitHub",
      "Docker",
      "Linux",
      "Figma",
      "WordPress",
      "Power BI",
      "PostHog",
      "VMware",
      "AI-assisted development tools",
      "Project management tools",
    ],
  },
];

// Newest first. The Experience page renders this array in order.
export const experience: readonly ExperienceEntry[] = [
  {
    role: "Full-Stack Developer",
    company: "Rooche Digital IT Solutions",
    period: "March 2026 – Present",
    achievements: [
      "Develop and maintain production web and mobile applications for local and international clients, delivering new features, bug fixes, and ongoing improvements.",
      "Work with REST APIs, webhooks, third-party integrations, and automated background processes to support application functionality.",
      "Develop and maintain a React Native application for iOS and Android, resolving production issues and implementing new features.",
      "Use analytics and AI-assisted development tools to understand user behavior, investigate issues, and support efficient development.",
    ],
  },
  {
    role: "System/Project Coordinator",
    company: "Metro Mobilia Corporation",
    period: "September 2025 – February 2026",
    achievements: [
      "Analyzed existing business processes and translated stakeholder requirements into system workflows, database structures, and application features.",
      "Developed and tested core functionality for a centralized Inventory & Project Tracking System, refining features based on stakeholder feedback.",
      "Deployed the system across multiple branches, improving inventory visibility, project monitoring, and the efficiency of reporting and branch updates.",
    ],
  },
  {
    role: "Front-End Developer Intern",
    company: "Consultare Inc. Group (Remote, USA)",
    period: "February 2025 – May 2025",
    achievements: [
      "Developed four Vue.js/Quasar modules and Bootstrap-based electronic forms to support operational requirements.",
      "Collaborated with developers and stakeholders to implement interface improvements and deliver features within project timelines.",
      "Contributed to quality assurance testing and technical documentation to improve system reliability and user experience.",
    ],
  },
];

export const inventoryProject: Project = {
  slug: "inventory-project-tracking",
  title: "Inventory & Project Tracking System",
  organization: "Metro Mobilia Corporation",
  summary:
    "A centralized web application that brings branch inventory records, stock movements, project tracking, and delivery confirmation into one shared platform.",
  demoUrl: "https://mmc-project-tracking-demo.vercel.app",
  technologies: [
    "PHP",
    "MySQL",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "jQuery",
    "AJAX",
  ],
};

export const capstoneProject: Project = {
  slug: "capstone-e-commerce-demo",
  title: "DKAT E-Commerce & Route Optimization Demo",
  organization:
    "DKAT Chlorine and Swimming Pool Supply Trading (Capstone Project)",
  summary:
    "A browser-only demo of my university capstone for DKAT Chlorine and Swimming Pool Supply Trading — a customer storefront with map-based delivery pinning and a personnel workspace with analytics, inventory management, and optimized delivery routing across Region IV-A.",
  demoUrl: "https://capstone-e-commerce-demo.vercel.app",
  technologies: [
    "React",
    "TypeScript",
    "Vite",
    "Bootstrap",
    "Chart.js",
    "Leaflet",
    "React Router",
  ],
};

// Add future approved projects here so the projects page remains data-driven.
export const projects: readonly Project[] = [inventoryProject, capstoneProject];

export const capstoneCaseStudy: CaseStudy = {
  role: {
    intro: [
      "DKAT Chlorine and Swimming Pool Supply Trading is a swimming pool supplies business serving customers across Region IV-A. For my university capstone, I worked with the business to replace its manual sales and inventory workflows with a centralized web system.",
      "Development was solely mine on a three-person team: I owned the system end to end — gathering requirements with the business, implementing the full stack, building the GIS-based mapping and route features, testing, and deployment — while my teammates prepared the project's documentation.",
    ],
    contributions: [
      "Gathering the business requirements and translating manual workflows into system processes.",
      "Building the full-stack web application covering both the personnel and customer-facing sides.",
      "Implementing sales analytics and GIS-based demand mapping across the five provinces of Region IV-A.",
      "Implementing GIS-based delivery route optimization for multi-stop deliveries.",
      "Assessing the system against ISO 25010 quality requirements and testing it with the business.",
      "Rebuilding the project as a public browser-only demo so the complete workflow can be tried without a backend.",
    ],
  },
  problem: {
    intro: [
      "DKAT recorded orders and inventory manually, so day-to-day operations depended on paper records and repeated manual encoding.",
      "Deliveries were planned without a mapping tool, making it hard to judge visit order, travel time, and cost across a service area spanning five provinces.",
    ],
    challenges: [
      {
        title: "Manual order records",
        description:
          "Every sale was recorded by hand, which slowed daily work and made records easy to get wrong.",
      },
      {
        title: "Limited inventory insight",
        description:
          "Sales performance and stock levels were hard to see in one place, making overstock and mismatches with customer needs difficult to avoid.",
      },
      {
        title: "No geographic view of demand",
        description:
          "Demand across Batangas, Cavite, Laguna, Quezon, and Rizal was invisible on a map, so inventory distribution could not be planned by location.",
      },
      {
        title: "Unplanned delivery routing",
        description:
          "Multi-stop deliveries were sequenced by intuition, driving up travel time and operating costs.",
      },
    ],
    closing:
      "The business needed one system that could centralize sales and inventory data, show demand geographically, and plan deliveries intelligently.",
  },
  solution: {
    intro: [
      "The capstone delivered a sales and inventory management system that integrates prescriptive analytics with Geographic Information Systems (GIS), built around DKAT's real operations across Region IV-A.",
      "It centralizes sales, inventory, and delivery data, then turns that data into actionable views: sales performance, geographic demand, and optimized delivery routes.",
    ],
    qrIntro: "Two GIS-driven capabilities anchored the solution:",
    qrFeatures: [
      {
        title: "GIS demand and revenue mapping",
        description:
          "The system maps demand across the five provinces, helping the business tailor inventory distribution to high-demand areas and forecast where growth will come from.",
      },
      {
        title: "GIS-based route optimization",
        description:
          "Delivery stops are sequenced into an efficient route, reducing travel time and operating costs while keeping deliveries reliable.",
      },
    ],
    closing:
      "The system fused DKAT's static records with dynamic, actionable analytics, changing the daily workflow from manual encoding to real-time data management.",
  },
  features: [
    {
      title: "Sales and analytics dashboard",
      description:
        "Real-time transaction and revenue totals, pending and to-ship counts, a monthly sales trend, top-selling products, and a low-stock table.",
    },
    {
      title: "GIS revenue and demand map",
      description:
        "Revenue across Batangas, Cavite, Laguna, Quezon, and Rizal drawn city by city, with per-city order counts and top products.",
    },
    {
      title: "Product and inventory management",
      description:
        "A searchable catalog with stock levels, restock thresholds, and status badges, visible immediately in the customer shop.",
    },
    {
      title: "Transaction management",
      description:
        "A tabbed order workspace covering pending, to-ship, delivered, and declined, with stock restored when an order is declined.",
    },
    {
      title: "Delivery route optimization",
      description:
        "Select to-ship orders with delivery pins and compute the shortest route from the store, with road distances, travel-time savings, and an offline fallback.",
    },
    {
      title: "Customer storefront and checkout",
      description:
        "A branded shop with cart and a checkout that places a delivery pin on the map for the exact delivery point.",
    },
  ],
  outcomes: {
    intro:
      "The capstone's conclusions tie the system directly to how DKAT works today: manual workflows replaced by real-time data management, with analytics and GIS guiding inventory and delivery decisions.",
    improvements: [
      {
        title: "Real-time data management",
        description:
          "Replacing manual records changed the daily workflow: data became current and shareable instead of reconstructed from paper.",
      },
      {
        title: "Fewer errors and lower costs",
        description:
          "The study credits the integration with minimizing errors and delivering cost savings across sales and inventory operations.",
      },
      {
        title: "Location-aware inventory decisions",
        description:
          "Mapping geographic demand let the business tailor inventory distribution to high-demand areas and avoid excess stock in low-demand ones.",
      },
      {
        title: "Faster, more reliable deliveries",
        description:
          "Route optimization with GIS reduced travel time and operating costs, improving service reliability and customer satisfaction.",
      },
      {
        title: "Validated quality",
        description:
          "The system was assessed against ISO 25010 requirements — functional adequacy, performance, usability, and security — validating its reliability and effectiveness.",
      },
    ],
    closing:
      "The capstone concluded that fusing static records with dynamic, actionable analytics sets a standard other businesses can replicate — and the public demo lets you walk through that workflow yourself.",
  },
  previews: [
    {
      id: "storefront",
      title: "Customer storefront preview",
      description:
        "The DKAT Store catalog with cart and checkout, from the public demo.",
      image: {
        src: "/images/projects/capstone-e-commerce-demo/storefront.png",
        alt: "DKAT Store customer storefront showing the pool supplies catalog, prices, stock levels, cart, and active customer role.",
        width: 1905,
        height: 1825,
      },
    },
    {
      id: "dashboard",
      title: "Personnel dashboard preview",
      description:
        "Stat cards, sales trend, revenue map, and low-stock items, from the public demo.",
      image: {
        src: "/images/projects/capstone-e-commerce-demo/dashboard.png",
        alt: "DKAT personnel dashboard showing transaction and revenue totals, sales trend, provincial revenue, top products, low-stock items, and the Region IV-A revenue map.",
        width: 1905,
        height: 1928,
      },
    },
    {
      id: "route",
      title: "Route optimization preview",
      description:
        "Numbered delivery stops and the optimized route on the map, from the public demo.",
      image: {
        src: "/images/projects/capstone-e-commerce-demo/route.png",
        alt: "DKAT personnel route optimization screen showing four selected Region IV-A delivery stops and an interactive delivery route map.",
        width: 1920,
        height: 1080,
      },
    },
  ],
};

export const inventoryProjectTrackingCaseStudy: CaseStudy = {
  role: {
    intro: [
      "I took ownership of an existing, partially developed Inventory & Project Tracking System and was responsible for completing its development, testing, refinement, and deployment.",
      "Working closely with my lead, I gathered additional business-process information, clarified operational requirements, and translated them into application functionality.",
    ],
    contributions: [
      "Reviewing and continuing the existing application implementation.",
      "Completing and enhancing its frontend and backend functionality.",
      "Working with the existing database structure and implementing the changes needed to support application requirements.",
      "Testing, debugging, and refining features based on stakeholder feedback.",
      "Preparing and deploying the completed system for organizational use.",
    ],
  },
  problem: {
    intro: [
      "Metro Mobilia Corporation managed inventory and project information across multiple branches using separate spreadsheets and manual reporting processes.",
      "Branch personnel had to encode records manually and submit updates, making it difficult to maintain a centralized, reliable view of inventory levels and project progress.",
    ],
    challenges: [
      {
        title: "Limited inventory visibility",
        description:
          "Monitoring stock across branches required gathering information from separate records.",
      },
      {
        title: "Manual reporting",
        description:
          "Consolidating branch updates involved repetitive data collection and encoding.",
      },
      {
        title: "Human error",
        description:
          "Manual spreadsheet entry increased the risk of inaccurate or inconsistent information.",
      },
      {
        title: "Difficult project monitoring",
        description:
          "Tracking project status and progress across branches was inefficient.",
      },
    ],
    closing:
      "The organization needed a centralized system that could simplify record management, improve information reliability, and make inventory and project updates easier to monitor.",
  },
  solution: {
    intro: [
      "The Inventory & Project Tracking System is a centralized web application developed to simplify inventory management and project monitoring across multiple branches.",
      "It brings previously fragmented spreadsheet-based workflows into a shared platform where personnel can manage inventory records, monitor stock movements, and track project progress.",
    ],
    qrIntro:
      "To reduce repetitive manual encoding and improve operational workflows, I implemented two QR code-based features:",
    qrFeatures: [
      {
        title: "Inventory QR Scanning",
        description:
          "Automatically retrieves item information and records the corresponding stock transaction.",
      },
      {
        title: "QR Code-Based Delivery Confirmation",
        description:
          "Allows recipients to scan a delivery QR code, access a dedicated confirmation page, and upload photos. Upon submission, the system automatically updates the delivery status.",
      },
    ],
    closing:
      "By centralizing these processes, the application helps streamline daily operations, improve information accessibility, and support more consistent inventory and project monitoring.",
  },
  features: [
    {
      title: "QR Code-Based Inventory Transactions",
      description:
        "Implemented QR code scanning functionality that automatically retrieves item information and records stock transactions, reducing repetitive manual encoding during inventory operations.",
    },
    {
      title: "QR Code-Based Delivery Confirmation",
      description:
        "Developed a recipient-facing workflow where scanning a delivery QR code redirects the recipient to a confirmation page. The recipient uploads photo documentation, and the system automatically updates the delivery status upon submission.",
    },
  ],
  outcomes: {
    intro:
      "The completed Inventory & Project Tracking System provided Metro Mobilia Corporation with a more centralized approach to managing inventory, projects, and delivery-related operations across multiple branches.",
    improvements: [
      {
        title: "Improved inventory visibility",
        description:
          "Made it easier to access organized inventory records, monitor stock movements, and review information across branches.",
      },
      {
        title: "Reduced reliance on manual encoding",
        description:
          "Introduced QR code-based inventory transactions to simplify item retrieval and reduce repetitive data entry, helping minimize opportunities for encoding errors.",
      },
      {
        title: "More efficient reporting and coordination",
        description:
          "Centralized branch information to simplify the collection of updates and preparation of operational reports.",
      },
      {
        title: "Easier project monitoring",
        description:
          "Provided a shared platform for reviewing project records and tracking progress.",
      },
      {
        title: "Streamlined delivery confirmation",
        description:
          "Enabled recipients to submit photo documentation through a QR code-based workflow, automatically updating the associated delivery status upon submission.",
      },
    ],
    closing:
      "Overall, the project replaced several disconnected manual processes with integrated digital workflows, supporting more accessible information and more consistent day-to-day operations.",
  },
  previews: [
    {
      id: "dashboard",
      title: "Inventory dashboard preview",
      description:
        "Branch portfolio overview with project totals, delivery status, and a school map.",
      image: {
        src: "/images/projects/inventory-project-tracking/dashboard.png",
        alt: "PhilGEPS Tracker dashboard showing portfolio totals, status breakdown, recent deliveries, and a school map.",
        width: 1920,
        height: 2628,
      },
    },
    {
      id: "inventory-scan",
      title: "Inventory QR scan preview",
      description:
        "Package retrieval and stock transaction entry through QR scanning.",
      image: {
        src: "/images/projects/inventory-project-tracking/inventory-scan.png",
        alt: "PhilGEPS Tracker package QR scan screen showing a camera scanner and a stock transaction form.",
        width: 1920,
        height: 1366,
      },
    },
    {
      id: "delivery-confirmation",
      title: "Delivery confirmation preview",
      description:
        "Delivery records and the generated QR link used for recipient delivery confirmation.",
      image: {
        src: "/images/projects/inventory-project-tracking/delivery-confirmation.png",
        alt: "PhilGEPS Tracker delivery records screen showing a delivery confirmation QR code.",
        width: 1920,
        height: 1282,
      },
    },
  ],
};
