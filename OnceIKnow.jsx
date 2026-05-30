import { useState } from "react";

const COLORS = {
  navy: "#0D1B2A",
  cream: "#F5F0E8",
  gold: "#C9A84C",
  rust: "#B85C38",
  sage: "#5A7A6A",
  muted: "#8A8070",
  cardBg: "#FDFAF4",
  border: "#E0D9CC",
};

const FIELDS = [
  {
    id: "tech",
    name: "Technology",
    icon: "💻",
    color: "#1E3A5F",
    accent: "#4A90D9",
    tagline: "Build the digital world",
    careers: [
      {
        id: "swe",
        title: "Software Engineer",
        level: "Mid–Senior",
        salary: "$110k–$180k",
        ratings: { aiSurvivability: 52, salary: 88, comfort: 75, workHours: 58, humanInteraction: 40 },
        description: "Design, build, and maintain software systems. You'll spend most of your time writing code, debugging, and collaborating with product teams. Remote-friendly, high demand.",
        tags: ["Remote possible", "High demand", "Leetcode required"],
        posts: [
          { user: "dev_vida", role: "SWE @ Stripe", time: "2d ago", text: "3 years in — the comp is real but so is the burnout. Learn to set boundaries early. The work itself is genuinely fun.", stars: 4, ratings: { aiSurvivability: 50, salary: 95, comfort: 65, workHours: 45 } },
          { user: "tomas_codes", role: "Junior SWE @ startup", time: "5d ago", text: "First real job out of bootcamp. Imposter syndrome is no joke but my teammates are patient. Stack overflow is still my best friend lol", stars: 3, ratings: { aiSurvivability: 55, salary: 70, comfort: 72, workHours: 55 } },
          { user: "priya_eng", role: "Staff Engineer @ Google", time: "1w ago", text: "At the staff level it's 80% meetings and communication, 20% code. Loved coding, miss it. The influence is rewarding in a different way.", stars: 4, ratings: { aiSurvivability: 48, salary: 99, comfort: 78, workHours: 62 } },
        ],
      },
      {
        id: "ux",
        title: "UX Designer",
        level: "Entry–Senior",
        salary: "$75k–$140k",
        ratings: { aiSurvivability: 61, salary: 72, comfort: 82, workHours: 72, humanInteraction: 78 },
        description: "Shape how people experience digital products. Involves user research, wireframing, prototyping, and close collaboration with engineering. Creative meets analytical.",
        tags: ["Portfolio required", "Cross-team collab", "Figma skills"],
        posts: [
          { user: "mai_designs", role: "UX Lead @ Shopify", time: "3d ago", text: "The creative + analytical mix is what I love. Every day is different. Downside: you'll fight for your designs and often lose to dev constraints.", stars: 4, ratings: { aiSurvivability: 60, salary: 78, comfort: 85, workHours: 70 } },
          { user: "alex_ux", role: "Product Designer @ fintech", time: "1w ago", text: "Feeling undervalued is common in this field. Do the research, back up your decisions with data, and you earn respect. Still love it.", stars: 3, ratings: { aiSurvivability: 58, salary: 68, comfort: 75, workHours: 68 } },
        ],
      },
      {
        id: "data",
        title: "Data Scientist",
        level: "Mid–Senior",
        salary: "$95k–$160k",
        ratings: { aiSurvivability: 44, salary: 84, comfort: 70, workHours: 65, humanInteraction: 50 },
        description: "Extract insights from large datasets using statistical methods and machine learning. Work closely with business stakeholders to translate data into decisions.",
        tags: ["Python/R required", "Stakeholder facing", "High variance"],
        posts: [
          { user: "selin_data", role: "Data Scientist @ Netflix", time: "4d ago", text: "60% of the job is cleaning data. Set expectations accordingly. When you do get to model — amazing. The storytelling part is actually my favorite.", stars: 4, ratings: { aiSurvivability: 40, salary: 88, comfort: 72, workHours: 60 } },
        ],
      },
    ],
  },
  {
    id: "health",
    name: "Healthcare",
    icon: "🏥",
    color: "#1A4A3A",
    accent: "#2EAD7A",
    tagline: "Care for people, transform lives",
    careers: [
      {
        id: "rn",
        title: "Registered Nurse",
        level: "Entry–Senior",
        salary: "$60k–$110k",
        ratings: { aiSurvivability: 88, salary: 62, comfort: 38, workHours: 42, humanInteraction: 98 },
        description: "Provide direct patient care in hospitals, clinics, or community settings. High emotional demand with deep human connection and strong job security.",
        tags: ["Licensing required", "High demand", "Shift work"],
        posts: [
          { user: "nurse_kezia", role: "ICU RN @ Cleveland Clinic", time: "1d ago", text: "This job will break you open and remake you. The hardest thing I've ever done and the most meaningful. Staffing ratios need to change industry-wide.", stars: 4, ratings: { aiSurvivability: 90, salary: 58, comfort: 30, workHours: 38 } },
          { user: "travel_rn_jo", role: "Travel Nurse", time: "6d ago", text: "Travel nursing tripled my income. Lonely sometimes, but the flexibility and pay are unbeatable if you're unattached and adventurous.", stars: 5, ratings: { aiSurvivability: 88, salary: 85, comfort: 45, workHours: 50 } },
        ],
      },
      {
        id: "pa",
        title: "Physician Assistant",
        level: "Mid-level",
        salary: "$100k–$150k",
        ratings: { aiSurvivability: 75, salary: 80, comfort: 68, workHours: 70, humanInteraction: 85 },
        description: "Diagnose and treat patients under physician supervision. More autonomy than RN, less training time than MD. Growing demand across specialties.",
        tags: ["Master's degree", "High autonomy", "Versatile"],
        posts: [
          { user: "pa_marcus", role: "PA @ Emergency Dept", time: "3d ago", text: "Best decision I made. MD-level work with PA hours in many settings. Emergency medicine is intense but I can't imagine doing anything else.", stars: 5, ratings: { aiSurvivability: 78, salary: 84, comfort: 65, workHours: 68 } },
        ],
      },
    ],
  },
  {
    id: "finance",
    name: "Finance",
    icon: "📊",
    color: "#2A1A0D",
    accent: "#C9A84C",
    tagline: "Move capital, shape economies",
    careers: [
      {
        id: "analyst",
        title: "Financial Analyst",
        level: "Entry–Mid",
        salary: "$65k–$120k",
        ratings: { aiSurvivability: 38, salary: 74, comfort: 62, workHours: 55, humanInteraction: 58 },
        description: "Evaluate financial data to guide business decisions. Work in corporate finance, investment banks, or consulting. Excel-heavy with strong upward mobility.",
        tags: ["Excel/modeling", "CFA valued", "Competitive"],
        posts: [
          { user: "fin_brianna", role: "FP&A Analyst @ Fortune 500", time: "2d ago", text: "Corporate finance is underrated. Decent hours, steady pay, visible work. Not the sexy IB life but I sleep 8 hours and have a life.", stars: 4, ratings: { aiSurvivability: 35, salary: 72, comfort: 75, workHours: 72 } },
          { user: "ib_rookie", role: "Analyst @ Goldman Sachs", time: "2w ago", text: "IB pays insane but 90-hour weeks are real. I'm learning faster than anywhere else. Would not recommend long-term unless you're wired for it.", stars: 3, ratings: { aiSurvivability: 40, salary: 95, comfort: 28, workHours: 15 } },
        ],
      },
    ],
  },
  {
    id: "education",
    name: "Education",
    icon: "📚",
    color: "#2A1A40",
    accent: "#8A5CF6",
    tagline: "Shape the next generation",
    careers: [
      {
        id: "teacher",
        title: "K–12 Teacher",
        level: "Entry–Senior",
        salary: "$40k–$75k",
        ratings: { aiSurvivability: 82, salary: 38, comfort: 52, workHours: 55, humanInteraction: 95 },
        description: "Educate children in public or private school settings. Deeply meaningful work with summers off, significant emotional labor, and systemic underpay.",
        tags: ["Teaching credential", "High purpose", "Underpaid"],
        posts: [
          { user: "ms_chen_teaches", role: "5th Grade Teacher, Chicago", time: "1d ago", text: "Year 7 and still love it. The pay is infuriating but the relationships are irreplaceable. I spend $800/yr of my own money on supplies. That needs to change.", stars: 4, ratings: { aiSurvivability: 85, salary: 30, comfort: 55, workHours: 52 } },
          { user: "teacher_burnout", role: "Former HS English Teacher", time: "3w ago", text: "Left after 5 years. Administrative demands, parent emails at 10pm, no autonomy. I was a great teacher but the system consumed me. Do it with eyes open.", stars: 2, ratings: { aiSurvivability: 78, salary: 32, comfort: 28, workHours: 40 } },
        ],
      },
    ],
  },
];

const RatingBar = ({ label, value, color }) => {
  const getColor = (v) => {
    if (v >= 70) return "#2EAD7A";
    if (v >= 45) return "#C9A84C";
    return "#B85C38";
  };
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 12, color: COLORS.muted, fontFamily: "'Crimson Text', Georgia, serif", letterSpacing: "0.04em" }}>{label}</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: getColor(value) }}>{value}</span>
      </div>
      <div style={{ height: 5, background: COLORS.border, borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${value}%`, background: color || getColor(value), borderRadius: 3, transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
};

const StarRow = ({ count }) => (
  <span style={{ color: COLORS.gold, fontSize: 13 }}>{"★".repeat(count)}{"☆".repeat(5 - count)}</span>
);

const PostCard = ({ post }) => (
  <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "16px 18px", marginBottom: 12 }}>
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
      <div style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.navy, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
        {post.user[0].toUpperCase()}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontWeight: 700, fontSize: 13, color: COLORS.navy }}>@{post.user}</span>
          <span style={{ fontSize: 11, color: COLORS.muted, background: COLORS.cream, padding: "2px 8px", borderRadius: 20, border: `1px solid ${COLORS.border}` }}>{post.role}</span>
          <span style={{ fontSize: 11, color: COLORS.muted, marginLeft: "auto" }}>{post.time}</span>
        </div>
        <StarRow count={post.stars} />
      </div>
    </div>
    <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: 1.6, color: "#333", fontFamily: "'Crimson Text', Georgia, serif", fontSize: 15 }}>"{post.text}"</p>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px" }}>
      {Object.entries(post.ratings).map(([k, v]) => (
        <RatingBar key={k} label={{ aiSurvivability: "AI Survivability", salary: "Salary", comfort: "Comfort", workHours: "Work Hours" }[k] || k} value={v} />
      ))}
    </div>
  </div>
);

const JobModal = ({ job, field, onClose }) => {
  const [tab, setTab] = useState("overview");
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(13,27,42,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ background: COLORS.cardBg, borderRadius: 20, maxWidth: 660, width: "100%", maxHeight: "88vh", overflow: "auto", boxShadow: "0 24px 60px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
        <div style={{ background: field.color, borderRadius: "20px 20px 0 0", padding: "28px 32px 24px", position: "relative" }}>
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
          <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
            {job.tags.map(t => (
              <span key={t} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)", border: "1px solid rgba(255,255,255,0.25)" }}>{t}</span>
            ))}
          </div>
          <h2 style={{ margin: "0 0 4px", color: "#fff", fontSize: 26, fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}>{job.title}</h2>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.75)", fontSize: 14 }}>{job.level} · {job.salary}</p>
        </div>

        <div style={{ display: "flex", borderBottom: `1px solid ${COLORS.border}`, padding: "0 32px" }}>
          {["overview", "ratings", "feed"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "14px 0", marginRight: 24, background: "none", border: "none", borderBottom: tab === t ? `2px solid ${field.accent}` : "2px solid transparent", color: tab === t ? COLORS.navy : COLORS.muted, fontWeight: tab === t ? 700 : 400, fontSize: 13, cursor: "pointer", textTransform: "capitalize", letterSpacing: "0.05em", transition: "all 0.2s" }}>
              {t === "feed" ? "Worker Stories" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div style={{ padding: "24px 32px" }}>
          {tab === "overview" && (
            <div>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "#444", fontFamily: "'Crimson Text', Georgia, serif", fontSize: 17, marginTop: 0 }}>{job.description}</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 20 }}>
                {[["💰 Salary Range", job.salary], ["📈 Career Level", job.level], ["🤖 AI Survivability", `${job.ratings.aiSurvivability}/100`], ["😊 Comfort Score", `${job.ratings.comfort}/100`]].map(([label, val]) => (
                  <div key={label} style={{ background: COLORS.cream, borderRadius: 10, padding: "14px 16px", border: `1px solid ${COLORS.border}` }}>
                    <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.navy }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "ratings" && (
            <div>
              <p style={{ fontSize: 13, color: COLORS.muted, marginTop: 0, marginBottom: 20 }}>Aggregated from community ratings. Scores out of 100.</p>
              {[
                { key: "aiSurvivability", label: "AI Survivability", desc: "How safe is this job from automation?" },
                { key: "salary", label: "Salary", desc: "Compensation vs. cost of living" },
                { key: "comfort", label: "Comfort", desc: "Physical & mental working conditions" },
                { key: "workHours", label: "Work-Life Balance", desc: "Hours, flexibility, and autonomy" },
                { key: "humanInteraction", label: "Human Interaction", desc: "Collaboration and social connection" },
              ].map(({ key, label, desc }) => (
                <div key={key} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                    <div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.navy }}>{label}</span>
                      <span style={{ fontSize: 12, color: COLORS.muted, marginLeft: 8 }}>{desc}</span>
                    </div>
                    <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.navy }}>{job.ratings[key]}</span>
                  </div>
                  <div style={{ height: 8, background: COLORS.border, borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${job.ratings[key]}%`, background: field.accent, borderRadius: 4, transition: "width 0.8s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === "feed" && (
            <div>
              <p style={{ fontSize: 13, color: COLORS.muted, marginTop: 0, marginBottom: 16 }}>{job.posts.length} workers sharing their real experience</p>
              {job.posts.map((post, i) => <PostCard key={i} post={post} />)}
              <div style={{ textAlign: "center", marginTop: 16 }}>
                <button style={{ background: "none", border: `1px solid ${field.accent}`, color: field.accent, padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Share Your Story</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const JobCard = ({ job, field, onClick }) => (
  <div onClick={onClick} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px", cursor: "pointer", transition: "all 0.2s", position: "relative", overflow: "hidden" }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.10)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: field.accent, borderRadius: "14px 14px 0 0" }} />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
      <div>
        <h3 style={{ margin: "0 0 3px", fontSize: 16, fontWeight: 700, color: COLORS.navy, fontFamily: "'Playfair Display', Georgia, serif" }}>{job.title}</h3>
        <span style={{ fontSize: 12, color: COLORS.muted }}>{job.level}</span>
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.sage }}>{job.salary}</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5px 12px" }}>
      {[["AI Safe", job.ratings.aiSurvivability], ["Salary", job.ratings.salary], ["Comfort", job.ratings.comfort], ["Hours", job.ratings.workHours]].map(([label, val]) => (
        <RatingBar key={label} label={label} value={val} />
      ))}
    </div>
    <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
      {job.tags.slice(0, 2).map(t => (
        <span key={t} style={{ fontSize: 10, padding: "2px 8px", background: COLORS.cream, border: `1px solid ${COLORS.border}`, borderRadius: 20, color: COLORS.muted }}>{t}</span>
      ))}
      <span style={{ marginLeft: "auto", fontSize: 11, color: field.accent, fontWeight: 600 }}>{job.posts.length} stories →</span>
    </div>
  </div>
);

export default function OnceIKnow() {
  const [activeField, setActiveField] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedJobField, setSelectedJobField] = useState(null);
  const [view, setView] = useState("home"); // home | explore | feed

  const allPosts = FIELDS.flatMap(f => f.careers.flatMap(c => c.posts.map(p => ({ ...p, jobTitle: c.title, field: f.name, fieldAccent: f.accent }))));

  return (
    <div style={{ minHeight: "100vh", background: COLORS.cream, fontFamily: "'Inter', 'Helvetica Neue', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{ background: COLORS.navy, padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, background: COLORS.gold, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 14 }}>◎</span>
          </div>
          <span style={{ color: "#fff", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>Once I Know</span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {[["home", "Explore Paths"], ["explore", "Jobs"], ["feed", "Worker Feed"]].map(([v, label]) => (
            <button key={v} onClick={() => { setView(v); setActiveField(null); }} style={{ background: view === v ? "rgba(255,255,255,0.12)" : "none", border: "none", color: view === v ? "#fff" : "rgba(255,255,255,0.55)", padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: view === v ? 600 : 400, transition: "all 0.2s" }}>
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* HOME */}
      {view === "home" && (
        <div>
          <div style={{ background: COLORS.navy, padding: "72px 40px 64px", textAlign: "center" }}>
            <div style={{ display: "inline-block", background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.4)", borderRadius: 20, padding: "5px 16px", marginBottom: 20 }}>
              <span style={{ fontSize: 12, color: COLORS.gold, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Real careers. Real people. Real talk.</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 52, fontWeight: 800, color: "#fff", margin: "0 0 16px", lineHeight: 1.15 }}>
              Find the career<br />you'll actually love.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 17, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.7, fontFamily: "'Crimson Text', Georgia, serif" }}>
              Browse career paths by salary, AI-proofing, work-life balance — and hear from workers who live it every day.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setView("explore")} style={{ background: COLORS.gold, border: "none", color: COLORS.navy, padding: "13px 28px", borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: "pointer", letterSpacing: "0.02em" }}>Explore Careers →</button>
              <button onClick={() => setView("feed")} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", padding: "13px 28px", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Read Worker Stories</button>
            </div>
          </div>

          {/* FIELD CARDS */}
          <div style={{ padding: "56px 40px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: COLORS.navy, marginBottom: 8, marginTop: 0 }}>Browse by Field</h2>
            <p style={{ color: COLORS.muted, marginBottom: 32, fontSize: 15, marginTop: 0 }}>Choose a domain to explore careers within it.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
              {FIELDS.map(f => (
                <div key={f.id} onClick={() => { setView("explore"); setActiveField(f.id); }}
                  style={{ background: f.color, borderRadius: 16, padding: "28px 24px", cursor: "pointer", transition: "transform 0.2s", position: "relative", overflow: "hidden" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#fff", fontSize: 20, margin: "0 0 6px", fontWeight: 700 }}>{f.name}</h3>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, margin: "0 0 14px" }}>{f.tagline}</p>
                  <span style={{ fontSize: 12, color: f.accent, background: "rgba(255,255,255,0.1)", padding: "4px 10px", borderRadius: 20 }}>{f.careers.length} careers</span>
                </div>
              ))}
            </div>
          </div>

          {/* RECENT STORIES */}
          <div style={{ padding: "0 40px 60px", background: "#fff" }}>
            <div style={{ paddingTop: 48, marginBottom: 32 }}>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: COLORS.navy, marginBottom: 6, marginTop: 0 }}>Latest Worker Stories</h2>
              <p style={{ color: COLORS.muted, fontSize: 15, margin: 0 }}>Unfiltered perspectives from people doing the work.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {allPosts.slice(0, 3).map((post, i) => (
                <div key={i} style={{ background: COLORS.cardBg, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: "50%", background: post.fieldAccent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>{post.user[0].toUpperCase()}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.navy }}>@{post.user}</div>
                      <div style={{ fontSize: 11, color: COLORS.muted }}>{post.jobTitle} · {post.field}</div>
                    </div>
                    <StarRow count={post.stars} />
                  </div>
                  <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 15, lineHeight: 1.6, color: "#444", margin: 0 }}>"{post.text.substring(0, 140)}..."</p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 24 }}>
              <button onClick={() => setView("feed")} style={{ background: "none", border: `1px solid ${COLORS.border}`, color: COLORS.navy, padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>See all stories →</button>
            </div>
          </div>
        </div>
      )}

      {/* EXPLORE */}
      {view === "explore" && (
        <div style={{ padding: "40px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 32, flexWrap: "wrap" }}>
            <button onClick={() => setActiveField(null)} style={{ padding: "8px 18px", borderRadius: 20, border: `1px solid ${!activeField ? COLORS.navy : COLORS.border}`, background: !activeField ? COLORS.navy : "#fff", color: !activeField ? "#fff" : COLORS.navy, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>All Fields</button>
            {FIELDS.map(f => (
              <button key={f.id} onClick={() => setActiveField(f.id)} style={{ padding: "8px 18px", borderRadius: 20, border: `1px solid ${activeField === f.id ? f.accent : COLORS.border}`, background: activeField === f.id ? f.color : "#fff", color: activeField === f.id ? "#fff" : COLORS.navy, cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                {f.icon} {f.name}
              </button>
            ))}
          </div>

          {(activeField ? FIELDS.filter(f => f.id === activeField) : FIELDS).map(field => (
            <div key={field.id} style={{ marginBottom: 48 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ background: field.color, borderRadius: 10, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{field.icon}</div>
                <div>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.navy, margin: 0 }}>{field.name}</h2>
                  <p style={{ fontSize: 13, color: COLORS.muted, margin: 0 }}>{field.tagline}</p>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
                {field.careers.map(job => (
                  <JobCard key={job.id} job={job} field={field} onClick={() => { setSelectedJob(job); setSelectedJobField(field); }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FEED */}
      {view === "feed" && (
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 20px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: COLORS.navy, marginTop: 0, marginBottom: 6 }}>Worker Stories</h2>
          <p style={{ color: COLORS.muted, fontSize: 15, marginBottom: 32 }}>Real ratings and experiences from people in these careers.</p>
          {allPosts.map((post, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 12, color: COLORS.muted }}>{post.field} ·</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.navy }}>{post.jobTitle}</span>
              </div>
              <PostCard post={post} />
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {selectedJob && selectedJobField && (
        <JobModal job={selectedJob} field={selectedJobField} onClose={() => { setSelectedJob(null); setSelectedJobField(null); }} />
      )}
    </div>
  );
}
