import { PORTFOLIO_DATA } from "@/data/portfolio";

export interface CliResponse {
  command: string;
  heading: string;
  lines: string[];
  tags?: string[];
}

export function evaluateCliQuery(rawInput: string): CliResponse {
  const input = rawInput.trim();
  const q = input.toLowerCase();

  if (!q || q === "help" || q === "--help" || q === "?") {
    return {
      command: input || "help",
      heading: "AVAILABLE DIAGNOSTIC QUERIES",
      lines: [
        "query --scope metro-rail      -> 70+ station TVS & ECS portfolio (BMRCL, MMRC, DMRC, GMRC)",
        "inspect --stack aveva,m580    -> AVEVA SCADA, Modicon M580/M340 PLC, OPC UA/DA/OFS & SQL/SSRS",
        "query --scope bel-ibms        -> Defence IBMS for BEL / Indian Air Force",
        "query --scope ongc            -> Oil & Gas offsite SCADA engineering deliverables",
        "list --certifications         -> 5 verified AVEVA professional certifications",
        "career --employer i2st        -> Senior Project Engineer tenure at I2ST Pvt. Ltd.",
        "whoami --contact              -> Bengaluru location, email, phone & availability",
        "clear                         -> Clear terminal output buffer",
      ],
      tags: ["TIP: Ask in plain English too (e.g. 'Tell me about DMRC or BEL IBMS')"],
    };
  }

  // Metro Rail / TVS / ECS / BMRCL / MMRC / DMRC / GMRC
  if (
    q.includes("metro") ||
    q.includes("tvs") ||
    q.includes("ecs") ||
    q.includes("bmrcl") ||
    q.includes("mmrc") ||
    q.includes("dmrc") ||
    q.includes("delhi") ||
    q.includes("gmrc") ||
    q.includes("station")
  ) {
    const metroProjects = PORTFOLIO_DATA.projects.filter(
      (p) => p.sector === "METRO RAIL"
    );
    return {
      command: input,
      heading: "METRO RAIL PORTFOLIO // 70+ STATIONS DELIVERED",
      lines: [
        `Scope: Centralised TVS (Tunnel Ventilation) & ECS (Environmental Control) SCADA systems.`,
        ...metroProjects.map(
          (p) =>
            `• ${p.client} (${p.scaleBadge} | ${p.period}) — ${p.platforms.slice(0, 2).join(" + ")}`
        ),
        `Core Deliverables: ArchestrA Derived Templates, Equipment Typical Lists, Equipment Instances, 2D/3D station mimics, Genies/Super Genies, OPC UA/DA/OFS comms, SQL/SSRS reports & PLC-SCADA loop testing.`,
      ],
      tags: ["BMRCL: 12 UG", "MMRC: 18 UG + 30 Elevated", "DMRC: 9 UG", "GMRC: 1 UG"],
    };
  }

  // Defence / IBMS / BEL / Indian Air Force
  if (
    q.includes("bel") ||
    q.includes("ibms") ||
    q.includes("defence") ||
    q.includes("defense") ||
    q.includes("air force") ||
    q.includes("iaf")
  ) {
    const bel = PORTFOLIO_DATA.projects.find((p) => p.id === "bel-iaf-ibms");
    return {
      command: input,
      heading: `PROJECT BRIEF // ${bel?.title.toUpperCase()}`,
      lines: [
        `Client: ${bel?.client}`,
        `Period: ${bel?.period}`,
        `Scope: ${bel?.summary}`,
        ...(bel?.engineeringHighlights.map((h) => `• ${h}`) ?? []),
      ],
      tags: bel?.deliverables,
    };
  }

  // Oil & Gas / ONGC
  if (q.includes("ongc") || q.includes("oil") || q.includes("gas") || q.includes("offsite")) {
    const ongc = PORTFOLIO_DATA.projects.find((p) => p.id === "ongc-offsite");
    return {
      command: input,
      heading: `PROJECT BRIEF // ${ongc?.title.toUpperCase()}`,
      lines: [
        `Period: ${ongc?.period}`,
        `Scope: ${ongc?.summary}`,
        ...(ongc?.engineeringHighlights.map((h) => `• ${h}`) ?? []),
      ],
      tags: ongc?.deliverables,
    };
  }

  // Certifications
  if (q.includes("cert") || q.includes("license") || q.includes("laas") || q.includes("historian")) {
    return {
      command: input,
      heading: "AVEVA PROFESSIONAL CERTIFICATIONS [5 VERIFIED]",
      lines: PORTFOLIO_DATA.certifications.map(
        (c, i) => `0${i + 1}. ${c.title} (${c.issuer}) — ${c.focus}`
      ),
      tags: ["AVEVA Certified", "Historian Rev B", "ArchestrA IDE Rev B", "Plant SCADA 2020 R2"],
    };
  }

  // I2ST / Experience / Career
  if (
    q.includes("i2st") ||
    q.includes("experience") ||
    q.includes("career") ||
    q.includes("role") ||
    q.includes("work") ||
    q.includes("job") ||
    q.includes("company")
  ) {
    const exp = PORTFOLIO_DATA.experience[0];
    return {
      command: input,
      heading: `EXPERIENCE // ${exp.role.toUpperCase()} (${exp.period})`,
      lines: [
        `Employer: ${exp.company}`,
        `Total Experience: ${PORTFOLIO_DATA.profile.experienceYears} across Metro Rail, IBMS, Defence & Oil & Gas.`,
        ...exp.highlights.map((h) => `• ${h}`),
      ],
      tags: ["I2ST Pvt. Ltd.", "March 2020 – Present", "Bengaluru, India"],
    };
  }

  // Tech Stack / AVEVA / Modicon / PLC / OPC / SQL / SSRS
  if (
    q.includes("stack") ||
    q.includes("aveva") ||
    q.includes("modicon") ||
    q.includes("m580") ||
    q.includes("m340") ||
    q.includes("plc") ||
    q.includes("skill") ||
    q.includes("citect") ||
    q.includes("opc") ||
    q.includes("ofs") ||
    q.includes("sql") ||
    q.includes("ssrs") ||
    q.includes("hmi") ||
    q.includes("wonderware") ||
    q.includes("intouch") ||
    q.includes("modbus")
  ) {
    return {
      command: input,
      heading: "TECHNICAL ARCHITECTURE & INDUSTRIAL STACK",
      lines: PORTFOLIO_DATA.skillGroups.map(
        (g) => `[${g.category.toUpperCase()}] ${g.items.join(" · ")}`
      ),
      tags: ["AVEVA System Platform", "Plant SCADA", "Modicon M580/M340", "OPC UA/DA/OFS", "SQL/SSRS"],
    };
  }

  // Education / Polytechnic / Languages
  if (
    q.includes("edu") ||
    q.includes("polytechnic") ||
    q.includes("diploma") ||
    q.includes("college") ||
    q.includes("degree") ||
    q.includes("lang")
  ) {
    return {
      command: input,
      heading: "EDUCATION & LANGUAGES",
      lines: [
        ...PORTFOLIO_DATA.education.map(
          (e) => `• ${e.credential} — ${e.institution}, ${e.location} (${e.period})`
        ),
        `• Languages: ${PORTFOLIO_DATA.profile.languages.join(" | ")}`,
      ],
      tags: ["CSE Diploma (2015–2018)", "English & Hindi"],
    };
  }

  // Contact / Location / Email / Phone
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("loc") ||
    q.includes("bengaluru") ||
    q.includes("bangalore") ||
    q.includes("whoami") ||
    q.includes("hire") ||
    q.includes("linkedin")
  ) {
    return {
      command: input,
      heading: "ENGINEER IDENTITY & DIRECT CONTACT",
      lines: [
        `Name: ${PORTFOLIO_DATA.profile.fullName}`,
        `Title: ${PORTFOLIO_DATA.profile.title}`,
        `Location: ${PORTFOLIO_DATA.contact.location}`,
        `Email: ${PORTFOLIO_DATA.contact.email}`,
        `Phone: ${PORTFOLIO_DATA.contact.phone}`,
        `Status: ${PORTFOLIO_DATA.contact.availability}`,
      ],
      tags: ["Bengaluru, India", "Open to Opportunities"],
    };
  }

  // Projects overview
  if (q.includes("project") || q.includes("case") || q.includes("deliver")) {
    return {
      command: input,
      heading: "COMMISSIONED & ACTIVE PROJECTS [07]",
      lines: PORTFOLIO_DATA.projects.map(
        (p) => `${p.code} | ${p.title} (${p.scaleBadge}) — ${p.period}`
      ),
      tags: ["BMRCL 12 UG", "ONGC Offsite", "MMRC 18 UG", "MMRC 30 Elevated", "DMRC 9 UG", "GMRC 1 UG", "BEL IAF IBMS"],
    };
  }

  // Fallback smart response
  return {
    command: input,
    heading: "AMISHA-SCADA-CLI // PROFILE SUMMARY",
    lines: [
      PORTFOLIO_DATA.profile.summary,
      `Try querying specific topics: "metro rail", "dmrc", "bel ibms", "ongc", "m580 stack", "certifications", "i2st", "education", or "contact".`,
    ],
    tags: ["Type 'help' for all commands"],
  };
}
