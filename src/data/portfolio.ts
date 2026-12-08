export interface Project {
  id: string;
  code: string;
  sector: "OIL & GAS" | "METRO RAIL" | "DEFENCE & IBMS";
  title: string;
  client: string;
  period: string;
  status: string;
  scaleBadge: string;
  stationCount: number | null;
  summary: string;
  platforms: string[];
  protocols: string[];
  deliverables: string[];
  engineeringHighlights: string[];
  architectureNotes: string;
  confidentialityNotice: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  shortName: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  period: string;
  location: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    firstName: "AMISHA",
    lastName: "GUPTA",
    fullName: "Amisha Gupta",
    title: "Senior Project Engineer — SCADA & Industrial Automation",
    statusBadge: "AVAILABLE FOR AUTOMATION & SCADA LEADERSHIP",
    heroHeadline: "Engineering mission-critical SCADA & PLC automation systems across 70+ Metro Rail stations and Oil & Gas infrastructure.",
    summary:
      "Senior Project Engineer with 6+ years of experience in SCADA/HMI development, PLC-SCADA integration and testing across Metro Rail, IBMS, Defence and Oil & Gas projects. Skilled in AVEVA System Platform, Plant SCADA, Schneider M580 PLC and Magelis/Harmony HMI. Experienced in delivering SCADA solutions for 70+ metro stations, with expertise in OPC DA/OFS, P&ID/SLD interpretation, equipment modelling and SQL/SSRS reporting.",
    experienceYears: "6+ Years",
    metroStationsDelivered: "70+ Stations",
    sectors: ["Metro Rail (TVS & ECS)", "Oil & Gas", "IBMS", "Defence"],
    languages: ["English (Professional Proficiency)", "Hindi (Professional Proficiency)"],
    portraitPath: "/images/amisha-hero.jpg",
  },
  contact: {
    email: "amishagupta2412@gmail.com",
    phone: "+91 8006990320",
    phoneHref: "tel:+918006990320",
    location: "Bengaluru, India",
    linkedin: "https://www.linkedin.com/in/amishagupta-automationengineer-scadaengineer/",
    availability: "OPEN FOR SENIOR SCADA & AUTOMATION ROLES",
  },
  marqueeStack: [
    "AVEVA System Platform",
    "Wonderware",
    "ArchestrA IDE",
    "AVEVA Plant SCADA",
    "Citect SCADA",
    "Schneider Modicon M580 / M340 PLC",
    "OPC UA / DA / OFS",
    "Modbus",
    "P&ID / SLD",
    "SQL Server & SSRS",
    "AVEVA Historian",
    "Magelis/Harmony HMI",
  ],
  coreCompetencies: [
    "SCADA Application Development and Configuration",
    "PLC-SCADA Integration and HMI Development",
    "Industrial Automation and Control Systems",
    "Metro Rail TVS and Environmental Control Systems",
    "Integrated Building Management Systems (IBMS)",
    "Equipment Modelling, Templates and Tag Engineering",
    "Engineering Drawing Interpretation (P&ID, SLD)",
    "SCADA Graphics, Templates and Popup Development",
    "PLC-SCADA Loop Testing and Technical Documentation",
    "Alarm, Trend and Operational Reporting",
  ],
  skillGroups: [
    {
      category: "SCADA Platforms",
      items: [
        "AVEVA System Platform (Wonderware)",
        "ArchestrA IDE",
        "AVEVA Plant SCADA (Citect SCADA)",
        "AVEVA InTouch",
      ],
    },
    {
      category: "PLC & HMI",
      items: [
        "Schneider Electric Modicon M580 PLC",
        "Schneider Electric Modicon M340 PLC",
        "Schneider Magelis HMI",
        "Harmony HMI",
      ],
    },
    {
      category: "Communication & Integration",
      items: ["OPC UA", "OPC DA", "Modbus", "OFS Configuration Tool"],
    },
    {
      category: "SCADA Engineering",
      items: [
        "Equipment Typical Lists",
        "Equipment Instances",
        "Derived Templates",
        "Genies",
        "Super Genies",
        "Equipment Popups",
        "2D/3D Graphics",
      ],
    },
    {
      category: "Database & Reporting",
      items: [
        "Microsoft SQL Server",
        "SQL Server Reporting Services (SSRS)",
        "Microsoft Report Builder",
        "Alarm and Trend Reports",
      ],
    },
    {
      category: "Engineering Documentation & AVEVA Tools",
      items: [
        "I/O Lists",
        "I/O Summary",
        "Functional Design Specification (FDS)",
        "Training Manuals",
        "AVEVA Historian",
      ],
    },
  ] as SkillGroup[],
  projects: [
    {
      id: "bmrcl-12-underground",
      code: "PRJ-01",
      sector: "METRO RAIL",
      title: "TVS & ECS — Underground Metro (BMRCL)",
      client: "Bangalore Metro Rail Corporation (BMRCL)",
      period: "Jan 2025 – Present",
      status: "ACTIVE DEPLOYMENT",
      scaleBadge: "12 Underground Stations",
      stationCount: 12,
      summary:
        "Centralized SCADA development, testing, and multi-station deployment for Tunnel Ventilation and Environmental Control Systems across 12 underground BMRCL stations with SQL/SSRS reporting and loop testing.",
      platforms: [
        "AVEVA System Platform",
        "ArchestrA IDE",
        "Schneider Modicon M580 PLC",
        "SQL Server & SSRS",
      ],
      protocols: ["OPC UA", "OPC DA / OFS", "P&ID / SLD Engineering"],
      deliverables: [
        "Equipment Typical Lists & Derived Templates",
        "Equipment Instances (12 Stations)",
        "Interactive 2D/3D SCADA Graphics & Faceplates",
        "SQL Server / SSRS Operational, Alarm & Energy Reports",
        "PLC-SCADA Loop Testing",
      ],
      engineeringHighlights: [
        "Developed and tested centralized SCADA applications using AVEVA System Platform (ArchestrA IDE) and Schneider Modicon M580 PLCs.",
        "Created Equipment Typical Lists, standardized Derived Templates, and Equipment Instances for multi-station deployment.",
        "Designed interactive 2D/3D SCADA graphics and equipment faceplates based on P&IDs, SLDs, station layouts, and system architecture.",
        "Integrated M580 PLCs through OPC UA, DA/OFS and developed operational, alarm, and energy reports using SQL Server and SSRS. Performed PLC-SCADA loop testing.",
      ],
      architectureNotes:
        "Object-oriented ArchestrA IDE template hierarchy integrated with Schneider Modicon M580 PLCs via OPC UA/DA/OFS across 12 underground station control rooms.",
      confidentialityNotice:
        "Live OCC telemetry views are air-gapped within Metro Rail operational networks; architectural specifications shown represent engineering scope.",
    },
    {
      id: "ongc-offsite",
      code: "PRJ-02",
      sector: "OIL & GAS",
      title: "SCADA Architecture & Screen Development — ONGC (Offsite)",
      client: "Oil and Natural Gas Corporation (ONGC) – Offsite",
      period: "Oct 2025 – Mar 2026",
      status: "OFFSITE INFRASTRUCTURE",
      scaleBadge: "Offsite Process Complex",
      stationCount: null,
      summary:
        "Engineered dynamic process mimics, control screens, reusable instrumentation/valve/pump faceplates, and customized SQL Server/SSRS production, trend, and alarm reports for ONGC offsite operations.",
      platforms: ["AVEVA SCADA Architecture", "Industrial Graphics", "SQL Server & SSRS"],
      protocols: ["P&ID / SLD Engineering", "Control System Architecture"],
      deliverables: [
        "Dynamic Process Mimics & Navigation Layouts",
        "Reusable Genies & Super Genies",
        "Equipment Popups (Valves, Pumps & Instruments)",
        "Operational Trend, Production & Alarm Reports",
      ],
      engineeringHighlights: [
        "Engineered dynamic process mimics, control screens, and navigation layouts by interpreting P&IDs, SLDs, and system architecture diagrams.",
        "Developed reusable Genies, Super Genies, and Equipment Popups for standardized instrumentation, valve, and pump faceplates.",
        "Built operational trend reports and customized production and alarm reports using SQL Server and SSRS.",
      ],
      architectureNotes:
        "Standardized multi-layer HMI navigation hierarchy mapped directly to offsite process P&IDs and electrical SLDs, backed by SQL Server/SSRS production and alarm reporting.",
      confidentialityNotice:
        "Live network endpoints and process schematics are restricted under Oil & Gas critical infrastructure security protocols.",
    },
    {
      id: "mmrc-18-underground",
      code: "PRJ-03",
      sector: "METRO RAIL",
      title: "TVS & ECS — Underground Metro (MMRC)",
      client: "Mumbai Metro Rail Corporation (MMRC)",
      period: "Mar 2022 – Jul 2024",
      status: "COMMISSIONED",
      scaleBadge: "18 Underground Stations",
      stationCount: 18,
      summary:
        "Centralized SCADA deployment for 18 underground stations featuring ArchestrA Derived Templates, 2D/3D station screens, OPC DA/OFS PLC integration, SQL/SSRS reporting, and loop testing.",
      platforms: [
        "AVEVA System Platform",
        "ArchestrA IDE",
        "Schneider Modicon M580 PLC",
        "SQL Server & SSRS",
      ],
      protocols: ["OPC DA", "OFS Configuration Tool", "Modbus"],
      deliverables: [
        "Equipment Typical Lists & Derived Templates",
        "Equipment Instances (18 Stations)",
        "Interactive 2D/3D SCADA Screens & Faceplates",
        "SQL Server / SSRS Operational, Alarm & Energy Reports",
        "PLC-SCADA Loop Testing",
      ],
      engineeringHighlights: [
        "Developed centralized SCADA applications using AVEVA System Platform (ArchestrA IDE) and Schneider Modicon M580 PLCs.",
        "Created Equipment Typical Lists, standardized Derived Templates, and Equipment Instances for structured equipment modelling.",
        "Designed interactive 2D/3D SCADA screens and equipment faceplates using station layouts, SLDs, P&IDs, and system architecture diagrams.",
        "Configured PLC communication through OPC DA/OFS, developed operational, alarm, and energy reports using SQL Server and SSRS, and performed PLC-SCADA loop testing.",
      ],
      architectureNotes:
        "Template-driven multi-station deployment model enabling consistent tag naming, alarm severity routing, and automated SQL/SSRS energy reporting across 18 underground stations.",
      confidentialityNotice:
        "Operational Control Centre (OCC) visuals and PLC IP schemas are proprietary to MMRC.",
    },
    {
      id: "mmrc-30-elevated",
      code: "PRJ-04",
      sector: "METRO RAIL",
      title: "ECS — Elevated Metro Stations (MMRC)",
      client: "Mumbai Metro Rail Corporation (MMRC)",
      period: "Mar 2022 – Aug 2023",
      status: "COMMISSIONED",
      scaleBadge: "30 Elevated Stations",
      stationCount: 30,
      summary:
        "Large-scale ECS SCADA deployment spanning 30 elevated stations built on AVEVA Plant SCADA (Citect) and Schneider Modicon M580 PLCs with HVAC/chiller process mimics and SSRS reports.",
      platforms: [
        "AVEVA Plant SCADA (Citect)",
        "Schneider Modicon M580 PLC",
        "SQL Server & SSRS",
      ],
      protocols: ["OPC DA", "OFS", "Alarm & Trend Logging"],
      deliverables: [
        "Equipment Typical Details Lists & Equipment Lists",
        "Reusable Genies & Dynamic Popup Screens",
        "HVAC / Chiller Process Mimics",
        "Alarm / Trend Logging & SSRS Reports",
      ],
      engineeringHighlights: [
        "Developed SCADA applications using AVEVA Plant SCADA (Citect) and Schneider Modicon M580 PLCs.",
        "Prepared Equipment Typical Details Lists and Equipment Lists for standardized device tagging and data mapping.",
        "Developed reusable Genies, dynamic Popup Screens, and HVAC/chiller process mimics based on station layouts, SLDs, and P&IDs.",
        "Configured OPC DA/OFS communication, alarm and trend logging, and operational reports using SQL Server and SSRS.",
      ],
      architectureNotes:
        "High-density Citect Genie & Popup library mapped to standardized Equipment Typical Details Lists, accelerating deployment across 30 elevated metro corridors.",
      confidentialityNotice:
        "Public transit SCADA runtime screens are restricted; project metrics reflect delivered station count and software architecture.",
    },
    {
      id: "dmrc-9-underground",
      code: "PRJ-05",
      sector: "METRO RAIL",
      title: "TVS & ECS — Underground Metro (DMRC)",
      client: "Delhi Metro Rail Corporation (DMRC)",
      period: "Feb 2021 – Nov 2026",
      status: "COMMISSIONED / ACTIVE",
      scaleBadge: "9 Underground Stations",
      stationCount: 9,
      summary:
        "Engineered centralized TVS & ECS SCADA applications for 9 underground Delhi Metro stations with ArchestrA station-wise equipment modelling, ventilation/chiller controls, SSRS reporting, and loop testing.",
      platforms: [
        "AVEVA System Platform",
        "ArchestrA IDE",
        "Schneider Modicon M580 PLC",
        "SQL Server & SSRS",
      ],
      protocols: ["OPC DA", "OFS", "SQL/SSRS Telemetry"],
      deliverables: [
        "Equipment Typical Lists & Derived Templates",
        "Station-Wise Equipment Instances (9 Stations)",
        "Ventilation, Fan, Damper & Chiller Control Screens",
        "SQL Server / SSRS Operational, Alarm & Energy Reports",
        "PLC-SCADA Loop Testing",
      ],
      engineeringHighlights: [
        "Engineered centralized SCADA applications using AVEVA System Platform (ArchestrA IDE) and Schneider Modicon M580 PLCs.",
        "Created Equipment Typical Lists, standardized Derived Templates, and Equipment Instances for station-wise deployment.",
        "Developed ventilation, fan, damper, and chiller control screens using station layouts, SLDs, P&IDs, and system architecture diagrams.",
        "Integrated M580 PLCs through OPC DA/OFS, developed operational, alarm, and energy reports using SQL Server and SSRS, and performed PLC-SCADA loop testing.",
      ],
      architectureNotes:
        "Station-wise ArchestrA object model integrating Schneider Modicon M580 PLCs via OPC DA/OFS for synchronized tunnel ventilation and chiller plant control across 9 underground stations.",
      confidentialityNotice:
        "Delhi Metro Rail OCC runtime displays and network addresses remain confidential under transit security policy.",
    },
    {
      id: "gmrc-1-underground",
      code: "PRJ-06",
      sector: "METRO RAIL",
      title: "TVS & ECS — Underground Metro (GMRC)",
      client: "Gujarat Metro Rail Corporation (GMRC)",
      period: "May 2021 – Aug 2021",
      status: "COMMISSIONED",
      scaleBadge: "1 Underground Station",
      stationCount: 1,
      summary:
        "Centralized TVS & ECS SCADA application for an underground metro station covering ArchestrA field device mapping, damper/fan/chiller screens, OPC DA/OFS integration, SQL/SSRS reports, and loop testing.",
      platforms: [
        "AVEVA System Platform",
        "ArchestrA IDE",
        "Schneider Modicon M580 PLC",
        "SQL Server & SSRS",
      ],
      protocols: ["OPC DA", "OFS", "SQL Operational & Alarm Reports"],
      deliverables: [
        "Equipment Typical Lists & Derived Templates",
        "Equipment Instances (Field Device Mapping)",
        "Ventilation, Damper, Fan & Chiller Screens",
        "SQL Server / SSRS Operational & Alarm Reports",
        "PLC-SCADA Loop Testing",
      ],
      engineeringHighlights: [
        "Developed centralized SCADA applications using AVEVA System Platform (ArchestrA IDE) and Schneider Modicon M580 PLCs.",
        "Created Equipment Typical Lists, standardized Derived Templates, and Equipment Instances for field device mapping.",
        "Designed ventilation, damper, fan, and chiller control screens based on station layouts, SLDs, P&IDs, and system architecture diagrams.",
        "Configured OPC DA/OFS communication, developed operational and alarm reports using SQL Server and SSRS, and performed PLC-SCADA loop testing.",
      ],
      architectureNotes:
        "Modular ventilation and chiller interlock graphics validated through end-to-end point-to-point PLC-SCADA loop testing.",
      confidentialityNotice:
        "Station control system screens remain confidential under GMRC operational guidelines.",
    },
    {
      id: "bel-iaf-ibms",
      code: "PRJ-07",
      sector: "DEFENCE & IBMS",
      title: "Integrated Building Management System (IBMS) — BEL / IAF",
      client: "Bharat Electronics Limited (BEL) – Indian Air Force",
      period: "Dec 2020 – Mar 2022",
      status: "COMMISSIONED",
      scaleBadge: "Defence / IBMS Facility",
      stationCount: null,
      summary:
        "Centralized IBMS SCADA deployment for Indian Air Force facility utilities via BEL, featuring electrical distribution mimics, HVAC/utility control screens, reusable Genies, and SQL/SSRS energy reporting.",
      platforms: [
        "AVEVA Plant SCADA (Citect)",
        "Schneider Modicon M580 PLC",
        "SQL Server & SSRS",
      ],
      protocols: ["OPC DA", "OFS", "Alarm & Trend Logging"],
      deliverables: [
        "Centralized IBMS SCADA Application",
        "Facility Layouts & Electrical Distribution Mimics",
        "HVAC / Utility Control Screens & Popup Faceplates",
        "SQL Server / SSRS Operational & Energy Reports",
      ],
      engineeringHighlights: [
        "Developed centralized IBMS applications using AVEVA Plant SCADA (Citect) and Schneider Modicon M580 PLCs for monitoring and controlling facility utilities.",
        "Designed facility layouts, electrical distribution mimics, and HVAC/utility control screens using building layouts, SLDs, P&IDs, and system architecture diagrams.",
        "Developed reusable Genies and dynamic Popup Faceplates for equipment monitoring, alarm acknowledgment, and control operations.",
        "Configured OPC DA/OFS communication, alarm and trend logging, and operational and energy reports using SQL Server and SSRS.",
      ],
      architectureNotes:
        "Unified AVEVA Plant SCADA (Citect) supervision layer integrating facility electrical distribution, HVAC, and utility subsystems over Modicon M580 PLCs and OPC DA/OFS.",
      confidentialityNotice:
        "Defence and Indian Air Force facility schematics, I/O maps, and operational layouts are strictly classified.",
    },
  ] as Project[],
  experience: [
    {
      id: "i2st",
      company: "Integrated Intelligent Solutions & Technologies (I2ST) Pvt. Ltd.",
      shortName: "I2ST Pvt. Ltd.",
      role: "Senior Project Engineer",
      period: "March 2020 – Present",
      location: "Bengaluru, India",
      highlights: [
        "Develop and configure SCADA applications using AVEVA System Platform and AVEVA Plant SCADA for metro rail, building automation and Oil & Gas projects.",
        "Configure Schneider Electric Modicon M580/340 PLC-based automation environments and PLC-SCADA communication using OPC UA, DA, OPC Server and OFS tools, Modbus.",
        "Develop SCADA graphics, process mimics, equipment faceplates, Genies, Super Genies and popup screens based on engineering drawings and system architecture.",
        "Create Equipment Typical Lists, Equipment Instances, Derived Templates, equipment lists and engineering documentation for standardised SCADA configuration.",
        "Develop customised operational, alarm and energy reports using Microsoft SQL Server and SSRS.",
        "Perform PLC-SCADA loop testing and support application verification as part of project deliverables.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      id: "sd-polytechnic",
      institution: "S.D. Polytechnic",
      credential: "Diploma in Computer Science and Engineering",
      period: "2015 – 2018",
      location: "Allahabad, India",
    },
    {
      id: "up-board",
      institution: "Uttar Pradesh Board",
      credential: "Class X (2013) | Class XII (2015)",
      period: "2013 – 2015",
      location: "Uttar Pradesh, India",
    },
  ] as EducationItem[],
  certifications: [
    {
      id: "cert-historian",
      title: "Backing up the Historian Databases Rev B",
      issuer: "AVEVA",
      focus: "Data Resilience & Historian Administration",
    },
    {
      id: "cert-industrial-graphics",
      title: "AVEVA Plant SCADA 2020 R2 – Industrial Graphics",
      issuer: "AVEVA",
      focus: "Situational Awareness & Graphic Libraries",
    },
    {
      id: "cert-connector",
      title: "AVEVA Plant SCADA Connector",
      issuer: "AVEVA",
      focus: "Enterprise & Historian Connectivity",
    },
    {
      id: "cert-archestra",
      title: "The ArchestrA IDE Rev B",
      issuer: "AVEVA",
      focus: "Object Modelling & Derived Templates",
    },
    {
      id: "cert-laas",
      title: "AVEVA Licensing as a Service (LaaS) – License Management",
      issuer: "AVEVA",
      focus: "Cloud & On-Premise License Architecture",
    },
  ] as CertificationItem[],
  cliPresets: [
    {
      id: "metro",
      label: "Metro Rail experience?",
      command: "query --scope metro-rail",
    },
    {
      id: "stack",
      label: "AVEVA & Modicon M580 stack?",
      command: "inspect --stack aveva,m580",
    },
    {
      id: "certs",
      label: "AVEVA certifications?",
      command: "list --certifications",
    },
    {
      id: "i2st",
      label: "Role at I2ST Pvt. Ltd.?",
      command: "career --employer i2st",
    },
    {
      id: "contact",
      label: "Location & contact info?",
      command: "whoami --contact",
    },
  ],
};
