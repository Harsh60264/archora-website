import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router";

type MarketKey = "africa" | "india" | "gulf";

const markets: Record<MarketKey, {
  title: string;
  eyebrow: string;
  intro: string;
  priorities: string[];
  standards: string[];
  delivery: string[];
}> = {
  africa: {
    title: "Healthcare Architecture for Africa",
    eyebrow: "Africa · Regional Healthcare Projects",
    intro: "ARCHORA supports hospital promoters, developers, and institutions across Africa with feasibility, clinical planning, healthcare architecture, and cross-border project governance. Delivery is coordinated with locally licensed architects and contractors.",
    priorities: [
      "Phased expansion for 30–50 bed facilities that can grow to larger campuses",
      "Power, water, oxygen, heat, humidity, and backup-infrastructure resilience",
      "IPC zoning, clean and dirty flow separation, and appropriate pressure strategies",
      "Bankable feasibility studies for private investors, diaspora investors, and development finance",
      "Local Architect of Record and contractor collaboration for permits and construction",
    ],
    standards: ["JCI", "UK HTM/HBN", "WHO guidance", "COHSASA / SafeCare", "Applicable local MOH and national codes"],
    delivery: ["Site and feasibility discovery", "Clinical briefing and concept design", "BIM coordination and IFC/GFC packages", "Local AoR handoff", "Construction monitoring and commissioning support"],
  },
  india: {
    title: "Healthcare Infrastructure in India",
    eyebrow: "India · Full Turnkey Delivery",
    intro: "In India, ARCHORA can combine healthcare architecture and engineering with coordinated statutory approvals and turnkey execution through its delivery network.",
    priorities: [
      "Doctor-promoter and hospital investment planning",
      "NABH and NABL-aligned design",
      "NMC, AERB, PCPNDT, NBC, and relevant fire approvals",
      "Modular OT, ICU, CSSD, and medical gas coordination",
      "Civil, clinical interiors, equipment procurement, and commissioning",
    ],
    standards: ["NABH", "NABL", "NMC", "AERB", "NBC and applicable local Fire and Health approvals"],
    delivery: ["Feasibility and DPR", "Hospital master planning", "Architecture and MEPF design", "Licensing support", "Turnkey construction and commissioning"],
  },
  gulf: {
    title: "Healthcare Architecture for the Gulf",
    eyebrow: "Gulf · International Healthcare Advisory",
    intro: "ARCHORA provides healthcare planning and design coordination for Gulf hospitals and specialty centers, supported by relevant international standards and local licensed partners.",
    priorities: [
      "JCI and local authority alignment",
      "Complex specialty departments and tertiary-care planning",
      "Clinical flow, infection control, and operational resilience",
      "Medical equipment planning and BIM coordination",
      "Collaboration with a locally licensed Architect of Record",
    ],
    standards: ["JCI", "Applicable UAE, Saudi, or national authority requirements", "FGI", "UK HTM/HBN", "WHO guidance"],
    delivery: ["Clinical needs assessment", "Concept and detailed design", "International and local code coordination", "Local AoR handoff", "PMC and commissioning support"],
  },
};

export function Markets() {
  const { region } = useParams();
  const key: MarketKey =
    region === "india" || region === "gulf" ? region : "africa";
  const market = markets[key];
  const canonical = `https://www.archora.in/markets/${key}/`;
  const description = market.intro.slice(0, 155);

  return (
    <>
      <Helmet>
        <title>{market.title} | ARCHORA</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={`${market.title} | ARCHORA`} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
      </Helmet>

      <main style={{ background: "#f5f8fa", minHeight: "100vh", fontFamily: "Calibri, Arial, sans-serif" }}>
        <section style={{ background: "linear-gradient(135deg,#041c2e,#0a2e47)", color: "white", padding: "140px 24px 88px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <p style={{ color: "#4bccd4", fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase" }}>{market.eyebrow}</p>
            <h1 style={{ maxWidth: 900, fontSize: "clamp(2.5rem,7vw,5.2rem)", lineHeight: 1.05, margin: "18px 0 24px" }}>{market.title}</h1>
            <p style={{ maxWidth: 760, color: "rgba(255,255,255,0.78)", fontSize: 18, lineHeight: 1.8 }}>{market.intro}</p>
            <Link to="/contact" style={{ display: "inline-block", marginTop: 28, background: "#4bccd4", color: "#041c2e", padding: "14px 22px", textDecoration: "none", fontWeight: 700 }}>
              Discuss a Project
            </Link>
          </div>
        </section>

        <section style={{ maxWidth: 1180, margin: "0 auto", padding: "72px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          <article style={{ background: "white", border: "1px solid #dce7ed", padding: 28 }}>
            <h2 style={{ color: "#041c2e" }}>Regional Priorities</h2>
            <ul style={{ color: "#31515f", lineHeight: 1.9, paddingLeft: 20 }}>{market.priorities.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article style={{ background: "white", border: "1px solid #dce7ed", padding: 28 }}>
            <h2 style={{ color: "#041c2e" }}>Standards &amp; Compliance</h2>
            <ul style={{ color: "#31515f", lineHeight: 1.9, paddingLeft: 20 }}>{market.standards.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article style={{ background: "white", border: "1px solid #dce7ed", padding: 28 }}>
            <h2 style={{ color: "#041c2e" }}>International Delivery</h2>
            <ol style={{ color: "#31515f", lineHeight: 1.9, paddingLeft: 20 }}>{market.delivery.map((item) => <li key={item}>{item}</li>)}</ol>
          </article>
        </section>
      </main>
    </>
  );
}
