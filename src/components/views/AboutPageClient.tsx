"use client";
import Image from "next/image";
import Layout from "@/components/layout/Layout";
import DoctorCard from "@/components/team/DoctorCard";
import DoctorExpertiseGrid from "@/components/team/DoctorExpertiseGrid";
import DoctorStatsGrid from "@/components/team/DoctorStatsGrid";
import HighlightCard from "@/components/ui/HighlightCard";
import { motion } from "framer-motion";
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  staggerItem,
} from "@/utils/animations";
import {
  FiAward,
  FiHeart,
  FiShield,
  FiUsers,
  FiArrowRight,
  FiCheck,
  FiTarget,
  FiEye,
  FiFlag,
  FiTrendingUp,
  FiCpu,
  FiHome,
  FiZap,
  FiSmile,
} from "react-icons/fi";
import GradientButton from "@/components/ui/GradientButton";
import { SITE_CONFIG, STATS } from "@/utils/constants";
import { doctors } from "@/data/doctors";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function AboutPage() {
  const { ref: statsRef, inView: statsInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const values = [
    {
      icon: FiHeart,
      title: "Patient First",
      description:
        "Treatment options are discussed with patients based on clinical assessment.",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: FiShield,
      title: "Safety & Quality",
      description:
        "Treatment options are discussed with patients following clinical assessment.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: FiAward,
      title: "Excellence",
      description:
        "The clinic offers a range of dental treatments in Wakad, Pune.",
      color: "from-gold-500 to-amber-500",
    },
    {
      icon: FiUsers,
      title: "Transparency",
      description:
        "Honest consultations, clear pricing, no hidden costs. We explain everything before we begin.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const milestones = [
    {
      year: "2009",
      title: "Clinic Founded",
      description:
        "Zircon Dental & Implant Studio is located in Wakad, Pune.",
      icon: FiFlag,
    },
    {
      year: "2012",
      title: "Dental Services",
      description:
        "The clinic offers dental implant treatment and other dental services.",
      icon: FiTrendingUp,
    },
    {
      year: "2015",
      title: "Advanced Technology",
      description:
        "Clinic information and available services can be confirmed directly.",
      icon: FiCpu,
    },
    {
      year: "2018",
      title: "New Facility",
      description:
        "The clinic is located in Wakad, opposite Phoenix Mall Road.",
      icon: FiHome,
    },
    {
      year: "2021",
      title: "All-on-4 Launch",
      description:
        "Treatment options are discussed following clinical assessment.",
      icon: FiZap,
    },
    {
      year: "2025",
      title: "Digital Smile Design Suite",
      description:
        "The clinic offers cosmetic dental services.",
      icon: FiEye,
    },
    {
      year: "",
      title: "",
      description: "",
      icon: FiSmile,
    },
  ];

  const facilities = [
    {
      title: "3D CBCT Scanner",
      desc: "Advanced 3D imaging for precise diagnosis and implant planning.",
      icon: "🔬",
    },
    {
      title: "CAD/CAM Lab",
      desc: "Ask the clinic about available crown and bridge services.",
      icon: "💻",
    },
    {
      title: "Sterilization Suite",
      desc: "Ask the clinic for details about sterilization procedures.",
      icon: "🧪",
    },
    {
      title: "Implant Surgery Room",
      desc: "Dedicated surgical suite with advanced equipment and monitoring.",
      icon: "🏥",
    },
    {
      title: "Laser Dentistry",
      desc: "Ask the clinic about available laser dentistry services.",
      icon: "⚡",
    },
    {
      title: "Digital X-Ray",
      desc: "Digital radiography may be used as part of clinical assessment.",
      icon: "📸",
    },
    {
      title: "Comfortable Lounges",
      desc: "Relaxing waiting areas with refreshments and entertainment.",
      icon: "🛋️",
    },
    {
      title: "Kids Play Zone",
      desc: "Child-friendly area to make dental visits fun for little ones.",
      icon: "🎈",
    },
  ];

  return (
    <Layout>
      {/* ================================
          SECTION 1: HERO BANNER
      ================================ */}
      <section className="relative pt-32 pb-20 bg-dark-950 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2000"
            alt="About Us"
            fill
            sizes="100vw"
            className="object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950/60 to-dark-950" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="blur-blob w-[400px] h-[400px] bg-primary-500/10 -top-32 -right-32" />
          <div className="blur-blob w-[300px] h-[300px] bg-gold-500/5 bottom-0 -left-32" />
        </div>

        <div className="container-custom relative text-center">
          <motion.span
            className="inline-flex items-center gap-2 text-gold-400 text-sm font-semibold tracking-[0.25em] uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="w-8 h-px bg-gold-400" />
            About Us
            <span className="w-8 h-px bg-gold-400" />
          </motion.span>
          <motion.h1
            className="heading-xl text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Where <span className="text-gradient">Smiles</span> Meet{" "}
            <span className="text-gold-400">Excellence</span>
          </motion.h1>
          <motion.p
            className="text-gray-400 max-w-2xl mx-auto text-lg font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
              Zircon Dental & Implant Studio is a dental clinic in Wakad,
              Pune, offering a range of dental treatments.
          </motion.p>

          {/* Quick nav to sections */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {["Our Story", "Our Team", "Infrastructure", "Milestones"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all"
                >
                  {item}
                </a>
              )
            )}
          </motion.div>
        </div>
      </section>

      {/* ================================
          SECTION 2: OUR STORY
      ================================ */}
      <section id="our-story" className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-premium-lg aspect-[4/5]">
                  <Image
                    src="https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=800"
                    alt="Zircon Dental Clinic Wakad"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                {/* Decorative */}
                <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-primary-200 rounded-2xl -z-10" />
                <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-gold-100 rounded-full -z-10 blur-sm" />
              </div>
            </motion.div>

            {/* Content Side */}
            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.25em] uppercase text-primary-500 mb-4">
                <span className="w-8 h-px bg-primary-500" />
                Our Story
              </span>
              <h2 className="heading-lg text-dark-900 mb-6">
                Zircon Dental & Implant Studio
              </h2>
              <p className="subtitle mb-6">
                {SITE_CONFIG.name} is located in Wakad, Pune.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Located opposite Phoenix Mall Road, the clinic offers dental
                implants, root canal treatment, orthodontics, cosmetic
                dentistry and other dental services.
              </p>

              {/* Mission & Vision */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="p-5 bg-primary-50 rounded-xl border border-primary-100">
                  <div className="w-10 h-10 rounded-lg bg-primary-500 flex items-center justify-center mb-3">
                    <FiTarget className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-bold text-dark-900 mb-1 text-sm">
                    Our Mission
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    To provide dental services to patients in Wakad, Pune.
                  </p>
                </div>
                <div className="p-5 bg-gold-50 rounded-xl border border-gold-200">
                  <div className="w-10 h-10 rounded-lg bg-gold-500 flex items-center justify-center mb-3">
                    <FiEye className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-bold text-dark-900 mb-1 text-sm">
                    Our Vision
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    To provide dental services to patients in Wakad, Pune.
                  </p>
                </div>
              </div>

              <GradientButton
                href="/contact"
                variant="primary"
                icon={<FiArrowRight />}
              >
                Book Consultation
              </GradientButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================
          SECTION 3: STATS COUNTER
      ================================ */}
      <section
        ref={statsRef}
        className="py-20 bg-dark-950 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2000"
            alt="Stats"
            fill
            sizes="100vw"
            className="object-cover opacity-5"
          />
        </div>
        <div className="container-custom relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="text-3xl mb-3 block">{stat.icon}</span>
                <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                  {statsInView ? (
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      separator=","
                      suffix={stat.suffix}
                    />
                  ) : (
                    `0${stat.suffix}`
                  )}
                </div>
                <p className="text-sm text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================
          SECTION 4: OUR VALUES
      ================================ */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.25em] uppercase text-primary-500 mb-4">
              <span className="w-8 h-px bg-primary-500" />
              Our Values
              <span className="w-8 h-px bg-primary-500" />
            </span>
            <h2 className="heading-lg text-dark-900">
              What We <span className="text-gradient">Stand For</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-premium transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-transparent group"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}
                >
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-heading font-bold text-dark-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-500">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================
    SECTION 5: OUR TEAM (SIDE BY SIDE)
================================ */}
      <section id="our-team" className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.25em] uppercase text-primary-500 mb-4">
              <span className="w-8 h-px bg-primary-500" />
              Meet Our Team
              <span className="w-8 h-px bg-primary-500" />
            </span>
            <h2 className="heading-lg text-dark-900">
              Experts Behind Your <span className="text-gradient">Perfect Smile</span>
            </h2>
            <p className="subtitle max-w-2xl mx-auto mt-4">
              Meet the dental professionals at Zircon Dental & Implant Studio.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* ---------- DOCTOR 1 ---------- */}
            <motion.div variants={staggerItem}>
              <DoctorCard
                doctor={{
                  ...doctors[0],
                  image: "/images/doctors/dr-manoj-anarase.webp",
                }}
                roleLabel="Chief Dental Surgeon & Head Dentist"
                accent="primary"
                expertise={["Dental Implants", "Full Mouth Rehab", "All-on-4", "Bone Grafting"]}
                highlights={[]}
                memberships={[]}
                languages={["English", "Hindi", "Marathi"]}
              >
                <div>
                  <h4 className="mb-2 text-base font-bold">Professional Summary</h4>
                  <p className="text-sm text-gray-600 leading-6 line-clamp-3">
                    {doctors[0].description}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3 text-base font-bold">Areas of Expertise</h4>
                  <DoctorExpertiseGrid
                    accent="primary"
                    items={["Dental Implants", "Full Mouth Rehab", "All-on-4", "Bone Grafting"]}
                  />
                </div>

              </DoctorCard>
            </motion.div>

            {/* ---------- DOCTOR 2 ---------- */}
            <motion.div variants={staggerItem}>
              <DoctorCard
                doctor={{
                  ...doctors[1],
                  image: "/images/doctors/dr-akansha-lakde.webp",
                }}
                roleLabel="Dental Surgeon & Cosmetic Dentist"
                accent="gold"
                expertise={["Smile Design", "Crowns & Bridges", "Veneers", "CAD/CAM Dentistry"]}
                highlights={[]}
                memberships={[]}
                languages={["English", "Hindi", "Marathi"]}
              >
                <div>
                  <h4 className="mb-2 text-base font-bold">Professional Summary</h4>
                  <p className="text-sm text-gray-600 leading-6 line-clamp-3">
                    {doctors[1].description}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3 text-base font-bold">Areas of Expertise</h4>
                  <DoctorExpertiseGrid
                    accent="gold"
                    items={["Smile Design", "Crowns & Bridges", "Veneers", "CAD/CAM Dentistry"]}
                  />
                </div>

              </DoctorCard>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================================
    SECTION 6: INFRASTRUCTURE
================================ */}
      <section id="infrastructure" className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.25em] uppercase text-primary-500 mb-4">
              <span className="w-8 h-px bg-primary-500" />
              Our Facility
              <span className="w-8 h-px bg-primary-500" />
            </span>
            <h2 className="heading-lg text-dark-900">
              Clinic{" "}
              <span className="text-gradient">Facilities</span>
            </h2>
            <p className="subtitle max-w-2xl mx-auto mt-4">
              Dental clinic facilities at Wakad, Pune.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {facilities.map((item, i) => (
              <motion.div key={i} variants={staggerItem}>
                <div className="p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-premium transition-all duration-500 hover:-translate-y-2 text-center h-full border border-gray-100 hover:border-transparent group">
                  <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  <h3 className="text-base font-heading font-bold text-dark-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Clinic Photo Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=400",
              "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=400",
              "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=400",
              "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400",
            ].map((src, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="relative aspect-square rounded-2xl overflow-hidden group"
              >
                <Image
                  src={src}
                  alt={`Clinic Photo ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================
          SECTION 8: CTA
      ================================ */}
      <section className="py-20 bg-dark-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blur-blob w-[400px] h-[400px] bg-primary-500/10 top-0 right-0" />
          <div className="blur-blob w-[300px] h-[300px] bg-gold-500/5 bottom-0 left-0" />
        </div>
        <div className="container-custom relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-gold-400 text-sm font-semibold tracking-[0.25em] uppercase mb-6">
              <span className="w-8 h-px bg-gold-400" />
              Visit Us
              <span className="w-8 h-px bg-gold-400" />
            </span>
            <h2 className="heading-lg text-white mb-6">
              Experience the{" "}
              <span className="text-gold-400">Zircon Dental</span>{" "}
              Difference
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8 font-light">
              Visit our clinic in Wakad, Pune to discuss your dental care.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <GradientButton
                href="/contact"
                variant="gold"
                size="lg"
                icon={<FiArrowRight />}
              >
                Book Consultation
              </GradientButton>
              <GradientButton href="/treatments" variant="outline" size="lg">
                View Treatments
              </GradientButton>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
