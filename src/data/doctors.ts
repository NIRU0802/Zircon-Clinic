import { Doctor } from "@/types";

// ===================== BASIC DOCTOR LIST =====================
export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Manoj Kumar Anarase",
    qualification: "",
    specialization: "Chief Dental Surgeon & Head Dentist",
    image: "/images/doctors/dr-manoj-anarase.webp",
    description:
      "Dr. Manoj Kumar Anarase is the Chief Dental Surgeon and Head Dentist at Zircon Dental & Implant Studio, Wakad, Pune. Known for his precision and patient-centric approach, he specializes in Full Mouth Rehabilitation, restoring complete smiles with advanced implant protocols and digital dentistry. He is also skilled in Dental Implants, Single-Visit Root Canal Treatment, Laser Dentistry, and Crown & Bridge Prosthodontics. His philosophy is simple: ",
  },
  {
    id: "2",
    name: "Dr. Aakanksha Lakde-Anarase",
    qualification: "",
    specialization: "Dental Surgeon & Cosmetic Dentist",
    image: "/images/doctors/dr-akansha-lakde.webp",
    description:
      "Dr. Aakanksha Lakde-Anarase is a dedicated Dental Surgeon and Cosmetic Dentist committed to creating healthy, confident, and beautiful smiles. With a gentle and patient-focused approach, she combines clinical expertise with an eye for aesthetics to deliver personalised dental care and natural-looking smile transformations. Her focus is on making every patient feel comfortable while providing precise, modern, and aesthetically driven dental treatment.",
  },
];

// ===================== DETAILED DOCTOR INFO =====================
export const doctorDetailedInfo = {
  doctor1: {
    name: "Dr. Manoj Kumar Anarase",
    title: "Chief Dental Surgeon & Head Dentist",
    image: "/images/doctors/dr-manoj-anarase.webp",
    bio:
      "Dr. Manoj Kumar Anarase is the Chief Dental Surgeon and Head Dentist at Zircon Dental & Implant Studio, Wakad, Pune. Known for his precision and patient-centric approach, he specializes in Full Mouth Rehabilitation, restoring complete smiles with advanced implant protocols and digital dentistry. He is also skilled in Dental Implants, Single-Visit Root Canal Treatment, Laser Dentistry, and Crown & Bridge Prosthodontics. His philosophy is simple: ",
    education: [],
    specializations: [
      "Full Mouth Rehabilitation",
      "Dental Implants",
      "Immediate Loading Implants",
      "Single Visit Root Canal Treatment",
      "Laser Dentistry",
      "Complete Dentures",
      "Crown & Bridge Prosthodontics",
      "Smile Rehabilitation",
      "Comprehensive Restorative Dentistry",
      "Digital Dentistry",
    ],
  },

  doctor2: {
    name: "Dr. Aakanksha Lakde-Anarase",
    title: "Dental Surgeon & Cosmetic Dentist",
    image: "/images/doctors/dr-akansha-lakde.webp",
    bio:
      "Dr. Aakanksha Lakde-Anarase is a dedicated Dental Surgeon and Cosmetic Dentist committed to creating healthy, confident, and beautiful smiles. With a gentle and patient-focused approach, she combines clinical expertise with an eye for aesthetics to deliver personalised dental care and natural-looking smile transformations. Her focus is on making every patient feel comfortable while providing precise, modern, and aesthetically driven dental treatment.",
    education: [],
    specializations: [
      "Cosmetic Dentistry",
      "Smile Design",
      "Aesthetic Dentistry",
      "Dental Implants",
      "Full Mouth Rehabilitation",
      "Oral & Maxillofacial Surgery",
    ],
  },
};
