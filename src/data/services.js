// Service detail pages. Each renders via src/pages/[slug].astro.
export const services = [
  {
    slug: "family-medicine-in-ennakkad",
    name: "Family Medicine OPD",
    tagline: "Your first step to comprehensive care",
    summary:
      "The cornerstone of everything we do at Mediwell. One trusted clinic for every member of your family, at every stage of life.",
    intro:
      "Our Family Medicine OPD brings personalised, whole-person healthcare to people of all ages — from a child's first fever to managing a grandparent's long-term condition. We treat the person, not just the symptom, and we stay with you for the long run.",
    features: [
      ["Acute illness management", "Fast, careful treatment for fever, infections, injuries and everyday illness."],
      ["Chronic disease care", "Ongoing management of diabetes, hypertension, asthma and more."],
      ["Preventive screenings", "Routine checks that catch problems early, when they are easiest to treat."],
      ["Vaccination services", "Age-appropriate immunisation for children and adults."],
      ["Mental health first support", "A safe, judgement-free first point of contact for emotional wellbeing."],
      ["Specialist coordination", "Smooth referrals and follow-through when you need a specialist."],
    ],
    bullets: [
      "Care for all ages under one roof",
      "Same doctor relationship over time",
      "Walk-in or pre-booked appointments",
    ],
  },
  {
    slug: "diabetes-management-in-ennakkad",
    name: "Diabetes & Lifestyle Disease Management",
    tagline: "Empowering you to live better",
    summary:
      "A dedicated clinic for diabetes and lifestyle-related conditions, built around a holistic, root-cause approach.",
    intro:
      "Lifestyle diseases respond best to a plan that goes beyond medication. Our clinic combines accurate diagnosis, evidence-based treatment and practical lifestyle coaching to help you take real, lasting control of your health.",
    features: [
      ["Complete diabetic evaluation", "Thorough assessment and a treatment plan tailored to you."],
      ["Insulin initiation & monitoring", "Confident, well-supported start and follow-up on insulin therapy."],
      ["Lifestyle modification programs", "Sustainable changes to diet, activity and routine."],
      ["Weight management clinics", "Structured support targeting obesity and metabolic health."],
      ["Stress & sleep counseling", "Because rest and calm are part of the prescription."],
      ["Annual complication screening", "Protecting your eyes, kidneys, heart and nerves over time."],
    ],
    bullets: [
      "Root-cause, not just numbers",
      "Diet and nutrition built in",
      "Long-term complication prevention",
    ],
  },
  {
    slug: "chengannur-homecare-services",
    name: "Home Care Services",
    tagline: "Care that comes to you",
    summary:
      "Quality medical support delivered in the comfort and dignity of your own home.",
    intro:
      "For patients who find it hard to travel — the elderly, the chronically ill, or those recovering from hospital — our Home Care team brings clinical care to your doorstep, without the waiting rooms or the commute.",
    features: [
      ["Doctor home visits", "A qualified physician, at your home, when you need one."],
      ["Post-hospitalisation care", "Smooth, supported recovery after a hospital stay."],
      ["Wound care & dressing", "Professional, hygienic wound management."],
      ["ECG & vital monitoring", "Key health checks performed at home."],
      ["Blood sample collection", "Lab tests without leaving your living room."],
      ["Home physiotherapy", "Guided rehabilitation and mobility support."],
    ],
    bullets: [
      "Ideal for elderly & limited-mobility patients",
      "No travel, no crowded lobbies",
      "Same clinical standards as the clinic",
    ],
  },
  {
    slug: "online-doctor-consultations-in-alappuzha",
    name: "Online Doctor Consultations",
    tagline: "Healthcare at your fingertips",
    summary:
      "Expert consultations by secure video — convenient, private and available wherever you are.",
    intro:
      "Skip the journey for the things that don't need a clinic visit. Our online consultations are perfect for follow-ups, prescription renewals, second opinions and everyday health questions — all from the comfort of home.",
    features: [
      ["Family medicine", "General health concerns for the whole family."],
      ["Diabetes management", "Remote review and adjustment of your care plan."],
      ["Paediatrics", "Guidance for your children's common health needs."],
      ["Women's health", "Support on reproductive health, menopause and more."],
      ["Palliative care", "Compassionate support for patients and families."],
      ["Diet & nutrition", "Personalised eating plans, reviewed online."],
    ],
    bullets: [
      "Secure video on phone or laptop",
      "Digital prescription provided",
      "Flexible appointment slots",
    ],
  },
  {
    slug: "psychiatric-treatment-alappuzha",
    name: "Psychiatric Treatment",
    tagline: "Compassionate care for the mind",
    summary:
      "Professional, confidential support for anxiety, depression and mood disorders.",
    intro:
      "Mental health deserves the same care and seriousness as physical health. Our psychiatric service provides comprehensive evaluation and a treatment plan tailored to you, in a warm and stigma-free environment.",
    features: [
      ["Comprehensive evaluation", "Careful assessment of anxiety, depression and mood disorders."],
      ["Medication management", "Thoughtful, well-monitored treatment when it's needed."],
      ["Therapy options", "Talking therapies matched to your situation."],
      ["Stress & burnout support", "Practical tools for modern pressures."],
      ["Family involvement", "Guidance and education for those who care for you."],
      ["Ongoing follow-up", "We walk alongside you, not just at the first visit."],
    ],
    bullets: [
      "Confidential & judgement-free",
      "Personalised treatment plans",
      "In-person or online sessions",
    ],
  },
  {
    slug: "sexual-dysfunction-treatment-alappuzha",
    name: "Sexual Dysfunction Treatment",
    tagline: "Restoring confidence and intimacy",
    summary:
      "Discreet, professional care for sexual health concerns — addressing both the physical and the emotional.",
    intro:
      "Sexual health is an important part of overall wellbeing. Our clinic offers respectful, fully confidential care for concerns that are often left unspoken, with treatment that considers the whole picture.",
    features: [
      ["Diagnosis & treatment", "Care for erectile dysfunction, low libido and related concerns."],
      ["Personalised counseling", "Addressing both physical and psychological factors."],
      ["Couples support", "Guidance to rebuild closeness and confidence together."],
      ["Hormonal evaluation", "Identifying and treating underlying causes."],
      ["Specialist collaboration", "Coordinated care when a specialist is needed."],
      ["Complete privacy", "A discreet, comfortable, non-judgemental setting."],
    ],
    bullets: [
      "100% confidential",
      "Physical + psychological approach",
      "Respectful, expert care",
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
