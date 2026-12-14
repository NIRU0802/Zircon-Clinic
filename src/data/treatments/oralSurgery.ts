import { TreatmentDetail } from "./types";

export const oralSurgery: TreatmentDetail = {
  id: "9",
  title: "Oral Surgery",
  slug: "oral-surgery",
  category: "Surgery",
  icon: "🏥",

  image:
    "/images/treatments/oral-surgery.png",
  heroImage:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1920",

  tagline: "Oral surgery options in Wakad, Pune",

  description:
    "Oral surgery options include wisdom tooth procedures, bone grafting, and selected extractions.",

  longDescription:
    "Oral surgery options may include wisdom tooth procedures, bone grafting, and selected extractions. The recommended procedure and recovery expectations depend on clinical assessment.",

  badge: "Oral Surgery",

  metaTitle: "Oral Surgery | Wisdom Tooth Removal | Zircon Dental",

  metaDescription:
    "Information about oral surgery options at Zircon Dental in Wakad, Pune.",

  heroStats: [],

    showPriceComparison: false,
  priceComparison: [],

  clinicPrice: {
    min: "₹3,000",
    max: "₹50,000",
    currency: "per procedure",
    inrRange: "₹3,000 – ₹50,000",
  },

  showBrandComparison: false,
  brandPriceList: [],

  showAssessment: false,
  assessmentQuestions: [],

  whatIsIt: {
    title: "What is Oral Surgery?",
    description:
      "Oral surgery may include wisdom tooth procedures, impacted tooth surgery, bone grafting, sinus lifts, cyst removal, and selected corrective procedures, depending on clinical assessment.",
  },

  benefits: [
    {
      title: "Experienced Surgeons",
      description: "Treatment by skilled oral surgeons.",
      icon: "👨‍⚕️",
    },
    {
      title: "Modern Technology",
      description: "CBCT guided surgical planning.",
      icon: "🖥️",
    },
    {
      title: "Minimal Pain",
      description: "Advanced anesthesia techniques.",
      icon: "💉",
    },
    {
      title: "Fast Healing",
      description: "Modern surgical protocols reduce recovery time.",
      icon: "⚡",
    },
    {
      title: "Clinical Assessment",
      description: "Procedure options are discussed after clinical assessment.",
      icon: "🏆",
    },
    {
      title: "Safe Procedures",
      description: "Strict sterilization and safety standards.",
      icon: "🛡️",
    },
  ],

  solutions: [
    {
      title: "Wisdom Tooth Removal",
      subtitle: "Safe surgical extraction",
      bestFor: "Impacted wisdom teeth",
      price: "From ₹5,000",
      popular: true,
      features: [
        "CBCT planning",
        "Minimal discomfort",
        "Quick recovery",
        "Experienced surgeon",
      ],
    },
    {
      title: "Bone Grafting",
      subtitle: "Jaw bone reconstruction",
      bestFor: "Dental implant preparation",
      price: "From ₹15,000",
      features: [
        "Bone augmentation",
        "Improved implant support",
        "Treatment Planning",
        "Modern graft materials",
      ],
    },
    {
      title: "Sinus Lift",
      subtitle: "Upper jaw bone enhancement",
      bestFor: "Upper implant cases",
      price: "From ₹25,000",
      features: [
        "Advanced technique",
        "Safe procedure",
        "Implant preparation",
        "Minimal downtime",
      ],
    },
    {
      title: "Jaw Surgery",
      subtitle: "Corrective jaw procedures",
      bestFor: "Complex jaw conditions",
      price: "From ₹50,000",
      features: [
        "Specialist care",
        "Hospital support",
        "Comprehensive planning",
        "Long-term results",
      ],
    },
  ],

  process: [
    {
      title: "Consultation",
      duration: "30 Minutes",
      description:
        "Clinical examination with digital imaging and diagnosis.",
    },
    {
      title: "Treatment Planning",
      duration: "30 Minutes",
      description:
        "Customized surgical plan with patient counseling.",
    },
    {
      title: "Procedure",
      duration: "30-120 Minutes",
      description:
        "Surgery performed under local anesthesia or sedation.",
    },
    {
      title: "Recovery",
      duration: "3-7 Days",
      description:
        "Healing instructions and medications for comfortable recovery.",
    },
    {
      title: "Follow-up",
      duration: "1 Week",
      description:
        "Healing evaluation and post-operative care.",
    },
  ],

  pricingPlans: [
    {
      name: "Simple Extraction",
      price: "₹3,000",
      unit: "per tooth",
      features: [
        "Local anesthesia",
        "Quick procedure",
        "Post-op instructions",
      ],
    },
    {
      name: "Wisdom Tooth Surgery",
      price: "₹8,000",
      unit: "per tooth",
      popular: true,
      features: [
        "Impacted tooth removal",
        "Medicines included",
        "Follow-up visit",
      ],
    },
    {
      name: "Bone Grafting",
      price: "₹15,000",
      unit: "per site",
      features: [
        "Premium graft material",
        "Specialist surgeon",
        "Healing monitoring",
      ],
    },
  ],

    beforeAfterCases: [],

  faqs: [
    {
      question: "Is oral surgery painful?",
      answer:
        "Local anesthesia or sedation may be considered depending on the procedure. Discuss expected discomfort and recovery with your dentist.",
    },
    {
      question: "How long is recovery?",
      answer:
        "Most patients recover within 3-7 days depending on the procedure.",
    },
    {
      question: "Will I need stitches?",
      answer:
        "Some procedures require dissolvable stitches which heal naturally.",
    },
    {
      question: "Can I eat after surgery?",
      answer:
        "Yes, soft foods are recommended for the first few days after surgery.",
    },
  ],

  whyChooseUs: "Treatment options and information are discussed following clinical assessment.",

  duration: "30 Minutes – 2 Hours",
  recovery: "3–7 Days",
  priceRange: "₹3,000 – ₹50,000",
};
