import { useState } from "react";

const C = {
  navy: "#0D1B2A", cream: "#F5F0E8", gold: "#C9A84C", rust: "#B85C38",
  sage: "#5A7A6A", muted: "#8A8070", cardBg: "#FDFAF4", border: "#E0D9CC", white: "#fff",
};

const RATING_META = [
  { key: "aiSurvivability", label: "AI Survivability", icon: "🤖", desc: "How safe from automation?" },
  { key: "salary", label: "Salary", icon: "💰", desc: "Compensation vs. cost of living" },
  { key: "comfort", label: "Comfort", icon: "🪑", desc: "Physical & mental conditions" },
  { key: "workLifeBalance", label: "Work-Life Balance", icon: "⚖️", desc: "Hours, flexibility, autonomy" },
  { key: "humanInteraction", label: "Human Interaction", icon: "🤝", desc: "Collaboration & social connection" },
  { key: "growthPotential", label: "Growth & Promotion", icon: "📈", desc: "Upward mobility & advancement" },
  { key: "jobSecurity", label: "Job Security", icon: "🔒", desc: "Stability & demand durability" },
  { key: "stress", label: "Stress Level", icon: "🌡️", desc: "Mental load & pressure" },
  { key: "competitiveness", label: "Competitiveness", icon: "🏆", desc: "How hard to break in & advance?" },
  { key: "happiness", label: "Overall Happiness", icon: "😊", desc: "Would workers recommend it?" },
];

const CAREER_LEVEL_MAP = {
  "Entry–Senior": { label: "Open to Beginners", sub: "No experience required to start; room to grow to senior levels", color: "#2EAD7A" },
  "Mid–Senior": { label: "Some Experience Needed", sub: "Typically requires 2–4 years of relevant work or internship history", color: "#4A90D9" },
  "Mid-level Provider": { label: "Graduate Degree Required", sub: "Requires completing a professional master's program plus clinical hours", color: "#8A5CF6" },
  "Entry–Mid": { label: "Entry-Friendly", sub: "Great for new grads; most roles don't require prior full-time experience", color: "#2EAD7A" },
};

const INITIAL_COMMENTS = {
  dev_vida: [
    { id: 1, user: "curious_sam", text: "How hard was the transition from liberal arts? I'm in the same boat right now.", time: "1d ago", certified: null, isAuthor: false, likes: 4 },
    { id: 2, user: "dev_vida", text: "Honestly the hardest part was convincing recruiters to look at my resume at all. Once you get the interview, your actual coding skills speak for themselves. The CS post-bacc was key for credibility.", time: "20h ago", certified: "Software Engineer", isAuthor: true, likes: 12 },
    { id: 3, user: "stripe_swe_verified", text: "Can confirm the post-bacc route works. I hired two people from that background. Portfolio projects matter more than pedigree at our level.", time: "8h ago", certified: "Software Engineer", isAuthor: false, likes: 8 },
  ],
  nurse_kezia: [
    { id: 1, user: "pre_nursing_student", text: "Is the ICU really as intense as people say? I'm deciding between ICU and med-surg for my first job.", time: "2d ago", certified: null, isAuthor: false, likes: 6 },
    { id: 2, user: "nurse_kezia", text: "ICU is a different world — slower patient load (2 patients vs 5–6) but each one is critically ill. You learn faster in ICU but the emotional weight is heavier. Med-surg builds your organization skills first. Both are valid.", time: "1d ago", certified: "Registered Nurse", isAuthor: true, likes: 22 },
  ],
  fin_brianna: [
    { id: 1, user: "finance_hopeful", text: "Did you ever consider IB? How did you decide on corporate FP&A instead?", time: "3d ago", certified: null, isAuthor: false, likes: 3 },
    { id: 2, user: "fin_brianna", text: "I did recruiting for IB sophomore year and it felt like a competition to see who could sacrifice the most. I realized I wanted to actually understand how a business runs, not just execute models at 2am. FP&A gives you that visibility.", time: "2d ago", certified: "Financial Analyst", isAuthor: true, likes: 18 },
  ],
  ms_chen_teaches: [
    { id: 1, user: "aspiring_teacher_22", text: "Is TFA worth it if you already have a teaching credential? I'm in Illinois too.", time: "5d ago", certified: null, isAuthor: false, likes: 2 },
    { id: 2, user: "ms_chen_teaches", text: "If you already have a credential, skip TFA and apply directly to CPS. TFA's value is mainly the alternative route to licensure and the placement network. With a credential you don't need that — and you'll be on the district pay scale from day one.", time: "4d ago", certified: "K–12 Teacher", isAuthor: true, likes: 14 },
  ],
};

const FIELDS = [
  {
    id: "tech", name: "Technology", icon: "💻", color: "#1E3A5F", accent: "#4A90D9",
    tagline: "Build the digital world",
    careers: [
      {
        id: "swe", title: "Software Engineer", level: "Mid–Senior", salary: "$110k–$180k",
        ratings: { aiSurvivability: 52, salary: 88, comfort: 75, workLifeBalance: 58, humanInteraction: 40, growthPotential: 85, jobSecurity: 72, stress: 65, competitiveness: 78, happiness: 72 },
        description: "Design, build, and maintain software systems across web, mobile, cloud, and embedded platforms. You'll spend your days writing code, reviewing peers' work, debugging gnarly issues, and collaborating with product managers and designers. The field rewards continuous learning — technologies shift every few years — and offers one of the strongest compensation packages in any industry. Remote-friendly and high demand, but the interview process (leetcode-style algorithmic challenges) can feel like a separate skill entirely.",
        tags: ["Remote possible", "High demand", "Leetcode required"],
        paths: [
          { name: "Traditional CS Route", duration: "4–6 years to first job", cost: "$40k–$200k", steps: [{ label: "High School", detail: "Focus on math, physics, AP Computer Science if available", type: "education" }, { label: "BS Computer Science", detail: "4-year degree. Data structures, algorithms, systems programming", type: "education" }, { label: "Internships (x2–3)", detail: "Target FAANG or mid-size companies. Build your resume during summers", type: "experience" }, { label: "New Grad SWE Role", detail: "Entry-level at tech company. ~$110–140k total comp", type: "job" }, { label: "Senior Engineer", detail: "3–5 years in. Lead features, mentor juniors. $150–200k+", type: "job" }], notes: "Highest ceiling, best brand recognition. Master's optional but opens doors at top firms." },
          { name: "Bootcamp Route", duration: "6 months to 1.5 years", cost: "$10k–$20k", steps: [{ label: "High School / Any Degree", detail: "No specific background required", type: "education" }, { label: "Coding Bootcamp", detail: "12–24 weeks intensive. JavaScript, React, Node, SQL", type: "education" }, { label: "Portfolio Projects", detail: "Build 3–5 full-stack projects. Contribute to open source", type: "experience" }, { label: "Junior SWE", detail: "Startup or agency. Lower pay ($70–90k) but real experience", type: "job" }, { label: "Mid-level Engineer", detail: "2–3 years in. Switch to larger company for comp bump", type: "job" }], notes: "Faster and cheaper but harder job search. Self-study discipline is critical." },
        ],
        posts: [
          { user: "dev_vida", role: "SWE @ Stripe", time: "2d ago", stars: 4, pathTaken: "Liberal arts college → self-taught Python → CS post-bacc program → Stripe via referral", story: { dayInLife: "My mornings start with a standup, then I'm heads-down coding until lunch. Afternoons are usually a mix of code reviews, design doc discussions, and the occasional 1:1 with my manager. I work on payments infrastructure so the stakes are real — a bug I ship can affect millions of transactions.", pros: "The compensation is genuinely life-changing coming from a non-CS background. I pay off debt, invest, and still have money left. The technical problems are interesting, and I work with some of the smartest people I've ever met. Remote flexibility is huge for my lifestyle.", cons: "Burnout is real and subtle. You don't notice it until you suddenly dread opening your laptop. The on-call rotation can shatter your weekends. Early on, I struggled with imposter syndrome hard — I felt like everyone else just knew things I didn't.", advice: "Learn to set boundaries before you need them. Take your PTO. The company will not collapse if you take a week off. Also: your first job is mostly about learning to work, not about the work itself. Be humble and ask questions." }, ratings: { aiSurvivability: 50, salary: 95, comfort: 65, workLifeBalance: 45, humanInteraction: 55, growthPotential: 88, jobSecurity: 70, stress: 70, competitiveness: 80, happiness: 72 } },
          { user: "priya_eng", role: "Staff Engineer @ Google", time: "1w ago", stars: 4, pathTaken: "IIT undergrad → MS at Stanford → Google New Grad → promoted from L3 to L6 over 9 years", story: { dayInLife: "At the staff level, my calendar is brutal with meetings. I spend maybe 20% of my time writing code — the rest is writing design documents, giving feedback on other engineers' proposals, and working on strategy with PMs and directors.", pros: "The influence at this level is real. When I push for a technical direction, it actually happens. The comp is exceptional. Google's infrastructure is hard to replicate anywhere else.", cons: "I genuinely miss coding. The higher you go, the less you build. Politics become a real thing. The pressure to constantly demonstrate impact can feel like a performance review that never ends.", advice: "The staff+ path is not for everyone and that's okay. Senior engineer is a great terminal level with great pay and less organizational burden. Develop your communication skills as seriously as your technical ones." }, ratings: { aiSurvivability: 48, salary: 99, comfort: 72, workLifeBalance: 55, humanInteraction: 75, growthPotential: 90, jobSecurity: 85, stress: 72, competitiveness: 90, happiness: 75 } },
        ],
      },
      {
        id: "ux", title: "UX Designer", level: "Entry–Senior", salary: "$75k–$140k",
        ratings: { aiSurvivability: 61, salary: 72, comfort: 82, workLifeBalance: 72, humanInteraction: 80, growthPotential: 68, jobSecurity: 60, stress: 48, competitiveness: 72, happiness: 78 },
        description: "Shape how people experience digital products. UX designers bridge user needs and business goals through research, wireframing, prototyping, and usability testing. The field is uniquely creative-analytical — a good day might involve interviewing users in the morning and building prototypes in the afternoon.",
        tags: ["Portfolio required", "Cross-team collab", "Figma skills"],
        paths: [
          { name: "Design Degree Route", duration: "4 years + 1–2 years job search", cost: "$50k–$150k", steps: [{ label: "High School", detail: "Art, psychology, or computer classes all help", type: "education" }, { label: "BA/BFA Interaction Design", detail: "Or HCI, Graphic Design, or similar. Portfolio is everything", type: "education" }, { label: "Internships", detail: "Target product companies. Build case studies", type: "experience" }, { label: "Junior UX Designer", detail: "Agency or in-house. $65–85k. Focus on craft and process", type: "job" }, { label: "Mid / Senior UX", detail: "3–5 years. Lead projects, manage stakeholders", type: "job" }], notes: "Strong portfolio matters far more than school prestige." },
        ],
        posts: [
          { user: "mai_designs", role: "UX Lead @ Shopify", time: "3d ago", stars: 4, pathTaken: "Psychology degree → self-taught Figma → Google UX cert → design agency → Shopify", story: { dayInLife: "My week is anchored by user research sessions and design critiques. I spend mornings reviewing user interview recordings. Afternoons are usually Figma — building wireframes, prototyping interactions, reviewing junior designers' work.", pros: "I genuinely enjoy every day. The mix of creative and analytical work keeps me engaged. Building something you can see users interact with is deeply satisfying. Shopify is design-forward, so I feel respected as a function.", cons: "You will fight for your designs constantly. Engineers push back on complexity. PMs deprioritize UX work. You need data to defend every decision or you'll get steamrolled.", advice: "Build case studies that show your thinking, not just the final screens. Any hiring manager can see a pretty mockup — they want to know how you got there. Learn basic HTML/CSS; designers who speak engineering's language are rare and valuable." }, ratings: { aiSurvivability: 62, salary: 78, comfort: 85, workLifeBalance: 72, humanInteraction: 85, growthPotential: 65, jobSecurity: 58, stress: 45, competitiveness: 75, happiness: 82 } },
        ],
      },
    ],
  },
  {
    id: "health", name: "Healthcare", icon: "🏥", color: "#1A4A3A", accent: "#2EAD7A",
    tagline: "Care for people, transform lives",
    careers: [
      {
        id: "rn", title: "Registered Nurse", level: "Entry–Senior", salary: "$60k–$110k",
        ratings: { aiSurvivability: 88, salary: 62, comfort: 38, workLifeBalance: 42, humanInteraction: 98, growthPotential: 62, jobSecurity: 95, stress: 88, competitiveness: 38, happiness: 68 },
        description: "Provide direct patient care across hospital units, clinics, schools, and community settings. RNs assess patient conditions, administer medications, coordinate care plans, and serve as the primary communicator between patients and physicians. High emotional demand paired with deep human connection and one of the strongest job security profiles of any profession.",
        tags: ["Licensing required", "High demand", "Shift work"],
        paths: [
          { name: "BSN Route (4-year)", duration: "4 years", cost: "$40k–$120k", steps: [{ label: "High School", detail: "Biology, chemistry, AP courses. Volunteer at hospital", type: "education" }, { label: "BSN Program", detail: "4-year Bachelor of Science in Nursing. Clinicals begin year 2", type: "education" }, { label: "NCLEX-RN Exam", detail: "National licensing exam. Required in all states", type: "milestone" }, { label: "New Grad RN", detail: "Med-surg or ICU residency. $55–65k starting. Nights likely", type: "job" }, { label: "Specialty RN / Charge Nurse", detail: "2–5 years. ICU, ER, L&D. Higher pay, more acuity", type: "job" }], notes: "BSN increasingly preferred or required. Consider ADN → BSN bridge if cost is a barrier." },
        ],
        posts: [
          { user: "nurse_kezia", role: "ICU RN @ Cleveland Clinic", time: "1d ago", stars: 4, pathTaken: "BSN at Ohio State → applied to Cleveland Clinic ICU residency program → 6 years in cardiac ICU", story: { dayInLife: "I work 12-hour night shifts, three days a week. My shift starts with receiving handoff from the day nurse — I take 2 patients in ICU, sometimes 3 if we're short-staffed. Those 12 hours involve constant assessment, titrating drips, communicating with intensivists, and talking to terrified families. I rarely sit. I often skip lunch.", pros: "The depth of human connection in this job is unlike anything else. I've held hands of people in their final moments. I've cheered with families when patients woke up after weeks on a vent. The three-day workweek gives me four days off. The job security is absolute.", cons: "The physical toll is real. My feet and back hurt. The emotional weight accumulates. Staffing ratios are a crisis — we are perpetually understaffed and it affects care quality and nurse safety.", advice: "Go into it with your eyes open about the emotional labor. Find a support system early — a therapist, fellow nurses, something. Don't let the culture of 'toughness' prevent you from taking care of yourself." }, ratings: { aiSurvivability: 90, salary: 58, comfort: 30, workLifeBalance: 38, humanInteraction: 99, growthPotential: 58, jobSecurity: 96, stress: 90, competitiveness: 35, happiness: 65 } },
          { user: "travel_rn_jo", role: "Travel Nurse", time: "6d ago", stars: 5, pathTaken: "ADN at community college → 2 years staff RN → switched to travel nursing via AMN Healthcare", story: { dayInLife: "I take 13-week contracts at hospitals across the country. Right now I'm in Phoenix doing ER nights. Every contract is a new environment, new team, new city. The adaptability required is real — you can't expect hand-holding.", pros: "I tripled my income compared to staff nursing. Tax-free stipends, housing, and high hourly rates add up fast. I've lived in seven states. I've paid off all my student loans. The freedom to choose where I work is unlike any job.", cons: "It can be lonely. You're always the new person. Building real relationships is hard when you're gone every 13 weeks. Some contracts land you in understaffed, disorganized hospitals.", advice: "Do at least 1–2 years as a staff nurse first. You need to know how to function independently before traveling. Research agencies carefully — the rates and benefits vary enormously." }, ratings: { aiSurvivability: 88, salary: 90, comfort: 48, workLifeBalance: 62, humanInteraction: 90, growthPotential: 55, jobSecurity: 78, stress: 80, competitiveness: 30, happiness: 85 } },
        ],
      },
    ],
  },
  {
    id: "finance", name: "Finance", icon: "📊", color: "#2A1A0D", accent: "#C9A84C",
    tagline: "Move capital, shape economies",
    careers: [
      {
        id: "analyst", title: "Financial Analyst", level: "Entry–Mid", salary: "$65k–$120k",
        ratings: { aiSurvivability: 38, salary: 74, comfort: 62, workLifeBalance: 55, humanInteraction: 60, growthPotential: 78, jobSecurity: 65, stress: 68, competitiveness: 80, happiness: 62 },
        description: "Evaluate financial data to support business decisions. Financial analysts build models, analyze trends, create reports, and present recommendations to leadership. Roles span corporate FP&A, investment banking, equity research, and consulting.",
        tags: ["Excel/modeling", "CFA valued", "Competitive"],
        paths: [
          { name: "Corporate Finance Route", duration: "4 years", cost: "$40k–$120k", steps: [{ label: "BS Finance / Accounting", detail: "State school or regional university is fine for corporate roles", type: "education" }, { label: "Internships in FP&A", detail: "Corporate treasury, accounting, or financial planning roles", type: "experience" }, { label: "Financial Analyst", detail: "FP&A, corporate development. $65–85k. Reasonable hours.", type: "job" }, { label: "Senior Analyst / Finance Manager", detail: "3–5 years. Director track in corporate settings", type: "job" }], notes: "Underrated path. Good work-life balance, steady growth." },
        ],
        posts: [
          { user: "fin_brianna", role: "FP&A Analyst @ Fortune 500", time: "2d ago", stars: 4, pathTaken: "State school finance degree → 2 FP&A internships → full-time analyst offer at current company", story: { dayInLife: "My mornings are usually in Excel — updating models, running variance analyses, figuring out why our actuals diverged from forecast. Afternoons are more collaborative: working with business partners, presenting findings to VPs.", pros: "I sleep 8 hours. I have weekends. My salary grows steadily and the work is genuinely interesting — I understand how the company makes money better than most people in the building.", cons: "The ceiling in corporate finance is real. Getting to Director level requires playing organizational politics, not just being technically strong.", advice: "Don't romanticize investment banking unless you truly want to live in the office for two years. Get comfortable with Excel and SQL. Learn to present findings clearly." }, ratings: { aiSurvivability: 35, salary: 72, comfort: 78, workLifeBalance: 75, humanInteraction: 65, growthPotential: 72, jobSecurity: 68, stress: 52, competitiveness: 72, happiness: 72 } },
          { user: "ib_rookie", role: "1st Year Analyst @ Goldman Sachs", time: "2w ago", stars: 3, pathTaken: "UPenn Wharton → IB summer internship → return offer → Goldman full-time", story: { dayInLife: "My day starts at 9am and ends whenever it ends — could be midnight, could be 3am. I build pitch books, update financial models, run comps and precedent transactions. I live in Excel and PowerPoint.", pros: "The learning curve is vertical. I've learned more about how companies are valued in 8 months than I could have in years elsewhere. The brand name opens every door in finance.", cons: "There is no work-life balance. None. I'm not exaggerating. I've cried at my desk. The culture in some groups is genuinely toxic.", advice: "Go in with a clear exit plan. Two years, then MBA, PE, or hedge fund. Honestly ask yourself if the prestige is worth what you're trading." }, ratings: { aiSurvivability: 40, salary: 96, comfort: 22, workLifeBalance: 10, humanInteraction: 55, growthPotential: 90, jobSecurity: 65, stress: 95, competitiveness: 96, happiness: 45 } },
        ],
      },
    ],
  },
  {
    id: "education", name: "Education", icon: "📚", color: "#2A1A40", accent: "#8A5CF6",
    tagline: "Shape the next generation",
    careers: [
      {
        id: "teacher", title: "K–12 Teacher", level: "Entry–Senior", salary: "$40k–$75k",
        ratings: { aiSurvivability: 82, salary: 38, comfort: 52, workLifeBalance: 55, humanInteraction: 96, growthPotential: 42, jobSecurity: 85, stress: 72, competitiveness: 30, happiness: 65 },
        description: "Educate children in public or private school settings across every subject and grade level. Teachers design curriculum, assess student progress, communicate with families, and serve as a consistent adult anchor for children. Deeply meaningful work with strong job security, summers off, and significant undercompensation relative to workload.",
        tags: ["Teaching credential", "High purpose", "Summers off"],
        paths: [
          { name: "Traditional Education Degree", duration: "4 years", cost: "$30k–$100k", steps: [{ label: "BS Education", detail: "Choose subject area. Student teaching in final year is critical", type: "education" }, { label: "State Teaching License", detail: "Pass state-specific exams (Praxis, etc.)", type: "milestone" }, { label: "First Teaching Job", detail: "Often in high-need schools. $38–48k starting in many states", type: "job" }, { label: "Tenure", detail: "3–5 years. Job security increases significantly", type: "milestone" }], notes: "Salary varies wildly by state — $42k in Mississippi vs $90k+ in New York/California." },
        ],
        posts: [
          { user: "ms_chen_teaches", role: "5th Grade Teacher, Chicago", time: "1d ago", stars: 4, pathTaken: "BS Elementary Education at U of Illinois → Teach For America Chicago placement → stayed in CPS for 7 years", story: { dayInLife: "My alarm goes off at 5:30am. I'm at school by 7:00 to prep. I teach 28 fifth graders from 8:15 to 3:15 with a 30-minute prep period. After school I have parent emails, grading, and lesson planning until 5 or 6pm. I bring work home most nights.", pros: "The relationships are irreplaceable. I have former students who come back to visit, who text me when they get into college. I've watched kids who couldn't read in August become confident readers by May.", cons: "The pay is genuinely disrespectful for the work I do. I spend $800+ of my own money on supplies every year. Administrative burden has exploded — documentation, compliance paperwork pulls time from actual teaching.", advice: "Find a school with a supportive principal — that one variable matters more than anything else. Advocate loudly for teacher pay. This work deserves real compensation." }, ratings: { aiSurvivability: 85, salary: 30, comfort: 55, workLifeBalance: 52, humanInteraction: 98, growthPotential: 38, jobSecurity: 88, stress: 75, competitiveness: 25, happiness: 68 } },
        ],
      },
    ],
  },
];

const ratingColor = v => v >= 70 ? "#2EAD7A" : v >= 45 ? "#C9A84C" : "#B85C38";

const RatingBar = ({ label, value, accent }) => (
  <div style={{ marginBottom: 8 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
      <span style={{ fontSize: 12, color: C.muted }}>{label}</span>
      <span style={{ fontSize: 12, fontWeight: 700, color: ratingColor(value) }}>{value}</span>
    </div>
    <div style={{ height: 5, background: C.border, borderRadius: 3, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${value}%`, background: accent || ratingColor(value), borderRadius: 3, transition: "width 0.6s ease" }} />
    </div>
  </div>
);

const StarRow = ({ count }) => (
  <span style={{ color: C.gold, fontSize: 13, letterSpacing: 1 }}>{"★".repeat(count)}{"☆".repeat(5 - count)}</span>
);

const PathStep = ({ step, index, total }) => {
  const typeColors = { education: "#4A90D9", experience: "#C9A84C", job: "#2EAD7A", milestone: "#8A5CF6" };
  const color = typeColors[step.type] || C.muted;
  return (
    <div style={{ display: "flex", gap: 14 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>{index + 1}</div>
        {index < total - 1 && <div style={{ width: 2, flex: 1, background: C.border, minHeight: 20, marginTop: 4 }} />}
      </div>
      <div style={{ paddingBottom: index < total - 1 ? 20 : 0, flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
          <span style={{ fontWeight: 700, fontSize: 14, color: C.navy }}>{step.label}</span>
          <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: color + "22", color, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>{step.type}</span>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: C.muted, lineHeight: 1.5 }}>{step.detail}</p>
      </div>
    </div>
  );
};

// ─── STORY MODAL ──────────────────────────────────────────────────────────────
const StoryModal = ({ post, accent, jobTitle, onClose }) => {
  const [tab, setTab] = useState("story");
  const [comments, setComments] = useState(INITIAL_COMMENTS[post.user] || []);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 40) + 10);
  const [newComment, setNewComment] = useState("");
  const [commentLikes, setCommentLikes] = useState({});

  const sections = [
    { key: "dayInLife", label: "A Day in the Life", icon: "🌅" },
    { key: "pros", label: "What I Love", icon: "✅" },
    { key: "cons", label: "The Hard Parts", icon: "⚠️" },
    { key: "advice", label: "My Advice", icon: "💡" },
  ];

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(n => liked ? n - 1 : n + 1);
  };

  const handleComment = () => {
    if (!newComment.trim()) return;
    setComments(prev => [...prev, { id: Date.now(), user: "you", text: newComment, time: "just now", certified: null, isAuthor: false, likes: 0 }]);
    setNewComment("");
  };

  const toggleCommentLike = (id) => {
    setCommentLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(13,27,42,0.75)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ background: C.cardBg, borderRadius: 20, maxWidth: 660, width: "100%", maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 80px rgba(0,0,0,0.4)" }} onClick={e => e.stopPropagation()}>

        {/* HEADER */}
        <div style={{ background: accent, borderRadius: "20px 20px 0 0", padding: "22px 28px 18px", position: "relative" }}>
          <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", width: 30, height: 30, borderRadius: "50%", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 46, height: 46, borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, fontWeight: 700, flexShrink: 0 }}>{post.user[0].toUpperCase()}</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>@{post.user}</div>
              <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13 }}>{post.role} · {post.time}</div>
            </div>
            <div style={{ marginLeft: "auto" }}><StarRow count={post.stars} /></div>
          </div>
        </div>

        {/* TABS */}
        <div style={{ display: "flex", borderBottom: `1px solid ${C.border}`, padding: "0 28px", background: C.cardBg, position: "sticky", top: 0, zIndex: 5 }}>
          {["story", "path", "ratings", "comments"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "12px 0", marginRight: 20, background: "none", border: "none", borderBottom: tab === t ? `2px solid ${accent}` : "2px solid transparent", color: tab === t ? C.navy : C.muted, fontWeight: tab === t ? 700 : 400, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.2s" }}>
              {t === "comments" ? `Comments (${comments.length})` : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div style={{ padding: "22px 28px" }}>

          {/* STORY TAB */}
          {tab === "story" && (
            <div>
              {sections.map(({ key, label, icon }) => post.story?.[key] && (
                <div key={key} style={{ marginBottom: 22 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{icon} {label}</div>
                  <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 16, lineHeight: 1.75, color: "#444", margin: 0 }}>{post.story[key]}</p>
                </div>
              ))}
              {/* Like / Comment bar */}
              <div style={{ display: "flex", gap: 12, paddingTop: 16, borderTop: `1px solid ${C.border}`, marginTop: 8 }}>
                <button onClick={handleLike} style={{ display: "flex", alignItems: "center", gap: 6, background: liked ? accent + "18" : "none", border: `1px solid ${liked ? accent : C.border}`, color: liked ? accent : C.muted, padding: "7px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s" }}>
                  {liked ? "♥" : "♡"} {likeCount}
                </button>
                <button onClick={() => setTab("comments")} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: `1px solid ${C.border}`, color: C.muted, padding: "7px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13 }}>
                  💬 {comments.length} comments
                </button>
              </div>
            </div>
          )}

          {/* PATH TAB */}
          {tab === "path" && (
            <div>
              <div style={{ background: C.cream, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 18px", marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>🗺 Their Actual Path</div>
                <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 16, color: C.navy, margin: 0, lineHeight: 1.6 }}>{post.pathTaken}</p>
              </div>
              <div style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>To see all possible routes to become a <strong style={{ color: C.navy }}>{jobTitle}</strong>, open the career card and check the Career Paths tab.</div>
            </div>
          )}

          {/* RATINGS TAB */}
          {tab === "ratings" && (
            <div>
              <p style={{ fontSize: 13, color: C.muted, marginTop: 0, marginBottom: 20 }}>@{post.user}'s personal ratings for this career, out of 100.</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 24px" }}>
                {RATING_META.map(({ key, label, icon }) => post.ratings?.[key] !== undefined && (
                  <div key={key} style={{ marginBottom: 6 }}>
                    <RatingBar label={`${icon} ${label}`} value={post.ratings[key]} accent={accent} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMMENTS TAB */}
          {tab === "comments" && (
            <div>
              <div style={{ marginBottom: 20 }}>
                <textarea value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Ask a question or share your thoughts..." style={{ width: "100%", minHeight: 80, padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", outline: "none" }} />
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                  <button onClick={handleComment} style={{ background: accent, border: "none", color: "#fff", padding: "8px 20px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>Post Comment</button>
                </div>
              </div>
              <div>
                {comments.map(comment => (
                  <div key={comment.id} style={{ background: comment.isAuthor ? accent + "12" : C.white, border: `1px solid ${comment.isAuthor ? accent + "40" : C.border}`, borderRadius: 12, padding: "14px 16px", marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: comment.isAuthor ? accent : C.navy, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700 }}>{comment.user[0].toUpperCase()}</div>
                      <span style={{ fontWeight: comment.isAuthor ? 800 : 600, fontSize: 13, color: C.navy }}>{comment.isAuthor ? `@${comment.user} (author)` : `@${comment.user}`}</span>
                      {comment.isAuthor && <span style={{ fontSize: 11, padding: "2px 8px", background: accent, color: "#fff", borderRadius: 10, fontWeight: 700 }}>✍ Author</span>}
                      {comment.certified && !comment.isAuthor && (
                        <span style={{ fontSize: 11, padding: "2px 8px", background: "#1A4A3A", color: "#2EAD7A", borderRadius: 10, fontWeight: 700, border: "1px solid #2EAD7A44" }}>✓ Certified {comment.certified}</span>
                      )}
                      <span style={{ fontSize: 11, color: C.muted, marginLeft: "auto" }}>{comment.time}</span>
                    </div>
                    <p style={{ margin: "0 0 8px", fontSize: 14, lineHeight: 1.6, color: "#333", fontWeight: comment.isAuthor ? 600 : 400 }}>{comment.text}</p>
                    <button onClick={() => toggleCommentLike(comment.id)} style={{ background: "none", border: "none", color: commentLikes[comment.id] ? accent : C.muted, cursor: "pointer", fontSize: 12, padding: 0, fontWeight: 600 }}>
                      {commentLikes[comment.id] ? "♥" : "♡"} {comment.likes + (commentLikes[comment.id] ? 1 : 0)}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── JOB MODAL ────────────────────────────────────────────────────────────────
const JobModal = ({ job, field, onClose, favorites, toggleFavorite }) => {
  const [tab, setTab] = useState("overview");
  const [openStory, setOpenStory] = useState(null);
  const tabs = ["overview", "ratings", "paths", "stories"];
  const tabLabels = { overview: "Overview", ratings: "Ratings", paths: "Career Paths", stories: "Worker Stories" };
  const lvl = CAREER_LEVEL_MAP[job.level] || { label: job.level, sub: "", color: C.muted };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(13,27,42,0.75)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ background: C.cardBg, borderRadius: 20, maxWidth: 700, width: "100%", maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 80px rgba(0,0,0,0.4)" }} onClick={e => e.stopPropagation()}>

        <div style={{ background: field.color, borderRadius: "20px 20px 0 0", padding: "26px 32px 20px", position: "relative" }}>
          <div style={{ position: "absolute", top: 14, right: 14, display: "flex", gap: 8 }}>
            <button onClick={e => { e.stopPropagation(); toggleFavorite(job.id); }} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: favorites.includes(job.id) ? C.gold : "rgba(255,255,255,0.6)", width: 34, height: 34, borderRadius: "50%", cursor: "pointer", fontSize: 17 }}>
              {favorites.includes(job.id) ? "★" : "☆"}
            </button>
            <button onClick={onClose} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", width: 34, height: 34, borderRadius: "50%", cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
            {job.tags.map(t => <span key={t} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)", border: "1px solid rgba(255,255,255,0.25)" }}>{t}</span>)}
          </div>
          <h2 style={{ margin: "0 0 8px", color: "#fff", fontSize: 26, fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}>{job.title}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{job.salary}</span>
            <span style={{ width: 4, height: 4, background: "rgba(255,255,255,0.4)", borderRadius: "50%" }} />
            <span style={{ fontSize: 13, padding: "3px 12px", background: lvl.color + "33", border: `1px solid ${lvl.color}88`, color: "#fff", borderRadius: 20, fontWeight: 600 }}>{lvl.label}</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", fontStyle: "italic" }}>{lvl.sub}</span>
          </div>
        </div>

        <div style={{ display: "flex", borderBottom: `1px solid ${C.border}`, padding: "0 32px", background: C.cardBg, position: "sticky", top: 0, zIndex: 9 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "13px 0", marginRight: 22, background: "none", border: "none", borderBottom: tab === t ? `2px solid ${field.accent}` : "2px solid transparent", color: tab === t ? C.navy : C.muted, fontWeight: tab === t ? 700 : 400, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap" }}>
              {tabLabels[t]}
            </button>
          ))}
        </div>

        <div style={{ padding: "24px 32px" }}>
          {tab === "overview" && (
            <div>
              <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 17, lineHeight: 1.75, color: "#444", marginTop: 0 }}>{job.description}</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[["💰 Salary Range", job.salary], ["📊 Career Level", lvl.label], ["🤖 AI Survivability", `${job.ratings.aiSurvivability}/100`], ["😊 Happiness", `${job.ratings.happiness}/100`], ["🔒 Job Security", `${job.ratings.jobSecurity}/100`], ["📈 Growth Potential", `${job.ratings.growthPotential}/100`]].map(([label, val]) => (
                  <div key={label} style={{ background: C.cream, borderRadius: 10, padding: "14px 16px", border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: C.navy }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "ratings" && (
            <div>
              <p style={{ fontSize: 13, color: C.muted, marginTop: 0, marginBottom: 20 }}>Community-aggregated scores out of 100.</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 32px" }}>
                {RATING_META.map(({ key, label, icon, desc }) => (
                  <div key={key} style={{ marginBottom: 6 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 5 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>{icon} {label}</span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: ratingColor(job.ratings[key]) }}>{job.ratings[key]}</span>
                    </div>
                    <div style={{ height: 7, background: C.border, borderRadius: 4, overflow: "hidden", marginBottom: 2 }}>
                      <div style={{ height: "100%", width: `${job.ratings[key]}%`, background: field.accent, borderRadius: 4, transition: "width 0.8s ease" }} />
                    </div>
                    <div style={{ fontSize: 11, color: C.muted }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "paths" && (
            <div>
              <p style={{ fontSize: 13, color: C.muted, marginTop: 0, marginBottom: 24 }}>Multiple routes lead to this career.</p>
              {job.paths.map((path, pi) => (
                <div key={pi} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px", marginBottom: 20 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, color: C.navy, margin: "0 0 10px" }}>{path.name}</h3>
                  <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 12, padding: "4px 12px", background: C.cream, border: `1px solid ${C.border}`, borderRadius: 20, color: C.muted }}>⏱ {path.duration}</span>
                    <span style={{ fontSize: 12, padding: "4px 12px", background: C.cream, border: `1px solid ${C.border}`, borderRadius: 20, color: C.muted }}>💸 {path.cost}</span>
                  </div>
                  {path.steps.map((step, si) => <PathStep key={si} step={step} index={si} total={path.steps.length} />)}
                  {path.notes && (
                    <div style={{ marginTop: 16, padding: "12px 14px", background: field.accent + "15", borderLeft: `3px solid ${field.accent}`, borderRadius: "0 8px 8px 0" }}>
                      <span style={{ fontSize: 13, color: C.navy }}>💡 {path.notes}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "stories" && (
            <div>
              <p style={{ fontSize: 13, color: C.muted, marginTop: 0, marginBottom: 20 }}>Click any story to read in full, see ratings, and join the conversation.</p>
              {job.posts.map((post, i) => (
                <div key={i} onClick={() => setOpenStory(post)} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: "18px 20px", marginBottom: 12, cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = field.accent; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = C.border; }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 38, height: 38, borderRadius: "50%", background: field.accent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14, fontWeight: 700 }}>{post.user[0].toUpperCase()}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 700, fontSize: 14, color: C.navy }}>@{post.user}</span>
                        <span style={{ fontSize: 11, padding: "2px 8px", background: C.cream, border: `1px solid ${C.border}`, borderRadius: 20, color: C.muted }}>{post.role}</span>
                        <span style={{ fontSize: 11, color: C.muted, marginLeft: "auto" }}>{post.time}</span>
                      </div>
                      <StarRow count={post.stars} />
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: C.muted, background: C.cream, padding: "4px 10px", borderRadius: 6, marginBottom: 8 }}>🗺 {post.pathTaken.substring(0, 80)}...</div>
                  <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 15, lineHeight: 1.6, color: "#555", margin: "0 0 8px" }}>"{post.story?.dayInLife?.substring(0, 120)}..."</p>
                  <span style={{ fontSize: 12, color: field.accent, fontWeight: 600 }}>Read full story →</span>
                </div>
              ))}
              <div style={{ background: C.cream, border: `1px dashed ${C.border}`, borderRadius: 12, padding: "20px 22px", textAlign: "center" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: C.navy, marginBottom: 6 }}>Work in this field?</div>
                <p style={{ fontSize: 13, color: C.muted, margin: "0 0 14px" }}>Share your story using our guided template — your path, your day, the pros, the cons, and your advice.</p>
                <button style={{ background: field.accent, border: "none", color: "#fff", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>Share My Story</button>
              </div>
            </div>
          )}
        </div>
      </div>
      {openStory && <StoryModal post={openStory} accent={field.accent} jobTitle={job.title} onClose={() => setOpenStory(null)} />}
    </div>
  );
};

// ─── JOB CARD ─────────────────────────────────────────────────────────────────
const JobCard = ({ job, field, onClick, favorites, toggleFavorite }) => {
  const lvl = CAREER_LEVEL_MAP[job.level] || { label: job.level, color: C.muted };
  return (
    <div onClick={onClick} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: "20px 22px", cursor: "pointer", transition: "all 0.2s", position: "relative", overflow: "hidden" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.09)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: field.accent }} />
      <button onClick={e => { e.stopPropagation(); toggleFavorite(job.id); }} style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", color: favorites.includes(job.id) ? C.gold : C.border, fontSize: 20, cursor: "pointer", lineHeight: 1 }}>
        {favorites.includes(job.id) ? "★" : "☆"}
      </button>
      <div style={{ marginBottom: 10, paddingRight: 28 }}>
        <h3 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 700, color: C.navy, fontFamily: "'Playfair Display', Georgia, serif" }}>{job.title}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 11, padding: "2px 9px", background: lvl.color + "18", color: lvl.color, borderRadius: 10, fontWeight: 600 }}>{lvl.label}</span>
          <span style={{ fontSize: 12, color: C.sage, fontWeight: 600 }}>{job.salary}</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px 12px", marginBottom: 10 }}>
        {["aiSurvivability", "salary", "happiness", "workLifeBalance", "jobSecurity", "stress"].map(key => {
          const meta = RATING_META.find(r => r.key === key);
          return <RatingBar key={key} label={meta?.label} value={job.ratings[key]} />;
        })}
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {job.tags.slice(0, 2).map(t => <span key={t} style={{ fontSize: 10, padding: "2px 8px", background: C.cream, border: `1px solid ${C.border}`, borderRadius: 20, color: C.muted }}>{t}</span>)}
        <span style={{ marginLeft: "auto", fontSize: 11, color: field.accent, fontWeight: 600 }}>{job.posts.length} stories →</span>
      </div>
    </div>
  );
};

// ─── ACCOUNT MODAL ────────────────────────────────────────────────────────────
const AccountModal = ({ onClose, account, setAccount }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", career: "" });

  const handleSubmit = () => {
    if (mode === "signup" && form.name && form.email) {
      setAccount({ name: form.name, email: form.email, career: form.career });
      onClose();
    } else if (mode === "login" && form.email) {
      setAccount({ name: form.email.split("@")[0], email: form.email, career: "" });
      onClose();
    }
  };

  if (account) return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(13,27,42,0.7)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ background: C.white, borderRadius: 20, maxWidth: 400, width: "100%", padding: "32px 28px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 24, fontWeight: 700, margin: "0 auto 12px" }}>{account.name[0].toUpperCase()}</div>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, fontWeight: 700, color: C.navy }}>{account.name}</div>
          <div style={{ fontSize: 13, color: C.muted }}>{account.email}</div>
          {account.career && <div style={{ fontSize: 12, marginTop: 6, padding: "3px 12px", background: C.cream, border: `1px solid ${C.border}`, borderRadius: 20, display: "inline-block", color: C.navy }}>{account.career}</div>}
        </div>
        <button onClick={() => { setAccount(null); onClose(); }} style={{ width: "100%", background: C.navy, border: "none", color: "#fff", padding: "12px", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 700 }}>Sign Out</button>
      </div>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(13,27,42,0.7)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ background: C.white, borderRadius: 20, maxWidth: 420, width: "100%", padding: "32px 28px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
        <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, color: C.navy, margin: "0 0 6px" }}>{mode === "login" ? "Welcome back" : "Create an account"}</h2>
        <p style={{ color: C.muted, fontSize: 14, margin: "0 0 24px" }}>{mode === "login" ? "Sign in to save favorites and post stories." : "Join to save careers, share your story, and connect."}</p>
        <div style={{ display: "flex", gap: 0, marginBottom: 24, background: C.cream, borderRadius: 10, padding: 4 }}>
          {["login", "signup"].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: "8px", background: mode === m ? C.navy : "none", border: "none", color: mode === m ? "#fff" : C.muted, borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>
              {m === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {mode === "signup" && <input placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 14, outline: "none" }} />}
          <input placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 14, outline: "none" }} />
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 14, outline: "none" }} />
          {mode === "signup" && (
            <select value={form.career} onChange={e => setForm({ ...form, career: e.target.value })} style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 14, outline: "none", color: form.career ? C.navy : C.muted }}>
              <option value="">Your current/target career (optional)</option>
              {FIELDS.flatMap(f => f.careers.map(c => <option key={c.id} value={c.title}>{c.title}</option>))}
            </select>
          )}
        </div>
        <button onClick={handleSubmit} style={{ width: "100%", background: C.navy, border: "none", color: "#fff", padding: "13px", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 700, marginTop: 20 }}>
          {mode === "login" ? "Sign In" : "Create Account"}
        </button>
        <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: C.muted }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setMode(mode === "login" ? "signup" : "login")} style={{ background: "none", border: "none", color: C.navy, cursor: "pointer", fontWeight: 700, fontSize: 13 }}>
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function OnceIKnow() {
  const [activeField, setActiveField] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedJobField, setSelectedJobField] = useState(null);
  const [view, setView] = useState("home");
  const [favorites, setFavorites] = useState([]);
  const [showAccount, setShowAccount] = useState(false);
  const [account, setAccount] = useState(null);
  const [openFeedStory, setOpenFeedStory] = useState(null);
  const [openFeedField, setOpenFeedField] = useState(null);

  const toggleFavorite = id => setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const allPosts = FIELDS.flatMap(f => f.careers.flatMap(c => c.posts.map(p => ({ ...p, jobTitle: c.title, field: f.name, fieldAccent: f.accent, fieldObj: f, jobObj: c }))));

  const favJobs = FIELDS.flatMap(f => f.careers.filter(c => favorites.includes(c.id)).map(c => ({ job: c, field: f })));

  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: "'Inter', 'Helvetica Neue', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{ background: C.navy, padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, background: C.gold, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>◎</div>
          <span style={{ color: "#fff", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, fontWeight: 700 }}>Once I Know</span>
        </div>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {[["home", "Home"], ["explore", "Jobs"], ["feed", "Worker Feed"], ["saved", `Saved${favorites.length ? ` (${favorites.length})` : ""}`]].map(([v, label]) => (
            <button key={v} onClick={() => { setView(v); setActiveField(null); }} style={{ background: view === v ? "rgba(255,255,255,0.12)" : "none", border: "none", color: view === v ? "#fff" : "rgba(255,255,255,0.55)", padding: "8px 12px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: view === v ? 600 : 400 }}>
              {label}
            </button>
          ))}
          <button onClick={() => setShowAccount(true)} style={{ marginLeft: 8, background: account ? C.gold : "rgba(255,255,255,0.12)", border: `1px solid ${account ? C.gold : "rgba(255,255,255,0.25)"}`, color: account ? C.navy : "#fff", padding: "6px 14px", borderRadius: 20, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>
            {account ? `👤 ${account.name}` : "Sign In"}
          </button>
        </div>
      </nav>

      {/* HOME */}
      {view === "home" && (
        <div>
          <div style={{ background: C.navy, padding: "72px 40px 64px", textAlign: "center" }}>
            <div style={{ display: "inline-block", background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.4)", borderRadius: 20, padding: "5px 16px", marginBottom: 20 }}>
              <span style={{ fontSize: 12, color: C.gold, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Real careers. Real people. Real talk.</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 52, fontWeight: 800, color: "#fff", margin: "0 0 16px", lineHeight: 1.15 }}>Find the career<br />you'll actually love.</h1>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 17, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.7, fontFamily: "'Crimson Text', Georgia, serif" }}>10 ratings per career, multiple paths to get there, and long-form stories from workers who live it every day.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setView("explore")} style={{ background: C.gold, border: "none", color: C.navy, padding: "13px 28px", borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Explore Careers →</button>
              <button onClick={() => setView("feed")} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", padding: "13px 28px", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Read Worker Stories</button>
            </div>
          </div>

          <div style={{ padding: "56px 40px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: C.navy, marginBottom: 8, marginTop: 0 }}>Browse by Field</h2>
            <p style={{ color: C.muted, marginBottom: 32, fontSize: 15, marginTop: 0 }}>Star any career to save it. Click to explore paths, ratings, and worker stories.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
              {FIELDS.map(f => (
                <div key={f.id} onClick={() => { setView("explore"); setActiveField(f.id); }} style={{ background: f.color, borderRadius: 16, padding: "28px 24px", cursor: "pointer", transition: "transform 0.2s" }}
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

          <div style={{ padding: "0 40px 60px", background: C.white }}>
            <div style={{ paddingTop: 48, marginBottom: 32 }}>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: C.navy, marginBottom: 6, marginTop: 0 }}>Latest Worker Stories</h2>
              <p style={{ color: C.muted, fontSize: 15, margin: 0 }}>Click any story to read in full, see ratings, and join the conversation.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {allPosts.slice(0, 3).map((post, i) => (
                <div key={i} onClick={() => { setOpenFeedStory(post); setOpenFeedField(post.fieldObj); }} style={{ background: C.cardBg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "20px 22px", cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = post.fieldAccent; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = C.border; }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: "50%", background: post.fieldAccent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>{post.user[0].toUpperCase()}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: C.navy }}>@{post.user}</div>
                      <div style={{ fontSize: 11, color: C.muted }}>{post.jobTitle} · {post.field}</div>
                    </div>
                    <StarRow count={post.stars} />
                  </div>
                  <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 15, lineHeight: 1.6, color: "#444", margin: "0 0 8px" }}>"{post.story?.dayInLife?.substring(0, 120)}..."</p>
                  <span style={{ fontSize: 12, color: post.fieldAccent, fontWeight: 600 }}>Read full story →</span>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 24 }}>
              <button onClick={() => setView("feed")} style={{ background: "none", border: `1px solid ${C.border}`, color: C.navy, padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>See all stories →</button>
            </div>
          </div>
        </div>
      )}

      {/* EXPLORE */}
      {view === "explore" && (
        <div style={{ padding: "40px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 32, flexWrap: "wrap" }}>
            <button onClick={() => setActiveField(null)} style={{ padding: "8px 18px", borderRadius: 20, border: `1px solid ${!activeField ? C.navy : C.border}`, background: !activeField ? C.navy : C.white, color: !activeField ? C.white : C.navy, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>All Fields</button>
            {FIELDS.map(f => (
              <button key={f.id} onClick={() => setActiveField(f.id)} style={{ padding: "8px 18px", borderRadius: 20, border: `1px solid ${activeField === f.id ? f.accent : C.border}`, background: activeField === f.id ? f.color : C.white, color: activeField === f.id ? C.white : C.navy, cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                {f.icon} {f.name}
              </button>
            ))}
          </div>
          {(activeField ? FIELDS.filter(f => f.id === activeField) : FIELDS).map(field => (
            <div key={field.id} style={{ marginBottom: 48 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ background: field.color, borderRadius: 10, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{field.icon}</div>
                <div>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: C.navy, margin: 0 }}>{field.name}</h2>
                  <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>{field.tagline}</p>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 16 }}>
                {field.careers.map(job => <JobCard key={job.id} job={job} field={field} favorites={favorites} toggleFavorite={toggleFavorite} onClick={() => { setSelectedJob(job); setSelectedJobField(field); }} />)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FEED */}
      {view === "feed" && (
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "40px 20px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: C.navy, marginTop: 0, marginBottom: 6 }}>Worker Stories</h2>
          <p style={{ color: C.muted, fontSize: 15, marginBottom: 32 }}>Click any story to read in full, see ratings, ask questions, and like.</p>
          {allPosts.map((post, i) => (
            <div key={i} style={{ marginBottom: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 11, padding: "3px 10px", background: post.fieldAccent + "22", color: post.fieldAccent, borderRadius: 20, fontWeight: 600 }}>{post.field}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.navy }}>{post.jobTitle}</span>
              </div>
              <div onClick={() => { setOpenFeedStory(post); setOpenFeedField(post.fieldObj); }} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: "18px 20px", marginBottom: 12, cursor: "pointer", transition: "all 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = post.fieldAccent; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = C.border; }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: post.fieldAccent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14, fontWeight: 700 }}>{post.user[0].toUpperCase()}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontWeight: 700, fontSize: 14, color: C.navy }}>@{post.user}</span>
                      <span style={{ fontSize: 11, padding: "2px 8px", background: C.cream, border: `1px solid ${C.border}`, borderRadius: 20, color: C.muted }}>{post.role}</span>
                      <span style={{ fontSize: 11, color: C.muted, marginLeft: "auto" }}>{post.time}</span>
                    </div>
                    <StarRow count={post.stars} />
                  </div>
                </div>
                <div style={{ fontSize: 11, color: C.muted, background: C.cream, padding: "4px 10px", borderRadius: 6, marginBottom: 8 }}>🗺 {post.pathTaken.substring(0, 90)}...</div>
                <p style={{ fontFamily: "'Crimson Text', Georgia, serif", fontSize: 15, lineHeight: 1.6, color: "#555", margin: "0 0 8px" }}>"{post.story?.dayInLife?.substring(0, 140)}..."</p>
                <span style={{ fontSize: 12, color: post.fieldAccent, fontWeight: 600 }}>Read full story, ratings & comments →</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SAVED */}
      {view === "saved" && (
        <div style={{ padding: "40px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: C.navy, marginTop: 0, marginBottom: 6 }}>Saved Careers</h2>
          <p style={{ color: C.muted, fontSize: 15, marginBottom: 32 }}>{favJobs.length === 0 ? "Star any career to save it here." : `${favJobs.length} career${favJobs.length > 1 ? "s" : ""} saved.`}</p>
          {favJobs.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: C.muted }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>☆</div>
              <p style={{ fontSize: 16 }}>No saved careers yet.<br />Hit the star on any job card to save it.</p>
              <button onClick={() => setView("explore")} style={{ background: C.navy, border: "none", color: "#fff", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, marginTop: 16 }}>Browse Careers</button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 16 }}>
              {favJobs.map(({ job, field }) => <JobCard key={job.id} job={job} field={field} favorites={favorites} toggleFavorite={toggleFavorite} onClick={() => { setSelectedJob(job); setSelectedJobField(field); }} />)}
            </div>
          )}
        </div>
      )}

      {/* MODALS */}
      {selectedJob && selectedJobField && <JobModal job={selectedJob} field={selectedJobField} favorites={favorites} toggleFavorite={toggleFavorite} onClose={() => { setSelectedJob(null); setSelectedJobField(null); }} />}
      {openFeedStory && <StoryModal post={openFeedStory} accent={openFeedField?.accent || C.navy} jobTitle={openFeedStory.jobTitle} onClose={() => { setOpenFeedStory(null); setOpenFeedField(null); }} />}
      {showAccount && <AccountModal onClose={() => setShowAccount(false)} account={account} setAccount={setAccount} />}
    </div>
  );
}
