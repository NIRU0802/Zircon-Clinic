export const SITE_CONFIG = {
  name: "Zircon Dental & Implant Studio",
  shortName: "Zircon Dental",
  tagline: "Where Smiles Meet Excellence",

  description:
    "Pune's premier dental implant clinic offering world-class treatments. Dental Implants, Smile Design, Root Canal, Orthodontics, Cosmetic Dentistry & more in Wakad, Pune.",

  phone: "+91 75586 97707",
  email: "Zircondental77@gmail.com",

  // Exactly as shown on the Google Business Profile. Keep identical everywhere.
  address:
    "Shop No. 72, Western High St, Opp. Phoenix Mall Road, Shankar Kalat Nagar, Wakad, Pimpri-Chinchwad, Maharashtra 411057",

  streetAddress:
    "Shop No. 72, Western High St, Opp. Phoenix Mall Road, Shankar Kalat Nagar",

  shortAddress: "Opp. Phoenix Mall, Wakad, Pune",

  city: "Pune",
  area: "Wakad",
  pincode: "411057",
  state: "Maharashtra",

  whatsapp: "917558697707",

  // Opens Google Maps
  googleMapsUrl: "https://maps.app.goo.gl/GDjxUeF31CDmJMYF9",

  // Google Business Profile ID (from the Google search link)
  googleCid: "17298049995189301349",

  // Embedded Google Map
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.3664537415275!2d73.75416581077242!3d18.602580182434046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9eeaa03471b%3A0xf00f04d25634b065!2sZircon%20Dental%20and%20Implant%20studio!5e0!3m2!1sen!2sin!4v1782825754304!5m2!1sen!2sin",

  coordinates: {
    latitude: 18.602580182434046,
    longitude: 73.75416581077242,
  },

  social: {
    instagram: "https://www.instagram.com/zircondental_pune",
    facebook: "https://www.facebook.com/Zircondentalandimplantstudio",
  },

  // Shown on the website
  workingHours: {
    weekdays: "10:00 AM - 22:00 PM",
    saturday: "10:00 AM - 22:00 PM",
    sunday: "10:00 AM - 22:00 PM",
  },

  // Same hours in machine-readable form (used by schema and llms files).
  // If you change workingHours above, change this too.
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "22:00",
    },
    { days: ["Saturday"], opens: "10:00", closes: "22:00" },
    { days: ["Sunday"], opens: "10:00", closes: "10:00" },
  ],
};

export const STATS = [
  { value: 10000, suffix: "+", label: "Happy Patients", icon: "😊" },
  { value: 10, suffix: "+", label: "Years Experience", icon: "🏆" },
  { value: 2500, suffix: "+", label: "Dental Implants", icon: "🦷" },
  { value: 99, suffix: "%", label: "Success Rate", icon: "⭐" },
];