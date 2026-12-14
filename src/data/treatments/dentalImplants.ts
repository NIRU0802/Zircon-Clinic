import { TreatmentDetail } from "./types";

export const dentalImplants: TreatmentDetail = {
    id: "2",
    title: "Dental Implants",
    slug: "dental-implants",
    category: "Implants",
    icon: "🦷",
    image:
        "/images/treatments/dental-implants.png",
    heroImage:
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1920",
    tagline: "Confident smile with dental implants",
    description:
        "Dental Implants — Restore Your Smile with permanent, natural-looking dental implants.",
    longDescription:
        "Dental implants are one option for replacing missing teeth. At Zircon Dental, the treatment uses three parts: a titanium post that's surgically placed into your jawbone, an abutment that connects the post to your new tooth, and a custom-crafted crown that looks and functions like your natural tooth. Unlike dentures or bridges, implants replace the entire tooth root, stimulating your jawbone and preventing the bone loss that typically occurs with missing teeth.",

    badge: "Dental Implant Care",

    metaTitle: "Dental Implants | Zircon Dental",
    metaDescription: "Dental implant treatment options and pricing at Zircon Dental & Implant Studio in Wakad, Pune.",

    heroStats: [],

    showPriceComparison: true,

    priceComparison: [
        {
            country: "USA",
            flag: "🇺🇸",
            price: "$3,000 – $5,000",
        },
        {
            country: "UK",
            flag: "🇬🇧",
            price: "$2,000 – $4,500",
        },
        {
            country: "Australia",
            flag: "🇦🇺",
            price: "$2,000 – $4,000",
        },
        {
            country: "India (Average)",
            flag: "🇮🇳",
            price: "$450 – $700",
        },
    ],

    clinicPrice: {
        min: "$300",
        max: "$800",
        currency: "per implant",
        inrRange: "₹24,900 – ₹66,400",
    },

    showBrandComparison: true,

    brandPriceList: [
        {
            brand: "Delta Bio",
            type: "Economy",
            priceINR: "₹8,000",
            priceUSD: "$87",

            tier: "budget",
        },
        {
            brand: "MSDI",
            type: "Economy",
            priceINR: "₹9,500",
            priceUSD: "$103",

            tier: "budget",
        },
        {
            brand: "Simpladent",
            type: "Economy",
            priceINR: "₹10,000",
            priceUSD: "$108",

            tier: "budget",
        },
        {
            brand: "BioLine",
            type: "Economy",
            priceINR: "₹12,000",
            priceUSD: "$130",

            tier: "budget",
        },
        {
            brand: "Noris Medical",
            type: "Economy",
            priceINR: "₹12,000",
            priceUSD: "$130",

            tier: "budget",
        },
        {
            brand: "AlphaBio",
            type: "Value",
            priceINR: "₹15,000",
            priceUSD: "$163",

            tier: "budget",
        },
        {
            brand: "Adin",
            type: "Value",
            priceINR: "₹15,000",
            priceUSD: "$163",

            tier: "budget",
        },
        {
            brand: "Neo Biotech",
            type: "Value",
            priceINR: "₹18,000",
            priceUSD: "$195",

            tier: "budget",
        },
        {
            brand: "Point",
            type: "Premium Budget",
            priceINR: "₹20,000",
            priceUSD: "$217",

            tier: "budget",
        },
        {
            brand: "Point UV",
            type: "Premium Budget",
            priceINR: "₹22,000",
            priceUSD: "$238",

            tier: "budget",
        },
        {
            brand: "Osstem",
            type: "Premium Value",
            priceINR: "₹25,000",
            priceUSD: "$271",

            tier: "standard",
        },
        {
            brand: "Hiossen",
            type: "Premium Value",
            priceINR: "₹32,000",
            priceUSD: "$347",

            tier: "standard",
        },
        {
            brand: "Straumann BLT",
            type: "Premium",
            priceINR: "₹35,000",
            priceUSD: "$379",

            tier: "standard",
        },
        {
            brand: "Nobel Replace",
            type: "Premium",
            priceINR: "₹38,000",
            priceUSD: "$412",

            tier: "standard",
        },
        {
            brand: "Straumann Roxolid",
            type: "Premium",
            priceINR: "₹38,000",
            priceUSD: "$412",

            tier: "standard",
        },
        {
            brand: "Nobel Active",
            type: "Premium Plus",
            priceINR: "₹45,000",
            priceUSD: "$488",

            tier: "premium",
        },
        {
            brand: "Straumann BLX",
            type: "Premium Plus",
            priceINR: "₹45,000",
            priceUSD: "$488",

            tier: "premium",
        },
        {
            brand: "Straumann TSX",
            type: "Ultra Premium",
            priceINR: "₹52,000",
            priceUSD: "$563",

            tier: "premium",
        },
        {
            brand: "Straumann TM",
            type: "Ultra Premium",
            priceINR: "₹58,000",
            priceUSD: "$628",

            tier: "premium",
        },
        {
            brand: "Straumann Ceramic",
            type: "Metal-Free",
            priceINR: "₹65,000",
            priceUSD: "$704",

            tier: "premium",
        },
        {
            brand: "Nobel Pearl",
            type: "Metal-Free",
            priceINR: "₹75,000",
            priceUSD: "$813",

            tier: "premium",
        },
    ],

    showAssessment: true,

    assessmentQuestions: [
        {
            question: "How many teeth are you currently missing?",
            options: [
                "None - I'm just exploring",
                "1-2 teeth",
                "3-5 teeth",
                "6 or more / Full arch",
            ],
        },
        {
            question: "How long have your teeth been missing?",
            options: [
                "Less than 6 months",
                "6-12 months",
                "1-3 years",
                "More than 3 years",
            ],
        },
        {
            question: "Are you currently wearing dentures?",
            options: [
                "No",
                "Yes, partial dentures",
                "Yes, full dentures",
                "Yes, but they're uncomfortable",
            ],
        },
        {
            question: "Do you have any gum disease?",
            options: [
                "No",
                "Mild",
                "Moderate",
                "Severe / Not sure",
            ],
        },
        {
            question: "Do you smoke?",
            options: [
                "No",
                "Occasionally",
                "Yes, regularly",
                "Former smoker",
            ],
        },
    ],

    whatIsIt: {
        title: "What Are Dental Implants?",
        description:
            "Dental implants are one option for tooth replacement worldwide, providing a permanent solution that mimics the natural structure of your teeth. At Zircon Dental, we've placed thousands of implants with a . A dental implant consists of three parts: a titanium post that's surgically placed into your jawbone, an abutment that connects the post to your new tooth, and a custom-crafted crown that looks and functions like your natural tooth.",

        parts: [
            {
                name: "Crown",
                description: "Custom porcelain tooth that looks natural",
            },
            {
                name: "Abutment",
                description: "Connects implant to the crown",
            },
            {
                name: "Implant",
                description: "Titanium post fused with jawbone",
            },
        ],
    },

    benefits: [
        {
            title: "Natural Appearance",
            description:
                "Implants look and feel like your own teeth, blending perfectly with your natural smile.",
            icon: "😁",
        },
        {
            title: "Preserves Jawbone",
            description:
                "Implants stimulate bone growth, preventing the bone loss that occurs with missing teeth.",
            icon: "🦴",
        },
        {
            title: "Improved Oral Health",
            description:
                "Unlike bridges, implants don't require reducing adjacent teeth, preserving your natural tooth structure.",
            icon: "🏥",
        },
        {
            title: "Long-Lasting Solution",
            description:
                "Implant maintenance and lifespan vary between individuals. A dentist can discuss follow-up care.",
            icon: "⏳",
        },
        {
            title: "Enhanced Comfort",
            description:
                "Implants eliminate the discomfort and embarrassment of removable dentures.",
            icon: "✨",
        },
        {
            title: "Restored Function",
            description:
                "Enjoy eating, speaking, and smiling with complete confidence and comfort.",
            icon: "💪",
        },
    ],
    solutions: [
        {
            title: "Single Tooth Implant",
            subtitle: "Replace one missing tooth with a custom crown",
            bestFor: "One missing tooth",
            price: "From ₹25,000",
            features: [
                "Individual implant crown",
                "Preserves adjacent teeth",
                "Natural look and feel",

            ],
        },
        {
            title: "Implant-Supported Bridge",
            subtitle: "Replace multiple missing teeth with a permanent bridge",
            bestFor: "Multiple adjacent missing teeth",
            price: "From ₹2,50,000",
            features: [
                "Replaces 3+ consecutive teeth",
                "More stable than traditional bridges",
                "Prevents bone loss",
                "Fixed permanent solution",
            ],
        },
        {
            title: "All-on-4 / All-on-6",
            subtitle: "Full arch replacement using 4 or 6 implants",
            bestFor: "Full arch or complete tooth loss",
            price: "From ₹4,50,000",
            popular: true,
            features: [
                "Complete smile restoration",
                "Temporary teeth for selected cases",
                "Fixed non-removable solution",
                "Temporary teeth for selected cases",
            ],
        },
        {
            title: "Implant-Retained Denture",
            subtitle: "Secure dentures with implant support",
            bestFor: "Patients with existing dentures",
            price: "From ₹2,00,000",
            features: [
                "Removable for cleaning",
                "Eliminates denture slippage",
                "Improved comfort and function",
                "Budget-friendly option",
            ],
        },
    ],

    process: [
        {
            title: "Comprehensive Consultation",
            duration: "60 minutes",
            description:
                "We begin with a thorough examination, including 3D CT scans, to assess your oral health and create a personalized treatment plan.",
        },
        {
            title: "Treatment Planning",
            duration: "Varies",
            description:
                "Our team designs your custom implant solution, selecting the ideal implant type, position, and restoration.",
        },
        {
            title: "Implant Placement",
            duration: "1-2 hours",
            description:
                "Using guided surgery technology, we precisely place the titanium implant into your jawbone.",
        },
        {
            title: "Healing & Osseointegration",
            duration: "3-6 months",
            description:
                "Your implant naturally fuses with your jawbone, creating a strong foundation.",
        },
        {
            title: "Custom Restoration",
            duration: "2-3 weeks",
            description:
                "We attach your custom-crafted crown, bridge, or denture, perfectly matched to your natural teeth.",
        },
        {
            title: "Aftercare & Maintenance",
            duration: "Ongoing",
            description:
                "Regular follow-ups to ensure your implant stays healthy for years to come.",
        },
    ],

    pricingPlans: [
        {
            name: "Single Tooth Implant",
            price: "₹1,50,000",
            unit: "per implant",
            features: [
                "Titanium implant",
                "Abutment & crown",

            ],
        },
        {
            name: "All-on-4 Implants",
            price: "₹4,50,000",
            unit: "per arch",
            popular: true,
            features: [
                "4 implants + full arch",

                "Temporary teeth for selected cases",
            ],
        },
        {
            name: "Full Mouth Implants",
            price: "₹8,00,000",
            unit: "both arches",
            features: [
                "Complete smile restoration",
                "Premium materials",
                "VIP aftercare",
            ],
        },
    ],

    beforeAfterCases: [],

    faqs: [
        {
            question: "Is dental implant surgery painful?",
            answer:
                "Implant surgery is performed under local anesthesia. Ask your dentist about expected discomfort and available options.",
        },
        {
            question: "How long do dental implants last?",
            answer:
                "Implant and crown lifespan varies between individuals. A dentist can discuss maintenance and follow-up care.",
        },
    ],

    whyChooseUs: "Treatment options and information are discussed following clinical assessment.",

    duration: "3-6 months total",

    recovery: "3-5 days initial",

    priceRange: "₹25,000 - ₹50,000 per implant",
};