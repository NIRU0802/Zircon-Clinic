import { TreatmentDetail } from "./types";

export const immediateLoadImplants: TreatmentDetail = {
    id: "1",
    title: "Immediate Load Implants",
    slug: "immediate-load-implants",
    category: "Implants",
    icon: "⚡",

    image: "/images/treatments/immediate-load-implants.png",

    heroImage: "/images/treatments/immediate-load-implants.png",

    tagline: "Treatment options for missing teeth, based on clinical assessment.",

    description:
        "Immediate load implant options may include a temporary restoration for selected cases. Suitability and timing are determined after clinical assessment.",

    longDescription:
        "Immediate load implants may include temporary teeth for selected cases. Suitability and timing are determined after clinical assessment.",

    badge: "Immediate Load Implants",

    metaTitle:
        "Immediate Load Implant Options in Pune | Zircon Dental",

    metaDescription:
        "Information about immediate load implant options in Wakad, Pune. Suitability and timing depend on clinical assessment.",

    heroStats: [],

    showPriceComparison: true,

    priceComparison: [
        {
            country: "USA",
            flag: "🇺🇸",
            price: "$8,000 – $15,000",
        },
        {
            country: "UK",
            flag: "🇬🇧",
            price: "$7,000 – $13,000",
        },
        {
            country: "Australia",
            flag: "🇦🇺",
            price: "$8,500 – $14,000",
        },
        {
            country: "India (Average)",
            flag: "🇮🇳",
            price: "$2,500 – $5,000",
        },
    ],

    clinicPrice: {
        min: "$2,000",
        max: "$4,500",
        currency: "per arch",
        inrRange: "₹1,75,000 – ₹3,75,000",
    },

    showAssessment: true,

    assessmentQuestions: [
        {
            question: "How many teeth are you missing?",
            options: [
                "Single tooth",
                "Multiple teeth",
                "Full arch",
                "Complete mouth",
            ],
        },
        {
            question: "How long have the teeth been missing?",
            options: [
                "Less than 3 months",
                "3-12 months",
                "More than 1 year",
                "Many years",
            ],
        },
        {
            question: "Have you been told you have bone loss?",
            options: [
                "No",
                "Mild bone loss",
                "Severe bone loss",
                "Not sure",
            ],
        },
    ],

    whatIsIt: {
        title: "What Are Immediate Load Implants?",

        description:
            "Immediate load implant treatment may involve attaching a temporary restoration after implant placement. Whether this approach is suitable depends on clinical assessment.",

        parts: [
            {
                name: "Titanium Implant",
                description:
                    "Acts as an artificial tooth root placed into the jawbone.",
            },
            {
                name: "Immediate Temporary Crown",
                description:
                    "A fixed temporary tooth attached following clinical assessment.",
            },
            {
                name: "Final Zirconia Crown",
                description:
                    "Permanent crown placed after complete healing for long-term strength and aesthetics.",
            },
        ],
    },
    benefits: [
        {
            title: "Temporary Restoration",
            description:
                "A temporary restoration may be considered for selected cases following clinical assessment.",
            icon: "⚡",
        },
        {
            title: "Immediate Confidence",
            description:
                "Treatment timing and restoration options are discussed during clinical assessment.",
            icon: "😁",
        },
        {
            title: "Preserves Jaw Bone",
            description:
                "The dentist can discuss how replacing a missing tooth may relate to oral health and bone changes.",
            icon: "🦴",
        },
        {
            title: "Natural Appearance",
            description:
                "Restoration materials and appearance are discussed as part of treatment planning.",
            icon: "✨",
        },
        {
            title: "Comfortable Eating",
            description:
                "The dentist can discuss expected function and restoration options for your case.",
            icon: "🍎",
        },
        {
            title: "Long-Term Solution",
            description:
                "Implant maintenance and expected longevity vary by patient and are discussed during treatment planning.",
            icon: "🏆",
        },
    ],

    solutions: [
        {
            title: "Single Tooth Immediate Implant",
            subtitle: "Replace one missing tooth",
            bestFor: "Patients missing a single tooth",
            price: "From ₹30,000",
            popular: true,
            features: [
                "Same-day temporary crown",
                "3D guided implant placement",
                "Natural aesthetics",
                "Follow-up care as discussed with the clinic",
            ],
        },
        {
            title: "Multiple Immediate Implants",
            subtitle: "Restore several missing teeth",
            bestFor: "Multiple adjacent missing teeth",
            price: "From ₹75,000",
            features: [
                "Multiple implants",
                "Fixed temporary bridge",
                "Digital smile planning",
                "Premium implant systems",
            ],
        },
        {
            title: "Immediate Full Arch",
            subtitle: "Same-day complete smile",
            bestFor: "Patients with complete tooth loss",
            price: "From ₹3,50,000",
            features: [
                "Full arch restoration",
                "Immediate fixed teeth",
                "Advanced digital workflow",
                "Premium prosthesis",
            ],
        },
        {
            title: "Immediate Extraction & Implant",
            subtitle: "Extraction + Implant in one visit",
            bestFor: "Severely damaged teeth",
            price: "From ₹35,000",
            features: [
                "Tooth extraction",
                "Immediate implant placement",
                "Bone preservation",
                "Reduced treatment time",
            ],
        },
    ],

    process: [
        {
            title: "Consultation & CBCT Scan",
            duration: "45-60 minutes",
            description:
                "Comprehensive examination, digital X-rays, CBCT scan, and evaluation to determine eligibility for immediate loading.",
        },
        {
            title: "Digital Smile Planning",
            duration: "1-2 days",
            description:
                "Advanced digital planning ensures accurate implant positioning and ideal smile design.",
        },
        {
            title: "Implant Placement",
            duration: "60-120 minutes",
            description:
                "Implants are placed using minimally invasive guided surgery under local anesthesia.",
        },
        {
            title: "Temporary Teeth Placement",
            duration: "Case dependent",
            description:
                "A fixed temporary crown or bridge is attached immediately after implant placement.",
        },
        {
            title: "Healing & Osseointegration",
            duration: "3-4 months",
            description:
                "The implant naturally fuses with the jawbone while you continue using your temporary teeth.",
        },
        {
            title: "Permanent Zirconia Crown",
            duration: "1 Week",
            description:
                "Your custom-crafted permanent zirconia crown or bridge is placed for long-term function and aesthetics.",
        },
    ],

    pricingPlans: [
        {
            name: "Single Immediate Implant",
            price: "₹30,000",
            unit: "per implant",
            features: [
                "Consultation",
                "CBCT Scan",
                "Immediate temporary crown",
                "Follow-up visits",
            ],
        },
        {
            name: "Premium Immediate Implant",
            price: "₹45,000",
            unit: "per implant",
            popular: true,
            features: [
                "Premium implant brand",
                "Digital guided surgery",
                "Immediate temporary crown",

            ],
        },
        {
            name: "Immediate Full Arch",
            price: "₹2,50,000",
            unit: "per arch",
            features: [
                "Complete fixed teeth",
                "Digital smile design",
                "Same-day loading",
                "Premium prosthesis",
            ],
        },
    ],

    beforeAfterCases: [],

    faqs: [
        {
            question: "What are Immediate Load Implants?",
            answer:
                "Immediate load implants may involve a temporary crown or bridge after implant placement in selected cases. Suitability and timing are determined following clinical assessment.",
        },
        {
            question: "Is everyone eligible for same-day implants?",
            answer:
                "No. Eligibility depends on bone quality, bone quantity, overall oral health, and implant stability. A CBCT scan helps determine if immediate loading is suitable.",
        },
        {
            question: "Will I receive permanent teeth following clinical assessment?",
            answer:
                "A temporary restoration may be considered in selected cases. The timing and type of final restoration depend on healing and clinical assessment.",
        },
        {
            question: "Is the procedure painful?",
            answer:
                "Local anesthesia may be used during treatment. Temporary soreness or swelling can occur; discuss pain management and expected recovery with your dentist.",
        },
        {
            question: "How long do Immediate Load Implants last?",
            answer:
                "Implant and restoration longevity varies by patient and depends on several clinical and maintenance factors. Your dentist can discuss expectations for your case.",
        },
        {
            question: "Can I eat normally after surgery?",
            answer:
                "Soft foods are recommended during the initial healing period. Once healing is complete and the final crowns are placed, you can comfortably enjoy most foods.",
        },
    ],

    whyChooseUs: "Treatment options and information are discussed following clinical assessment.",

    duration: "Treatment timing depends on clinical assessment",

    recovery: "2–5 days",

    priceRange: "₹30,000 - ₹5,00,000",
};
