// Blog posts. Each renders via src/pages/[slug].astro.
// `body` is an array of blocks: {h2} headings and {p} paragraphs and {list} bullet arrays.
export const posts = [
  {
    slug: "early-detection-and-prevention-of-breast-cancer",
    title: "Early Detection & Prevention of Breast Cancer",
    category: "Preventive Oncology",
    excerpt:
      "Breast cancer is most treatable when found early. Here's what every woman should know about awareness, screening and lowering risk.",
    read: "6 min read",
    body: [
      { p: "Breast cancer remains one of the most common cancers among women, yet it is also one of the most survivable when caught early. The single most powerful tool we have is awareness — knowing your body, knowing your risk, and acting on changes without delay." },
      { h2: "Why early detection matters" },
      { p: "When breast cancer is found at an early, localised stage, treatment is simpler and outcomes are dramatically better. Late detection narrows the options and lowers survival. That is why screening is not about fear — it is about staying in control." },
      { h2: "Know the warning signs" },
      { list: [
        "A new lump or thickening in the breast or underarm",
        "Change in size, shape or contour of the breast",
        "Skin dimpling, redness or puckering",
        "Nipple discharge or a newly inverted nipple",
        "Persistent pain in one area",
      ]},
      { h2: "Steps you can take today" },
      { list: [
        "Practise monthly breast self-examination",
        "Schedule clinical examinations and mammograms as advised",
        "Stay physically active and maintain a healthy weight",
        "Limit alcohol and avoid tobacco",
        "Discuss your family history with your doctor",
      ]},
      { p: "If you notice anything unusual, don't wait. Book a consultation at Mediwell and let us help you find answers early." },
    ],
  },
  {
    slug: "how-to-prevent-diabetes",
    title: "How to Prevent Diabetes",
    category: "Lifestyle Medicine",
    excerpt:
      "Type 2 diabetes is largely preventable. Small, consistent lifestyle changes can keep your blood sugar — and your future — in balance.",
    read: "5 min read",
    body: [
      { p: "Diabetes has become one of the defining lifestyle diseases of our time. The good news is that type 2 diabetes, the most common form, is also one of the most preventable. Prevention doesn't require dramatic sacrifice — just steady, sustainable habits." },
      { h2: "Understand your risk" },
      { p: "Family history, excess weight around the waist, physical inactivity and a diet high in refined carbohydrates all raise your risk. Knowing where you stand is the first step toward staying ahead of the condition." },
      { h2: "Five habits that protect you" },
      { list: [
        "Move your body for at least 30 minutes most days",
        "Choose whole grains, millets and fibre over refined carbs",
        "Keep your weight in a healthy range",
        "Get consistent, good-quality sleep",
        "Manage stress with rest, breathing and mindful routines",
      ]},
      { h2: "Get screened regularly" },
      { p: "A simple blood test can reveal prediabetes long before symptoms appear — and prediabetes can often be reversed. Regular screening means you can act while change is easiest." },
      { p: "Our Diabetes & Lifestyle clinic offers complete evaluation and a personalised prevention plan. Talk to us before diabetes does." },
    ],
  },
  {
    slug: "hiv-and-aids-symptoms",
    title: "HIV & AIDS: Symptoms and Awareness",
    category: "Public Health",
    excerpt:
      "Understanding the signs of HIV, how it progresses and why testing and early treatment change everything.",
    read: "6 min read",
    body: [
      { p: "HIV remains widely misunderstood. With accurate knowledge, regular testing and modern treatment, people living with HIV can lead long, healthy lives. Awareness is the foundation of both prevention and care." },
      { h2: "Early symptoms" },
      { p: "Many people experience flu-like symptoms within a few weeks of infection — though some have none at all. Common early signs include:" },
      { list: [
        "Fever and fatigue",
        "Sore throat and swollen lymph nodes",
        "Body aches and headache",
        "Skin rash",
        "Night sweats",
      ]},
      { h2: "Why testing matters" },
      { p: "Because early symptoms can be mild or absent, testing is the only reliable way to know your status. Early diagnosis allows treatment to begin sooner, protecting your health and reducing transmission to others." },
      { h2: "Living well with HIV" },
      { p: "Modern antiretroviral therapy can suppress the virus to undetectable levels. With consistent treatment and supportive care, HIV is a manageable, long-term condition — not the diagnosis it once was." },
      { p: "Confidential testing and counselling are available at Mediwell. Knowledge protects you — get tested without fear or stigma." },
    ],
  },
  {
    slug: "lifestyle-medicine-in-chengannur",
    title: "Lifestyle Medicine: Treating the Root, Not Just the Symptom",
    category: "Lifestyle Medicine",
    excerpt:
      "Lifestyle medicine uses everyday choices — food, movement, sleep, stress and connection — to prevent and even reverse chronic disease.",
    read: "5 min read",
    body: [
      { p: "Most of the chronic conditions we treat today — diabetes, hypertension, heart disease, obesity — share common roots in how we live. Lifestyle medicine addresses those roots directly, using evidence-based changes to prevent, manage and sometimes reverse disease." },
      { h2: "The six pillars" },
      { list: [
        "Balanced, whole-food nutrition",
        "Regular physical activity",
        "Restorative sleep",
        "Stress management",
        "Avoiding risky substances like tobacco and alcohol",
        "Positive social connection",
      ]},
      { h2: "Why it works" },
      { p: "Medication treats symptoms; lifestyle change addresses causes. When the two work together, patients often need less medication, feel more energetic, and gain a lasting sense of control over their own health." },
      { p: "At Mediwell, lifestyle medicine is woven through every program we offer. Book a consultation to design a plan built around your life." },
    ],
  },
  {
    slug: "preventive-oncology-chengannur-alappuzha",
    title: "Preventive Oncology: Staying Ahead of Cancer",
    category: "Preventive Oncology",
    excerpt:
      "Cancer prevention is real and achievable. Learn how screening, lifestyle and early action dramatically lower your risk.",
    read: "6 min read",
    body: [
      { p: "Preventive oncology shifts the focus from treating cancer to preventing it — and to catching it at the earliest, most curable stage. A large share of cancers are linked to factors we can influence." },
      { h2: "What raises risk" },
      { list: [
        "Tobacco and alcohol use",
        "Obesity and physical inactivity",
        "Poor diet and low fibre intake",
        "Chronic infections that go untreated",
        "Family history and genetic factors",
      ]},
      { h2: "Your prevention toolkit" },
      { list: [
        "Routine screening appropriate to your age and risk",
        "Quitting tobacco — the single most powerful step",
        "A diet rich in vegetables, fruit and whole grains",
        "Regular physical activity and healthy weight",
        "Vaccinations that prevent cancer-causing infections",
      ]},
      { p: "Early detection saves lives. Our preventive health checkups are designed to spot risk early and keep you well. Speak with our team to plan your screening." },
    ],
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
