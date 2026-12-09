import type { StrapiMedia } from "@/types/strapi";

function makeMedia(fileName: string, alt: string): StrapiMedia {
  return {
    id: 1,
    documentId: fileName,
    name: fileName,
    alternativeText: alt,
    url: `/site-media/${fileName}`,
    width: 1600,
    height: 1000,
  };
}

const LOGO_MEDIA: StrapiMedia = {
  id: 99,
  documentId: "sarvesh-emblem",
  name: "sarvesh-emblem.svg",
  alternativeText: "Sarvesh Energy Private Ltd. Logo",
  url: "/images/sarvesh-emblem.svg",
  width: 120,
  height: 120,
};

const MEDIA = {
  hero: makeMedia("hero-renewable.jpg", "Utility-scale solar PV array and wind turbines at golden hour"),
  solar: makeMedia("solar-vertical.jpg", "Utility-scale ground-mounted solar photovoltaic array"),
  wind: makeMedia("wind-vertical.jpg", "Utility wind turbines along a highland ridge"),
  storage: makeMedia("storage-tech.jpg", "Battery energy storage facility and high-voltage grid substation"),
  scada: makeMedia("scada-engineering.jpg", "Renewable energy SCADA engineering control room"),
  sustainability: makeMedia("sustainability-earth.jpg", "Natural ground cover thriving beneath solar arrays"),
};

const TECHNOLOGIES = [
  {
    id: 1,
    documentId: "tech-topcon",
    title: "N-Type TOPCon Modules",
    slug: "n-type-topcon-modules",
    category: "Solar PV Modules",
    deploymentStatus: "Evaluated",
    featured: true,
    displayOrder: 1,
    coverImage: MEDIA.solar,
    summary: "A mainstream high-efficiency cell architecture being evaluated for utility-scale deployment.",
    description:
      "The company intends to evaluate commercially established and emerging technologies based on energy yield, lifecycle cost, equipment reliability, maintainability, environmental conditions and compatibility with grid requirements.\n\nTechnology selection will be guided by independent engineering, supplier credentials, warranties, service support, applicable standards and total lifecycle value.",
    features: [
      { title: "Cell Architecture", description: "Mainstream high-efficiency cell architecture evaluated for utility-scale deployment.", metric: "Evaluated" },
    ],
    benefits: [
      { title: "Lifecycle Value", description: "Assessed on energy yield, lifecycle cost, reliability and grid compatibility.", iconName: "sun" },
    ],
  },
  {
    id: 2,
    documentId: "tech-hjt",
    title: "HJT Modules",
    slug: "hjt-modules",
    category: "Solar PV Modules",
    deploymentStatus: "Evaluated",
    featured: true,
    displayOrder: 2,
    coverImage: MEDIA.solar,
    summary: "An alternative high-efficiency technology that may be assessed against cost, performance and supplier bankability.",
    description:
      "An alternative high-efficiency photovoltaic module option assessed alongside independent engineering reviews, supplier credentials, warranties, service support and total lifecycle value.",
    features: [
      { title: "Alternative Option", description: "Assessed against cost, performance and supplier bankability.", metric: "Evaluated" },
    ],
    benefits: [
      { title: "Supplier Bankability", description: "Evaluated for supplier credentials, warranties and lifecycle value.", iconName: "sparkles" },
    ],
  },
  {
    id: 3,
    documentId: "tech-bifacial",
    title: "Bifacial PV Modules",
    slug: "bifacial-pv-modules",
    category: "Solar PV Modules",
    deploymentStatus: "Evaluated",
    featured: true,
    displayOrder: 3,
    coverImage: MEDIA.hero,
    summary: "Can generate additional energy from rear-side irradiance where ground reflectivity and plant design support it.",
    description:
      "Evaluated for utility-scale solar photovoltaic plants where site ground reflectivity and plant engineering design support rear-side irradiance capture.",
    features: [
      { title: "Rear-Side Irradiance", description: "Generates additional energy where ground reflectivity and plant design support it.", metric: "Evaluated" },
    ],
    benefits: [
      { title: "Plant Design Integration", description: "Assessed as part of total lifecycle energy yield and site suitability.", iconName: "sun" },
    ],
  },
  {
    id: 4,
    documentId: "tech-inverters",
    title: "Advanced String Inverters",
    slug: "advanced-string-inverters",
    category: "Power Conversion",
    deploymentStatus: "Evaluated",
    featured: true,
    displayOrder: 4,
    coverImage: MEDIA.storage,
    summary: "Provide modular power conversion, MPPT capability, granular monitoring and grid-support functions.",
    description:
      "Modular power conversion architecture providing Maximum Power Point Tracking (MPPT), granular array monitoring and compatibility with grid-support requirements.",
    features: [
      { title: "Modular Power Conversion", description: "Includes MPPT capability, granular monitoring and grid-support functions.", metric: "Evaluated" },
    ],
    benefits: [
      { title: "Grid Support", description: "Supports granular fault visibility and grid requirement compliance.", iconName: "zap" },
    ],
  },
  {
    id: 5,
    documentId: "tech-tracking",
    title: "Single-Axis Tracking",
    slug: "single-axis-tracking",
    category: "Solar Mounting",
    deploymentStatus: "Evaluated",
    featured: false,
    displayOrder: 5,
    coverImage: MEDIA.solar,
    summary: "Can increase solar capture by following the sun; suitability depends on land, terrain, wind loading and lifecycle economics.",
    description:
      "Solar tracking system evaluated on a site-specific basis considering land characteristics, terrain, wind loading conditions and total lifecycle economics.",
    features: [
      { title: "Site-Specific Suitability", description: "Depends on land, terrain, wind loading and lifecycle economics.", metric: "Evaluated" },
    ],
    benefits: [
      { title: "Solar Capture", description: "Assessed to balance increased solar capture against site structural and cost factors.", iconName: "compass" },
    ],
  },
  {
    id: 6,
    documentId: "tech-scada",
    title: "SCADA & Performance Analytics",
    slug: "scada-performance-analytics",
    category: "Digital Operations",
    deploymentStatus: "Evaluated",
    featured: false,
    displayOrder: 6,
    coverImage: MEDIA.scada,
    summary: "Enable plant-wide monitoring, fault identification, performance ratio analysis and remote operational oversight.",
    description:
      "Digital monitoring and analytics systems enabling plant-wide visibility, structured fault identification, performance ratio analysis and remote operational oversight.",
    features: [
      { title: "Operational Oversight", description: "Plant-wide monitoring, fault identification and performance ratio analysis.", metric: "Evaluated" },
    ],
    benefits: [
      { title: "Digital Monitoring", description: "Supports operational performance monitoring and preventive maintenance.", iconName: "activity" },
    ],
  },
  {
    id: 7,
    documentId: "tech-robotics",
    title: "Robotic Module Cleaning",
    slug: "robotic-module-cleaning",
    category: "O&M Automation",
    deploymentStatus: "Evaluated",
    featured: false,
    displayOrder: 7,
    coverImage: MEDIA.sustainability,
    summary: "Can help manage soiling losses and water use, with selection based on site dust conditions and operating costs.",
    description:
      "Automated module cleaning technology evaluated to help manage soiling losses and water use, with deployment decisions guided by site dust conditions and operating costs.",
    features: [
      { title: "Soiling & Water Management", description: "Selection based on site dust conditions and operating costs.", metric: "Evaluated" },
    ],
    benefits: [
      { title: "Resource Stewardship", description: "Helps balance array cleanliness with responsible water usage.", iconName: "leaf" },
    ],
  },
  {
    id: 8,
    documentId: "tech-bess",
    title: "Battery Energy Storage",
    slug: "battery-energy-storage",
    category: "Grid Storage",
    deploymentStatus: "Evaluated",
    featured: false,
    displayOrder: 8,
    coverImage: MEDIA.storage,
    summary: "A potential future integration for energy shifting and grid flexibility, subject to project economics and offtake requirements.",
    description:
      "Evaluated as a potential future integration option for energy shifting and grid flexibility, subject to project economics and commercial offtake requirements.",
    features: [
      { title: "Energy Shifting", description: "Subject to project economics and offtake requirements.", metric: "Evaluated" },
    ],
    benefits: [
      { title: "Grid Flexibility", description: "Supports evaluation of future hybrid and dispatchable renewable solutions.", iconName: "battery" },
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    documentId: "proj-hospeth-150mw",
    title: "Proposed 150 MW Solar Energy Development — Hospeth",
    slug: "utility-scale-solar-pv-concept",
    projectType: "Solar",
    location: "Hospeth, Jath Taluka, Sangli District",
    stateRegion: "Maharashtra",
    capacityLabel: "150 MW (Proposed)",
    projectStatus: "Proposed",
    featured: true,
    latitude: 17.049,
    longitude: 75.214,
    heroImage: MEDIA.solar,
    summary:
      "Proposed 150 MW utility-scale grid-connected solar photovoltaic generation project at Hospeth, Jath Taluka, Sangli District, Maharashtra across approximately 400 acres of identified land.",
    description:
      "The company’s proposed solar development is a key strategic opportunity within its broader renewable energy expansion vision.\n\nThe proposed project reflects Sarvesh Energy’s intent to strengthen its participation in solar power generation and contribute to the region’s renewable energy infrastructure. The final plant configuration, land utilisation, grid evacuation arrangements and development schedule will be established through detailed technical and statutory assessments.\n\nThe company’s approach is to develop renewable energy assets that are technically sound, commercially sustainable and capable of contributing to the wider electricity ecosystem.",
    specifications: [
      { label: "Proposed Capacity", value: "150 MW", unit: "Solar PV" },
      { label: "Location", value: "Hospeth, Jath Taluka", unit: "Sangli District, Maharashtra" },
      { label: "Identified Land", value: "Approximately 400 acres", unit: "Identified" },
      { label: "Development Intent", value: "Grid-connected renewable electricity generation" },
      { label: "Project Status", value: "Proposed", unit: "Subject to Assessments" },
    ],
    highlights: [
      { title: "Proposed Solar PV Generation", metric: "150 MW (Proposed)", description: "Utility-scale solar photovoltaic generation initiative.", iconName: "sun" },
      { title: "Identified Project Land", metric: "~400 Acres", description: "Located at Hospeth, Jath Taluka, Sangli District, Maharashtra.", iconName: "compass" },
    ],
  },
  {
    id: 2,
    documentId: "proj-hybrid-study",
    title: "Hybrid Wind-Solar Integration Study",
    slug: "hybrid-wind-solar-integration-study",
    projectType: "Hybrid",
    location: "High-Wind Resource Zone (Proposed)",
    stateRegion: "Evaluation Stage",
    capacityLabel: "Proposed Hybrid Concept",
    projectStatus: "Proposed",
    featured: true,
    heroImage: MEDIA.wind,
    summary:
      "Proposed co-located wind and solar hybrid profile designed to evaluate shared transmission corridor utilization and complementary generation.",
    description:
      "Combining complementary daytime solar generation with wind profiles to evaluate capacity utilization across shared grid evacuation infrastructure.",
    specifications: [
      { label: "Generation Mix", value: "Solar + Wind", unit: "Hybrid" },
      { label: "Project Stage", value: "Proposed", unit: "Evaluation" },
    ],
    highlights: [
      { title: "Grid Efficiency", metric: "Shared Line", description: "Evaluated substation and transmission bay usage.", iconName: "wind" },
    ],
  },
  {
    id: 3,
    documentId: "proj-bess-framework",
    title: "Grid-Ready Energy Storage Framework",
    slug: "grid-ready-energy-storage-framework",
    projectType: "Energy Storage",
    location: "Regional Grid Node (Proposed)",
    stateRegion: "Evaluation Stage",
    capacityLabel: "Proposed BESS Concept",
    projectStatus: "Proposed",
    featured: true,
    heroImage: MEDIA.storage,
    summary:
      "Proposed utility-scale battery energy storage architecture evaluated for energy shifting and grid flexibility.",
    description:
      "A potential future integration for energy shifting and grid flexibility, subject to project economics and offtake requirements.",
    specifications: [
      { label: "Storage Focus", value: "BESS Integration", unit: "Evaluated" },
      { label: "Project Stage", value: "Proposed", unit: "Concept" },
    ],
    highlights: [
      { title: "Grid Flexibility", metric: "BESS", description: "Evaluated for energy shifting and grid flexibility.", iconName: "battery" },
    ],
  },
];

const JOBS = [
  {
    id: 1,
    documentId: "job-solar-lead",
    title: "Solar PV Design & Engineering Lead",
    slug: "solar-pv-design-engineering-lead",
    department: "Engineering",
    location: "Pune, Maharashtra (Hybrid / Site Travel)",
    employmentType: "Full-Time",
    experienceLevel: "5+ Years",
    isOpen: true,
    summary:
      "Lead utility-scale solar PV plant layout optimization, yield modeling, string sizing, and electrical engineering reviews.",
    description:
      "We are seeking an experienced Solar PV Design Engineer to guide technical evaluation, detailed engineering design, and EPC technical reviews for utility-scale solar and hybrid developments.",
    responsibilities:
      "- Perform energy yield simulations and layout optimization\n- Review DC/AC electrical layouts and equipment specifications\n- Coordinate with grid and substation engineering consultants",
    requirements:
      "- Bachelor degree in Electrical or Renewable Energy Engineering\n- Proficiency in utility-scale solar engineering standards",
  },
  {
    id: 2,
    documentId: "job-project-dev",
    title: "Renewable Project Development Associate",
    slug: "renewable-project-development-associate",
    department: "Project Development",
    location: "Pune, Maharashtra",
    employmentType: "Full-Time",
    experienceLevel: "3+ Years",
    isOpen: true,
    summary:
      "Support site feasibility, statutory permitting, grid connectivity applications, and stakeholder coordination across early-stage projects.",
    description:
      "Work closely with land, regulatory, and engineering teams to advance renewable energy sites through Assess & Validate and Plan & Authorise milestones.",
    responsibilities:
      "- Coordinate land due diligence and site survey schedules\n- Track statutory permits and state nodal agency filings\n- Maintain structured project readiness documentation",
    requirements:
      "- Experience in solar or wind project development workflows\n- Strong analytical and stakeholder coordination skills",
  },
];

const NEWS = [
  {
    id: 1,
    documentId: "news-five-stage",
    title: "Sarvesh Energy Establishes Structured 5-Stage Project Delivery Framework",
    slug: "sarvesh-energy-five-stage-delivery-framework",
    category: "Company Update",
    publishedDate: "2026-12-01",
    authorName: "Sarvesh Energy Corporate Communications",
    featured: true,
    coverImage: MEDIA.hero,
    summary:
      "Standardizing renewable energy project execution from Assess & Validate and Plan & Authorise through Commission & Operate.",
    content:
      "Sarvesh Energy Private Ltd. follows a structured, milestone-led approach to renewable energy development, coordinating technical, commercial, regulatory and operational workstreams while engaging qualified specialist partners wherever required.",
  },
  {
    id: 2,
    documentId: "news-tech-eval",
    title: "Evaluating Next-Generation N-Type Solar & Grid Storage Architectures",
    slug: "evaluating-n-type-solar-and-grid-storage",
    category: "Industry Insight",
    publishedDate: "2026-11-18",
    authorName: "Sarvesh Energy Engineering Desk",
    featured: true,
    coverImage: MEDIA.storage,
    summary:
      "Technical evaluation of TOPCon, HJT, bifacial modules, robotic cleaning, and battery storage for utility-scale clean energy.",
    content:
      "Technology selection at Sarvesh Energy is guided by independent engineering, supplier credentials, warranties, service support, applicable standards and total lifecycle value.",
  },
];

export const STATIC_SINGLE_TYPES: Record<string, unknown> = {
  "global-setting": {
    id: 1,
    documentId: "global-setting",
    siteName: "Sarvesh Energy Private Ltd.",
    tagline: "Clean Energy. Responsible Growth.",
    logo: LOGO_MEDIA,
    logoLight: LOGO_MEDIA,
    navigationItems: [
      {
        label: "Company",
        href: "/company",
        subItems: [
          { label: "About Us", href: "/company#about", description: "Corporate profile & CRS Group heritage" },
          { label: "Vision & Mission", href: "/company#vision-mission", description: "Long-term clean energy direction" },
          { label: "Core Values", href: "/company#core-values", description: "6 guiding enterprise principles" },
          { label: "Leadership", href: "/company#leadership", description: "Directors & Promoters" },
        ],
      },
      {
        label: "Business Verticals",
        href: "/business-verticals",
        subItems: [
          { label: "Wind Energy", href: "/business-verticals/wind-energy", description: "Wind generation & asset management" },
          { label: "Solar Energy", href: "/business-verticals/solar-energy", description: "Utility-scale solar PV parks" },
          { label: "Generation Capacity", href: "/business-verticals/generation-capacity", description: "80 MW licence & 150–200 MW expansion" },
        ],
      },
      { label: "Projects", href: "/projects" },
      { label: "Technology", href: "/technology" },
      {
        label: "Strategy & ESG",
        href: "/development-process",
        subItems: [
          { label: "Development Process", href: "/development-process", description: "5-stage milestone delivery" },
          { label: "Sustainability", href: "/sustainability", description: "4 core ESG & safety pillars" },
          { label: "Future Growth", href: "/future-growth", description: "150–200 MW expansion outlook" },
          { label: "News & Updates", href: "/news", description: "Corporate announcements" },
        ],
      },
      { label: "Contact", href: "/contact" },
    ],
    primaryCta: { label: "Enquire Now", href: "/contact#enquiry-form", variant: "primary" },
    footerDescription:
      "Sarvesh Energy Private Ltd. is a renewable energy enterprise committed to developing, generating and delivering clean, reliable and sustainable power with a focus on wind and solar energy.",
    footerColumns: [
      {
        title: "Corporate",
        links: [
          { label: "Company Overview", href: "/company" },
          { label: "Development Process", href: "/development-process" },
          { label: "Sustainability", href: "/sustainability" },
          { label: "Future Growth", href: "/future-growth" },
          { label: "Careers", href: "/careers" },
          { label: "News & Updates", href: "/news" },
        ],
      },
      {
        title: "Verticals & Solutions",
        links: [
          { label: "Wind Energy", href: "/business-verticals/wind-energy" },
          { label: "Solar Energy", href: "/business-verticals/solar-energy" },
          { label: "Generation Capacity", href: "/business-verticals/generation-capacity" },
          { label: "Projects Portfolio", href: "/projects" },
          { label: "Technology Stack", href: "/technology" },
        ],
      },
    ],
    contactDetails: [
      {
        label: "Corporate Office",
        value: "111/14, Sanmati Co-Op Housing Society, Agarkar Nagar, Pune – 411001, Maharashtra, India.",
        type: "address",
      },
      { label: "Phone", value: "+91 9552533333", type: "phone", href: "tel:+919552533333" },
      { label: "Email", value: "contact@sarveshenergy.in", type: "email", href: "mailto:contact@sarveshenergy.in" },
      { label: "Projects", value: "projects@sarveshenergy.in", type: "email", href: "mailto:projects@sarveshenergy.in" },
    ],
    copyrightText: "© Sarvesh Energy Private Ltd. All rights reserved.",
  },

  "home-page": {
    id: 1,
    documentId: "home-page",
    hero: {
      eyebrow: "Sarvesh Energy Private Ltd. • Renewable Energy & Power Generation",
      heading: "Clean Energy. Responsible Growth.",
      subheading:
        "Developing renewable energy capabilities through wind and solar power, advanced technologies and disciplined enterprise management.",
      backgroundImage: MEDIA.hero,
      primaryCta: { label: "Explore Projects", href: "/projects", variant: "primary" },
      secondaryCta: { label: "Contact Us", href: "/contact", variant: "secondary" },
      heroStats: [
        { value: "80 MW", label: "Existing Generation Licence", verificationNote: "Licensed Foundation" },
        { value: "150–200 MW", label: "Capacity Expansion Under Process", verificationNote: "Under Process" },
        { value: "150 MW", label: "Proposed Solar PV Project", verificationNote: "Hospeth, Sangli (Proposed)" },
        { value: "~400 Acres", label: "Identified Project Land", verificationNote: "Jath Taluka, Maharashtra" },
      ],
    },
    companyOverview: {
      eyebrow: "01 | Company Overview",
      title: "Powering Progress. Energising a Sustainable Future.",
      summary:
        "Sarvesh Energy Private Ltd. is a renewable energy enterprise committed to developing, generating and delivering clean, reliable and sustainable power.",
      body:
        "Drawing upon the broader entrepreneurial experience of the CRS Group across business development, infrastructure, manufacturing, real estate, education and information technology, Sarvesh Energy combines an existing licensed generation capability with a forward-looking expansion strategy.",
      image: MEDIA.scada,
      cta: { label: "Explore Company Profile", href: "/company", variant: "primary" },
    },
    highlightsEyebrow: "Corporate Profile",
    highlightsTitle: "Sarvesh Energy at a Glance",
    companyHighlights: [
      { title: "Business Sector", metric: "Power Generation", description: "Renewable energy and power generation.", iconName: "zap" },
      { title: "Core Verticals", metric: "Wind & Solar", description: "Wind energy and solar energy.", iconName: "sun" },
      { title: "Strategic Focus", metric: "Utility-Scale", description: "Utility-scale renewable generation and associated infrastructure.", iconName: "compass" },
      { title: "Head Office", metric: "Pune, India", description: "Pune, Maharashtra, India.", iconName: "globe" },
    ],
    verticalsShowcase: {
      eyebrow: "02 | Principles and Capabilities",
      title: "Wind Energy, Solar Energy & Generation Capacity",
      description:
        "Focused on harnessing renewable natural resources through appropriate technologies, efficient infrastructure and commercially sustainable operating models.",
      image: MEDIA.wind,
      cta: { label: "View Business Verticals", href: "/business-verticals", variant: "primary" },
    },
    verticalCards: [
      {
        title: "Wind Energy",
        metric: "Established Vertical",
        description: "Participation in wind generation, modern turbine technologies, grid connectivity, operational performance monitoring and asset management.",
        iconName: "wind",
      },
      {
        title: "Solar Energy",
        metric: "Key Growth Vertical",
        description: "Ground-mounted solar plants, high-efficiency modules, advanced inverters, energy management systems and long-term power sale arrangements.",
        iconName: "sun",
      },
      {
        title: "Generation Capacity",
        metric: "80 MW + 150–200 MW",
        description: "Built on an existing 80 MW generation licence, with capacity expansion to approximately 150 MW to 200 MW currently under process.",
        iconName: "zap",
      },
    ],
    capacitySectionEyebrow: "03 | Generation Capacity",
    capacitySectionTitle: "Existing Capability & Expansion",
    capacitySectionDescription:
      "Sarvesh Energy’s growth strategy builds on its existing licensed generation capacity while pursuing further expansion in renewable power generation.",
    capacityStats: [
      { value: "80 MW", label: "Existing Generation Licence", caption: "Existing licence for 80 MW of power generation.", verificationNote: "Existing Generation Licence" },
      { value: "150–200 MW", label: "Capacity Expansion Under Process", caption: "Subject to applicable regulatory, technical and commercial requirements.", verificationNote: "Under Process" },
      { value: "150 MW", label: "Proposed Solar PV Project", caption: "Hospeth, Jath Taluka, Sangli District, Maharashtra.", verificationNote: "Proposed" },
      { value: "~400 Acres", label: "Identified Land Parcel", caption: "Identified land for grid-connected renewable electricity generation.", verificationNote: "Proposed Initiative" },
    ],
    projectsShowcase: {
      eyebrow: "04 | Strategic Growth Initiative",
      title: "Solar Energy Development & Project Portfolio",
      description:
        "Featuring the proposed 150 MW utility-scale solar photovoltaic project at Hospeth, Jath Taluka, Sangli District, Maharashtra across approximately 400 acres of identified land.",
      cta: { label: "View All Projects", href: "/projects", variant: "primary" },
    },
    featuredProjects: PROJECTS,
    technologyShowcase: {
      eyebrow: "05 | Technology Approach",
      title: "Technologies for Solar Power Generation",
      description:
        "Evaluating commercially established and emerging technologies based on energy yield, lifecycle cost, equipment reliability, maintainability and grid compatibility.",
      cta: { label: "Explore Technology", href: "/technology", variant: "outline" },
    },
    featuredTechnologies: TECHNOLOGIES.slice(0, 4),
    developmentProcessPreview: {
      eyebrow: "06 | Implementation Strategy",
      title: "Project Implementation Philosophy",
      description:
        "A structured, milestone-led approach from Assess & Validate through Commission & Operate while engaging qualified specialist partners.",
      image: MEDIA.solar,
      cta: { label: "Explore 5 Stages", href: "/development-process", variant: "primary" },
    },
    leadershipPreview: {
      eyebrow: "07 | Leadership",
      title: "Leadership & Promoters",
      description:
        "Guided by Directors Chandrakant Ramchandra Sanglikar and Apoorva Chandrakant Sanglikar, combining cross-sector entrepreneurship, engineering knowledge and strategic management.",
      image: MEDIA.scada,
      cta: { label: "View Leadership", href: "/company#leadership", variant: "primary" },
    },
    sustainabilityPreview: {
      eyebrow: "08 | Responsibility & Outlook",
      title: "Sustainability & Responsible Resources",
      description: "Focused on Clean Energy, Responsible Resources, Local Participation and Health & Safety across wind and solar operations.",
      image: MEDIA.sustainability,
      cta: { label: "Read Sustainability", href: "/sustainability", variant: "primary" },
    },
    futureGrowthPreview: {
      eyebrow: "08 | Future Growth Strategy",
      title: "Building a Diversified Renewable Energy Portfolio",
      description: "Disciplined investments, strategic partnerships and continuous evaluation across solar, wind, hybrid projects, energy storage and digital asset management.",
      image: MEDIA.storage,
      cta: { label: "View Growth Roadmap", href: "/future-growth", variant: "outline" },
    },
    enquiryCta: {
      eyebrow: "Corporate Information",
      title: "Connect with Sarvesh Energy Private Ltd.",
      description:
        "Building sustainable energy infrastructure for generations to come. Reach our Pune corporate office at contact@sarveshenergy.in or projects@sarveshenergy.in.",
      backgroundImage: MEDIA.hero,
      primaryButton: { label: "Enquire Now", href: "/contact#enquiry-form", variant: "primary" },
      secondaryButton: { label: "Explore Careers", href: "/careers", variant: "outline" },
    },
  },

  company: {
    id: 1,
    documentId: "company",
    hero: {
      eyebrow: "01 | Company Overview",
      heading: "About Sarvesh Energy Private Ltd.",
      subheading: "Powering progress. Energising a sustainable future.",
      backgroundImage: MEDIA.hero,
    },
    aboutTitle: "Renewable Energy & Power Generation",
    aboutSummary:
      "Sarvesh Energy Private Ltd. is a renewable energy enterprise committed to developing, generating and delivering clean, reliable and sustainable power.",
    aboutBody:
      "With a strategic focus on wind and solar energy, the company aims to participate meaningfully in India’s transition towards a diversified and lower-carbon electricity ecosystem.\n\nDrawing upon the broader entrepreneurial experience of the CRS Group across business development, infrastructure, manufacturing, real estate, education and information technology, Sarvesh Energy seeks to build a professionally managed energy enterprise with the institutional capabilities required for long-term growth.\n\nThe company combines an existing licensed generation capability (80 MW existing generation licence) with a forward-looking expansion strategy (150–200 MW capacity expansion under process).",
    aboutImage: MEDIA.solar,
    overview: {
      eyebrow: "06 | Implementation Strategy",
      title: "Governance & Management",
      summary: "The company recognises that sustainable growth requires clear accountability, professional oversight and disciplined management.",
      body:
        "Its governance approach is intended to cover strategic direction, technical review, project execution, financial control, regulatory compliance and operational performance.\n\nSarvesh Energy intends to work with experienced technical consultants, qualified EPC contractors, equipment suppliers and specialised operations and maintenance partners.",
    },
    visionMission: {
      visionTitle: "Our Vision",
      visionStatement:
        "To emerge as a trusted and globally competitive renewable energy enterprise, contributing to a cleaner, energy-secure and sustainable future through responsible investments, technological excellence and strategic infrastructure development.",
      missionTitle: "Our Mission",
      missionStatement:
        "To develop and operate reliable, efficient and commercially sustainable renewable energy assets; accelerate the adoption of wind and solar technologies; build enduring stakeholder partnerships; and maintain high standards of governance, financial discipline and environmental responsibility.",
      supportingImage: MEDIA.wind,
    },
    coreValuesEyebrow: "02 | Principles and Capabilities",
    coreValuesTitle: "Our Values",
    coreValues: [
      { title: "Sustainability", description: "Integrating environmental responsibility into business decisions and operations.", iconName: "leaf" },
      { title: "Integrity", description: "Conducting business with transparency, accountability and ethical practices.", iconName: "shield" },
      { title: "Innovation", description: "Evaluating advanced technologies and efficient energy management solutions.", iconName: "sparkles" },
      { title: "Financial Discipline", description: "Prioritising prudent capital allocation, risk management and financial sustainability.", iconName: "trending" },
      { title: "Operational Excellence", description: "Promoting engineering quality, safety, reliability and asset performance.", iconName: "award" },
      { title: "Long-Term Value", description: "Building infrastructure and partnerships that support sustainable development.", iconName: "layers" },
    ],
    leadershipEyebrow: "07 | Leadership",
    leadershipTitle: "Leadership & Promoters",
    leadershipDescription:
      "Sarvesh Energy is guided by an entrepreneurial leadership team combining cross-sector business experience, engineering knowledge, international management exposure and a long-term vision for the renewable energy sector.",
    leaders: [
      {
        fullName: "Chandrakant Ramchandra Sanglikar",
        designation: "Director",
        department: "Board & Strategic Leadership",
        credentials: "Academic foundation in law",
        shortBio:
          "Seasoned entrepreneur with extensive experience in business leadership, enterprise development and strategic management across education, real estate, sugar manufacturing, garment manufacturing and information technology.",
        fullBio:
          "Chandrakant Ramchandra Sanglikar is a seasoned entrepreneur with extensive experience in business leadership, enterprise development and strategic management across diverse industry sectors. With an academic foundation in law, his entrepreneurial journey spans education, real estate, sugar manufacturing, garment manufacturing and information technology.\n\nAt Sarvesh Energy, he brings entrepreneurial foresight, commercial acumen and strategic leadership, emphasising disciplined investment, strategic expansion, financial prudence and responsible business practices.",
        displayOrder: 1,
      },
      {
        fullName: "Apoorva Chandrakant Sanglikar",
        designation: "Director",
        department: "Engineering, Systems & Strategy",
        credentials: "Engineering graduate, Cummins College of Engineering, Pune; MBA, United Kingdom",
        shortBio:
          "Entrepreneur combining analytical thinking, engineering training and UK MBA management experience to build institutional capabilities, operating systems and strategic partnerships.",
        fullBio:
          "Apoorva Chandrakant Sanglikar is an entrepreneur driven by a vision to build enterprises that contribute to economic progress, technological advancement and sustainable development. An engineering graduate from Cummins College of Engineering, Pune, with a Master of Business Administration from the United Kingdom.\n\nAt Sarvesh Energy, she is committed to building an organisation founded on innovation, financial discipline, professional management and responsible entrepreneurship.",
        displayOrder: 2,
      },
    ],
    highlightsTitle: "Corporate Highlights",
    highlights: [
      { title: "Business Sector", metric: "Power Generation", description: "Renewable energy and power generation.", iconName: "zap" },
      { title: "Core Verticals", metric: "Wind & Solar", description: "Wind energy and solar energy.", iconName: "sun" },
      { title: "Strategic Focus", metric: "Utility-Scale", description: "Utility-scale renewable generation and associated infrastructure.", iconName: "compass" },
      { title: "Head Office", metric: "Pune, India", description: "Pune, Maharashtra, India.", iconName: "globe" },
    ],
    cta: {
      title: "Connect With Our Corporate Team",
      description: "Reach out for partnerships, project discussions, or corporate information.",
      primaryButton: { label: "Contact Us", href: "/contact", variant: "primary" },
    },
  },

  "business-vertical": {
    id: 1,
    documentId: "business-vertical",
    hero: {
      eyebrow: "02 | Principles and Capabilities",
      heading: "Business Verticals & Generation Capacity",
      subheading: "Focused on wind and solar energy through appropriate technologies, efficient infrastructure and commercially sustainable operating models.",
      backgroundImage: MEDIA.wind,
    },
    overview: {
      eyebrow: "02 | Principles and Capabilities",
      title: "Disciplined Clean Energy Capabilities",
      summary: "Sarvesh Energy’s approach is guided by a commitment to responsible development, professional management and sustainable long-term performance.",
    },
    windEnergy: {
      slug: "wind-energy",
      eyebrow: "Wind Vertical",
      title: "Wind Energy",
      summary: "Wind power represents an established component of the company’s renewable energy business interests.",
      description:
        "Sarvesh Energy recognises the role of wind generation in diversifying the electricity mix and supporting reliable, lower-carbon power supply. Its areas of focus include participation in wind generation, modern turbine technologies, grid connectivity, operational performance monitoring and asset management.",
      capacityLabel: "Established Renewable Energy Vertical",
      image: MEDIA.wind,
      highlights: [
        { title: "Wind Generation & Turbines", metric: "Core Focus", description: "Participation in wind generation and modern turbine technologies.", iconName: "wind" },
        { title: "Grid & Asset Management", metric: "Operations", description: "Grid connectivity, operational performance monitoring and asset management.", iconName: "activity" },
      ],
      cta: { label: "Explore Wind Energy", href: "/business-verticals/wind-energy", variant: "primary" },
    },
    solarEnergy: {
      slug: "solar-energy",
      eyebrow: "Solar Vertical",
      title: "Solar Energy",
      summary: "Solar power is a key growth vertical in the company’s long-term strategy.",
      description:
        "Sarvesh Energy intends to leverage advances in photovoltaic modules, power conversion, digital monitoring and grid integration to develop utility-scale solar generation opportunities.\n\nA key strategic growth initiative is the proposed 150 MW utility-scale solar photovoltaic project at Hospeth, Jath Taluka, Sangli District, Maharashtra on approximately 400 acres of identified land.",
      capacityLabel: "150 MW Proposed Solar Development (Hospeth)",
      capacityStatus: "Proposed",
      image: MEDIA.solar,
      highlights: [
        { title: "Utility-Scale Plants", metric: "150 MW Proposed", description: "Ground-mounted solar plants with high-efficiency modules and advanced inverters.", iconName: "sun" },
        { title: "EMS & Power Offtake", metric: "Grid Integration", description: "Energy management systems, digital monitoring and long-term power sale arrangements.", iconName: "zap" },
      ],
      cta: { label: "Explore Solar Energy", href: "/business-verticals/solar-energy", variant: "primary" },
    },
    generationCapacity: {
      slug: "generation-capacity",
      eyebrow: "03 | Generation Capacity",
      title: "Existing Capability & Expansion",
      summary: "Sarvesh Energy’s growth strategy builds on its existing licensed generation capacity while pursuing further expansion in renewable power generation.",
      description:
        "Existing Generation Licence: The company has an existing licence for 80 MW of power generation.\n\nCapacity Expansion Under Process: Sarvesh Energy is pursuing an expansion of its generation capacity to approximately 150 MW to 200 MW, subject to applicable regulatory, technical and commercial requirements.",
      capacityLabel: "80 MW Existing Licence | 150–200 MW Under Process",
      capacityStatus: "In Progress",
      image: MEDIA.storage,
      cta: { label: "View Capacity Details", href: "/business-verticals/generation-capacity", variant: "primary" },
    },
    capacityMetrics: [
      { value: "80 MW", label: "Existing Generation Licence", caption: "Existing licence for 80 MW of power generation.", verificationNote: "Existing Generation Licence" },
      { value: "150–200 MW", label: "Capacity Expansion Under Process", caption: "Subject to regulatory, technical and commercial requirements.", verificationNote: "Under Process" },
      { value: "150 MW", label: "Proposed Solar PV Project", caption: "Hospeth, Jath Taluka, Sangli District, Maharashtra.", verificationNote: "Proposed" },
      { value: "~400 Acres", label: "Identified Project Land", caption: "Identified land for grid-connected solar PV development.", verificationNote: "Proposed Initiative" },
    ],
    highlightsTitle: "Strategic Execution Focus",
    highlights: [
      { title: "Disciplined Investments", description: "Prudent capital allocation and risk management.", iconName: "shield" },
      { title: "Strategic Partnerships", description: "Collaboration with consultants, EPC contractors and O&M partners.", iconName: "layers" },
      { title: "Technology Evaluation", description: "Continuous evaluation of energy yield, reliability and lifecycle value.", iconName: "compass" },
    ],
    cta: {
      title: "Discuss Offtake or Vertical Partnerships",
      description: "Connect with our team for solar, wind, or hybrid enquiries.",
      primaryButton: { label: "Enquire Now", href: "/contact#enquiry-form", variant: "primary" },
    },
  },

  "development-process": {
    id: 1,
    documentId: "development-process",
    hero: {
      eyebrow: "06 | Implementation Strategy",
      heading: "Project Implementation Philosophy",
      subheading:
        "Sarvesh Energy follows a structured, milestone-led approach to renewable energy development, coordinating technical, commercial, regulatory and operational workstreams while engaging qualified specialist partners wherever required.",
      backgroundImage: MEDIA.scada,
    },
    overview: {
      eyebrow: "06 | Governance & Management",
      title: "Milestone-Led Delivery & Collaborative Oversight",
      summary:
        "The company recognises that sustainable growth requires clear accountability, professional oversight and disciplined management covering strategic direction, technical review, project execution, financial control, regulatory compliance and operational performance.",
    },
    stagesEyebrow: "Implementation Stages",
    stagesTitle: "Five-Stage Development Lifecycle",
    stages: [
      {
        stageNumber: 1,
        slug: "assess-and-validate",
        title: "Assess & Validate",
        subtitle: "Stage 01",
        durationNote: "01 | Assess & Validate",
        image: MEDIA.wind,
        summary: "Land title and site assessment, resource studies, surveys, preliminary engineering, grid feasibility and technical due diligence.",
        details: "Comprehensive site evaluation covering land title review, resource studies, site surveys, preliminary engineering, grid feasibility and technical due diligence.",
        deliverables: "• Land title and site assessment\n• Resource studies and surveys\n• Preliminary engineering and grid feasibility\n• Technical due diligence",
      },
      {
        stageNumber: 2,
        slug: "plan-and-authorise",
        title: "Plan & Authorise",
        subtitle: "Stage 02",
        durationNote: "02 | Plan & Authorise",
        image: MEDIA.sustainability,
        summary: "Regulatory coordination, utility engagement, statutory permissions, environmental considerations and stakeholder alignment.",
        details: "Coordinating regulatory processes, utility engagement, statutory permissions, environmental considerations and stakeholder alignment.",
        deliverables: "• Regulatory coordination and utility engagement\n• Statutory permissions\n• Environmental considerations and stakeholder alignment",
      },
      {
        stageNumber: 3,
        slug: "structure-and-finance",
        title: "Structure & Finance",
        subtitle: "Stage 03",
        durationNote: "03 | Structure & Finance",
        image: MEDIA.scada,
        summary: "Capital planning, project cost evaluation, funding strategy, commercial arrangements and financial controls.",
        details: "Structuring capital planning, evaluating project costs, establishing funding strategy, commercial arrangements and financial controls.",
        deliverables: "• Capital planning and project cost evaluation\n• Funding strategy and commercial arrangements\n• Financial controls",
      },
      {
        stageNumber: 4,
        slug: "engineer-and-deliver",
        title: "Engineer & Deliver",
        subtitle: "Stage 04",
        durationNote: "04 | Engineer & Deliver",
        image: MEDIA.solar,
        summary: "Engineering design, EPC partner selection, procurement, construction supervision, quality assurance and safety management.",
        details: "Executing engineering design, qualified EPC partner selection, procurement, construction supervision, quality assurance and safety management.",
        deliverables: "• Engineering design and EPC partner selection\n• Procurement and construction supervision\n• Quality assurance and safety management",
      },
      {
        stageNumber: 5,
        slug: "commission-and-operate",
        title: "Commission & Operate",
        subtitle: "Stage 05",
        durationNote: "05 | Commission & Operate",
        image: MEDIA.storage,
        summary: "Testing, commissioning, grid synchronisation, performance monitoring, preventive maintenance and operational optimisation.",
        details: "Managing testing, commissioning, grid synchronisation, ongoing performance monitoring, preventive maintenance and operational optimisation.",
        deliverables: "• Testing, commissioning and grid synchronisation\n• Performance monitoring and preventive maintenance\n• Operational optimisation",
      },
    ],
    cta: {
      title: "Collaborate on Project Development",
      description: "Speak with our development team regarding land, grid, or EPC partnerships.",
      primaryButton: { label: "Enquire Now", href: "/contact#enquiry-form", variant: "primary" },
    },
  },

  sustainability: {
    id: 1,
    documentId: "sustainability",
    hero: {
      eyebrow: "08 | Responsibility & Outlook",
      heading: "Sustainability & Responsible Growth",
      subheading: "Environmental responsibility is integral to Sarvesh Energy’s business philosophy.",
      backgroundImage: MEDIA.sustainability,
    },
    overview: {
      eyebrow: "Environmental Philosophy",
      title: "Supporting a Lower-Carbon Electricity Ecosystem",
      summary:
        "Through its focus on wind and solar generation, the company aims to support a lower-carbon electricity ecosystem and responsible utilisation of renewable resources.",
      image: MEDIA.sustainability,
    },
    initiativesEyebrow: "08 | Sustainability Pillars",
    initiativesTitle: "Four Core Responsibility Commitments",
    environmentalInitiatives: [
      {
        title: "Clean Energy",
        category: "Decarbonisation",
        summary: "Support the transition towards renewable and lower-carbon electricity generation.",
        impactNote: "Committed Sustainability Pillar",
        verificationStatus: "Committed Standard",
        image: MEDIA.hero,
      },
      {
        title: "Responsible Resources",
        category: "Resource Stewardship",
        summary: "Promote responsible use of land, water and other resources.",
        impactNote: "Committed Sustainability Pillar",
        verificationStatus: "Committed Standard",
        image: MEDIA.sustainability,
      },
      {
        title: "Local Participation",
        category: "Community Engagement",
        summary: "Encourage local employment and participation wherever feasible.",
        impactNote: "Committed Sustainability Pillar",
        verificationStatus: "Committed Standard",
        image: MEDIA.solar,
      },
      {
        title: "Health & Safety",
        category: "HSE Governance",
        summary: "Maintain appropriate health, safety and environmental practices.",
        impactNote: "Committed Sustainability Pillar",
        verificationStatus: "Committed Standard",
        image: MEDIA.scada,
      },
    ],
    responsibleDevelopmentTitle: "Governance, Quality & Safety Oversight",
    responsibleDevelopmentSummary:
      "Sarvesh Energy embeds quality assurance, safety management, regulatory compliance and environmental considerations across project planning and operations.",
    responsibleDevelopmentBody:
      "Its governance approach covers strategic direction, technical review, project execution, financial control, regulatory compliance and operational performance.",
    responsibleDevelopmentImage: MEDIA.scada,
    highlightsTitle: "Responsibility Priorities",
    highlights: [
      { title: "Clean Energy", description: "Support renewable and lower-carbon electricity generation.", iconName: "sun" },
      { title: "Responsible Resources", description: "Promote responsible use of land, water and other resources.", iconName: "leaf" },
      { title: "Local Participation", description: "Encourage local employment and participation wherever feasible.", iconName: "globe" },
      { title: "Health & Safety", description: "Maintain appropriate health, safety and environmental practices.", iconName: "shield" },
    ],
    cta: {
      title: "Learn More About Our Sustainability Commitments",
      description: "Connect with Sarvesh Energy regarding environmental standards or community engagement.",
      primaryButton: { label: "Contact Us", href: "/contact#enquiry-form", variant: "primary" },
    },
  },

  "future-growth": {
    id: 1,
    documentId: "future-growth",
    hero: {
      eyebrow: "08 | Responsibility & Outlook",
      heading: "Future Growth Strategy",
      subheading: "Building a diversified renewable energy portfolio for a cleaner and more sustainable future.",
      backgroundImage: MEDIA.storage,
    },
    overview: {
      eyebrow: "Long-Term Strategy",
      title: "Disciplined Expansion in Renewable Power",
      summary:
        "Sarvesh Energy’s long-term strategy is to expand its participation in the renewable energy sector through disciplined investments, strategic partnerships and continuous technology evaluation.",
      body:
        "The company aims to build a diversified renewable energy portfolio that contributes to India’s growing electricity requirements while creating sustainable economic value for stakeholders.",
      image: MEDIA.hero,
    },
    plansEyebrow: "Strategic Growth & Expansion",
    plansTitle: "Areas of Interest & Proposed Opportunities",
    expansionPlans: [
      {
        title: "Solar Generation Opportunities",
        horizon: "Proposed Initiative",
        targetCapacity: "150 MW Proposed (Hospeth)",
        planStatus: "Proposed",
        summary:
          "Developing further utility-scale solar photovoltaic opportunities, anchored by the proposed 150 MW solar project at Hospeth, Jath Taluka, Sangli District, Maharashtra across approximately 400 acres of identified land.",
        region: "Maharashtra, India",
        image: MEDIA.solar,
      },
      {
        title: "Generation Capacity Expansion & Wind / Hybrid Projects",
        horizon: "Under Process",
        targetCapacity: "150–200 MW Under Process",
        planStatus: "Under Evaluation",
        summary:
          "Pursuing expansion of generation capacity to approximately 150 MW to 200 MW alongside wind energy participation and hybrid renewable projects, subject to applicable regulatory, technical and commercial requirements.",
        region: "India",
        image: MEDIA.wind,
      },
      {
        title: "Energy Storage Integration & Digital Asset Management",
        horizon: "Technology & Grid Outlook",
        targetCapacity: "Future Evaluation",
        planStatus: "Proposed",
        summary:
          "Evaluating battery energy storage integration for energy shifting and grid flexibility alongside advanced digital asset management and SCADA analytics.",
        region: "Portfolio-Wide Evaluation",
        image: MEDIA.storage,
      },
    ],
    opportunitiesTitle: "Partnerships & Continuous Evaluation",
    opportunitiesSummary:
      "Building sustainable energy infrastructure through strategic partnerships, technical diligence and prudent capital allocation.",
    opportunitiesBody:
      "All expansion initiatives — including the capacity enhancement to approximately 150 MW to 200 MW under process and the proposed 150 MW Hospeth solar development — remain subject to applicable regulatory, technical and commercial assessments.",
    opportunitiesImage: MEDIA.scada,
    highlightsTitle: "Strategic Growth Areas",
    highlights: [
      { title: "Solar & Wind", description: "Further solar generation opportunities and wind energy participation.", iconName: "sun" },
      { title: "Hybrid Projects", description: "Evaluating hybrid renewable generation opportunities.", iconName: "wind" },
      { title: "Energy Storage", description: "Potential future integration for energy shifting and grid flexibility.", iconName: "battery" },
      { title: "Digital Asset Management", description: "SCADA, performance monitoring and operational optimisation.", iconName: "activity" },
    ],
    cta: {
      title: "Explore Growth & Partnership Opportunities",
      description: "Connect with our business development team to discuss proposed pipeline collaborations.",
      primaryButton: { label: "Enquire Now", href: "/contact#enquiry-form", variant: "primary" },
    },
  },

  contact: {
    id: 1,
    documentId: "contact",
    hero: {
      eyebrow: "Corporate Information",
      heading: "Connect with Sarvesh Energy Private Ltd.",
      subheading: "Powering progress. Energising a sustainable future.",
      backgroundImage: MEDIA.scada,
    },
    infoTitle: "Sarvesh Energy Private Ltd. — Corporate Office",
    infoDescription:
      "Connect with our Pune corporate office for project development, wind and solar enquiries, or corporate communications. Website: www.sarveshenergy.in",
    contactDetails: [
      {
        title: "Corporate Office",
        value: "111/14, Sanmati Co-Op Housing Society, Agarkar Nagar, Pune – 411001, Maharashtra, India.",
        secondaryValue: "Website: www.sarveshenergy.in",
        channelType: "office",
      },
      {
        title: "Contact Number",
        value: "+91 9552533333",
        channelType: "phone",
        href: "tel:+919552533333",
      },
      {
        title: "General Email",
        value: "contact@sarveshenergy.in",
        channelType: "email",
        href: "mailto:contact@sarveshenergy.in",
      },
      {
        title: "Projects Email",
        value: "projects@sarveshenergy.in",
        channelType: "email",
        href: "mailto:projects@sarveshenergy.in",
      },
    ],
    formTitle: "Send Us an Enquiry",
    formDescription: "All enquiries are validated and directed to the Sarvesh Energy corporate team.",
    enquiryCategories: [
      "Project Enquiry",
      "Solar Energy Solutions",
      "Wind Energy Solutions",
      "Generation Capacity",
      "Technology & Engineering",
      "Partnership & Investment",
      "General Corporate Enquiry",
    ],
    successTitle: "Enquiry Received",
    successMessage: "Thank you for contacting Sarvesh Energy Private Ltd. Your enquiry has been recorded.",
  },
};

export const STATIC_COLLECTIONS: Record<string, Array<Record<string, unknown>>> = {
  projects: PROJECTS,
  technologies: TECHNOLOGIES,
  jobs: JOBS,
  "news-updates": NEWS,
};
