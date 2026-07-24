"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { FlaskConical, Building2, ShieldCheck, CreditCard, BadgeCheck, MapPin, Award, Target, CheckCircle, Star, Crown, LucideIcon, TrendingUp, HeartHandshake, ServerCog, MonitorCog, Eye, Image as ImageIcon } from "lucide-react";
import milestonesData from "@/data/milestones.json";

type MilestoneIcon = "Target" | "Award" | "CheckCircle" | "MapPin" | "Star" | "Crown";
type MilestoneTheme = "blue" | "orange";

interface MilestoneData {
  year: string;
  title: string;
  description: string;
  points: string[];
  icon: MilestoneIcon;
  theme: MilestoneTheme;
}

const ICON_MAP: Record<MilestoneIcon, LucideIcon> = {
  Target,
  Award,
  CheckCircle,
  MapPin,
  Star,
  Crown,
};

const MILESTONES: MilestoneData[] = milestonesData as MilestoneData[];

const highlights = [
  {
    icon: CreditCard,
    label: "CIN (CORPORATE IDENTITY NUMBER)",
    value: "U71200WB2023PTC262957",
    sub: "Incorporated on 20.06.2023 under Companies Act, 2013",
  },
  {
    icon: CreditCard,
    label: "PAN (PERMANENT ACCOUNT NUMBER)",
    value: "AAECO0911B",
    sub: "Permanent Account Number",
  },
  {
    icon: CreditCard,
    label: "TAN (TAX DEDUCTION AND COLLECTION ACCOUNT NUMBER)",
    value: "CALO06226D",
    sub: "Tax Deduction & Collection Account No.",
  },
  {
    icon: ShieldCheck,
    label: "UDYAM REG. NO.",
    value: "UDYAM-WB-100080645",
    sub: "MSME REGISTERED COMPANY",
  },
  {
    icon: Building2,
    label: "ESI CODE NO.",
    value: "41001080680000999",
    sub: "ESI insured company",
  },
  {
    icon: Building2,
    label: "EPF CODE NO.",
    value: "WBCAL2968088000",
    sub: "EPF insured company",
  },
];

const gstDetails = [
  { state: "West Bengal", gst: "19AAECO0911B1ZZ" },
  { state: "Jharkhand", gst: "20AAECO0911B1ZG" },
  { state: "Odisha", gst: "21AAECO0911B1ZE" },
];

const TEAM_IMAGES = [
  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1778339110/T3_lly4po.jpg",
  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1778339110/T4_jsaj7y.jpg",
  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1778339109/T2_ptxc7g.jpg",
  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1778339108/T1_pfcuu9.jpg",
];

function AchievementImageCard({ images, title }: { images: string[]; title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length, nextSlide]);

  return (
    <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden relative shadow-md border border-slate-100 bg-slate-50 select-none touch-pan-y">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          drag={images.length > 1 ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, { offset, velocity }) => {
            const swipe = Math.abs(offset.x) * velocity.x;
            if (swipe < -100 || offset.x < -50) {
              nextSlide();
            } else if (swipe > 100 || offset.x > 50) {
              prevSlide();
            }
          }}
          className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
        >
          <Image
            src={images[currentIndex]}
            alt={`${title} slide ${currentIndex + 1}`}
            fill
            className="object-contain p-2 pointer-events-none"
            sizes="(max-width: 1024px) 100vw, 38vw"
            unoptimized
            priority={currentIndex === 0}
          />
        </motion.div>
      </AnimatePresence>

      {/* Progress Bar Only */}
      {images.length > 1 && (
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/10 z-20 overflow-hidden">
          <motion.div
            key={currentIndex}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 4, ease: 'linear' }}
            className="h-full bg-gradient-to-r from-[#FF6700] to-amber-400 shadow-[0_0_8px_#FF6700]"
          />
        </div>
      )}
    </div>
  );
}




export default function LaboratoryDetailsPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TEAM_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % TEAM_IMAGES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + TEAM_IMAGES.length) % TEAM_IMAGES.length);

  return (
    <div className="w-full bg-[#EFF6FF] min-h-screen pb-24 font-montserrat">
      {/* Hero */}
      <div className="bg-[#1E1B5C] w-full pt-16 pb-28 px-4 md:px-12 relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#EFF6FF] to-transparent z-10" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF6700]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-[-80px] w-64 h-64 bg-white/5 rounded-full blur-[60px] pointer-events-none" />

        <div className="max-w-[1450px] mx-auto flex flex-col items-center relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-16 h-16 rounded-2xl bg-[#FF6700]/20 border border-[#FF6700]/30 flex items-center justify-center mb-6"
          >
            <FlaskConical size={32} className="text-[#FF6700]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white font-black text-[32px] md:text-[52px] font-oswald tracking-tight uppercase leading-[1.1] mb-4"
          >
            Laboratory <span className="text-[#FF6700]">Details</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/70 text-sm md:text-base max-w-2xl leading-relaxed italic"
          >
            Where Accuracy is our goal, Quality is in our soul, Safety is our priority and Satisfaction is our guarantee.
          </motion.p>
        </div>
      </div>

      <div className="max-w-[1450px] mx-auto px-4 md:px-12 mt-[-60px] relative z-30">

        {/* Intro Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl border-t-4 border-[#FF6700] p-8 md:p-12 mb-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#FF6700]/10 flex items-center justify-center shrink-0">
              <FlaskConical size={20} className="text-[#FF6700]" />
            </div>
            <h2 className="text-[#1E1B5C] font-oswald font-black text-2xl md:text-3xl uppercase tracking-tight">
              Welcome to OMEGALAB
            </h2>
          </div>
          <div className="space-y-5 text-slate-600 leading-[1.9] text-[15px] md:text-[16px]">
            <p>
              <strong className="text-[#1E1B5C]">OMEGALAB TESTING SERVICES PVT LTD</strong> was established in the year <strong className="text-[#FF6700]">1999</strong> by our CEO, <strong className="text-[#1E1B5C]">Mr. A.K. Das</strong> (ex-faculty of Jadavpur University). Initially, it was named as <em>Omega Consultant Services</em>, an ISO 9001 certified company. In the year <strong className="text-[#FF6700]">2012</strong>, we got our first NABL accreditation for Physical and Chemical testing. OMEGALAB has covered a long journey of <strong className="text-[#FF6700]">25 years</strong>, and in the year 2026 we became a pioneer in the construction material testing field in Eastern India, with <strong className="text-[#1E1B5C]">five NABL accredited laboratories</strong>, above <strong className="text-[#1E1B5C]">120 team members</strong>, and above <strong className="text-[#1E1B5C]">900 NABL accredited test parameters</strong>.
            </p>
            <p>
              <strong className="text-[#1E1B5C]">OMEGALAB TESTING SERVICES PRIVATE LIMITED</strong> is incorporated on <strong className="text-[#1E1B5C]">20.06.2023</strong> under the Companies Act 2013 (18 of 2013). Currently, the laboratory is working in multiple locations, of which <strong className="text-[#FF6700]">5 are already NABL accredited</strong>.
            </p>
          </div>
        </motion.div>

        {/* Key Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] group-hover:bg-[#FF6700]/10 flex items-center justify-center mb-4 transition-colors">
                <item.icon size={20} className="text-[#1E1B5C] group-hover:text-[#FF6700] transition-colors" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">{item.label}</div>
              <div className="text-[#1E1B5C] font-black text-[15px] md:text-[17px] font-oswald mb-1 break-all">{item.value}</div>
              <div className="text-[12px] text-slate-400">{item.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* GST Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl border border-slate-100 shadow-xl p-8 md:p-10 mb-10"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#1E1B5C]/10 flex items-center justify-center shrink-0">
              <MapPin size={20} className="text-[#1E1B5C]" />
            </div>
            <h2 className="text-[#1E1B5C] font-oswald font-black text-2xl uppercase tracking-tight">
              GST Registrations
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {gstDetails.map((g, i) => (
              <div
                key={i}
                className="rounded-2xl border-2 border-[#1E1B5C]/10 bg-[#EFF6FF] p-5 hover:border-[#FF6700] hover:shadow-md transition-all duration-300"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">{g.state}</div>
                <div className="text-[#1E1B5C] font-black text-[15px] font-mono tracking-wider">{g.gst}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          id="achievements"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl border-t-4 border-[#FF6700] p-6 md:p-12 mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#FF6700]/10 flex items-center justify-center shrink-0">
              <Award size={20} className="text-[#FF6700]" />
            </div>
            <h2 className="text-[#1E1B5C] font-oswald font-black text-2xl md:text-3xl uppercase tracking-tight">
              Our Achievements
            </h2>
          </div>

          <div className="mb-16 bg-slate-50 border border-slate-100 p-6 md:p-8 rounded-2xl">
            <p className="font-semibold text-[#1E1B5C] text-[16px] md:text-[18px] italic leading-relaxed text-center md:text-left">
              We believe that, &ldquo;The achievements of an organization are the results of the combined efforts of each individuals&rdquo;. Successful execution of strategic goals, reflects its operational efficiency.
            </p>
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {[
              {
                title: "FINANCIAL GROWTH MILESTONE OF LAST 10 YEARS",
                description: "Breaking the 100M barrier.",
                icon: TrendingUp,
                image: "https://res.cloudinary.com/de4cnpfm1/image/upload/v1781160214/financialgrowth_tfkr1h.jpg"
              },
              {
                title: "CUSTOMER SATISFACTION",
                description: "Maintaining >95% CSI & long term client loyalty.",
                icon: HeartHandshake,
                image: "https://res.cloudinary.com/de4cnpfm1/image/upload/v1781160212/customer_satisfaction_yvmjyq.png"
              },
              {
                title: "LIMS SYSTEM",
                description: "Implemented Laboratory Information Management System (LIMS) to speed up the work.",
                icon: ServerCog,
                image: "https://res.cloudinary.com/de4cnpfm1/image/upload/v1781251290/lims_zyabwd.png"
              },
              {
                title: "COMPLIANCE",
                description: "Following the implemented system as per ISO/IEC 17025: 2017 & transforming the framework as per the market requirement.",
                icon: ShieldCheck,
                image: "https://res.cloudinary.com/de4cnpfm1/image/upload/v1784614029/2_trtu93.jpg"
              },
              {
                title: "Using software based equipment",
                description: "Laboratory have different software based equipment including Spectrophotometer, CMOD, CTM, UTM etc.",
                icon: MonitorCog,
                images: [
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1784874552/_MG_0204_nu3wpp.jpg",
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1784874550/DSC07997_lvhol9.jpg",
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1784874548/DSC07995_xey3jk.jpg",
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1784874547/_MG_0200_ah5ikn.jpg"
                ]
              },
              {
                title: "Achieved multiple approvals & Recommendation from different Government & Private sector",
                description: "Laboratory works for different sectors.",
                icon: Award,
                images: [
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1781079563/railmetro1_esjtkv.jpg",
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1781079564/airport_xgipgf.jpg",
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1781079563/bridge_qqxbag.jpg",
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1781079565/powerplant_lkmmke.jpg",
                  "https://res.cloudinary.com/de4cnpfm1/image/upload/v1781079563/other_gvzmgt.jpg"
                ]
              },
              {
                title: "Witness Facility",
                description: "“Allowing Laboratory test witness program as required by client.” / “Provide Test witness facility for both permanent facility and site facility”",
                icon: Eye,
                image: "https://res.cloudinary.com/de4cnpfm1/image/upload/v1784875236/_MG_0280_1_p5falr.jpg"
              }
            ].map((item, idx) => {
              const isEven = idx % 2 === 0;
              const IconComp = item.icon;
              return (
                <div key={idx} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center justify-between`}>
                  {/* Image/Placeholder/Slideshow */}
                  <div className="w-full lg:w-[38%] max-w-md">
                    {'images' in item && item.images && item.images.length > 0 ? (
                      <AchievementImageCard images={item.images} title={item.title} />
                    ) : 'image' in item && item.image ? (
                      <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden relative shadow-md border border-slate-100 bg-slate-50">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-contain p-2"
                          sizes="(max-width: 1024px) 100vw, 38vw"
                        />
                      </div>
                    ) : (
                      <div className="w-full aspect-[4/3] rounded-3xl bg-gradient-to-br from-slate-50 to-slate-200 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 text-slate-400 relative overflow-hidden shadow-inner">
                        <ImageIcon size={48} className="mb-4 opacity-20 text-[#1E1B5C]" />
                        <span className="font-bold uppercase tracking-wider text-xs md:text-sm z-10 text-[#1E1B5C]/40">Photograph Space for</span>
                        <span className="font-black text-center px-4 mt-1 uppercase tracking-tight text-[10px] md:text-xs text-[#FF6700]/60 line-clamp-2">{item.title}</span>
                      </div>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="w-full lg:w-[58%] flex flex-col gap-4 text-center lg:text-left items-center lg:items-start">
                    <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] text-[#1E1B5C] flex items-center justify-center mb-2 shadow-sm border border-slate-100">
                      <IconComp size={32} />
                    </div>
                    <h3 className="font-black text-2xl md:text-3xl text-[#1E1B5C] font-oswald uppercase tracking-tight leading-tight">
                      {item.title}
                    </h3>
                    <div className="w-12 h-1.5 bg-[#FF6700] rounded-full my-2" />
                    <p className="text-slate-500 text-[15px] md:text-[17px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Animated Timeline Section */}
        <div className="max-w-full mx-auto mt-20 mb-10 relative" ref={containerRef}>
          <div className="text-center mb-14 relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-black text-[32px] md:text-[40px] text-[#1E1B5C] font-oswald tracking-tight uppercase"
            >
              Journey of <span className="text-[#FF6700]">Excellence</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-24 h-1.5 bg-[#FF6700] mx-auto mt-6 mb-4 origin-left"
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-slate-500 max-w-xl mx-auto text-[15px]"
            >
              Tracing the key milestones that shaped Omegalab into a leading name in testing and calibration.
            </motion.p>
          </div>

          {/* ─── DESKTOP TIMELINE ─── */}
          <div className="hidden lg:block">

            {/* Top row — even cards (0, 2, 4) */}
            <div className="grid grid-cols-8 gap-0">
              {MILESTONES.map((milestone, idx) => {
                const IconComp = ICON_MAP[milestone.icon];
                const isBlue = milestone.theme === "blue";
                if (idx % 2 !== 0) return <div key={idx} />;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: -40, scale: 0.92 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-1 rounded-xl border border-slate-100 bg-white shadow-sm p-3 pt-6 pb-4 text-left group hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Header pill */}
                    <div className="absolute -top-3.5 left-2 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-white shadow-sm text-[8px] font-bold uppercase tracking-wider font-oswald bg-gradient-to-r from-sky-400 to-[#1E1B5C] max-w-[95%]">
                      <div className="w-4 h-4 rounded-full bg-white text-[#1E1B5C] flex items-center justify-center shrink-0">
                        <IconComp size={9} />
                      </div>
                      <span>{milestone.title}</span>
                    </div>
                    <div className="font-black text-xl font-oswald text-sky-500 mb-1">{milestone.year}</div>
                    <ul className="space-y-1 text-[10px] text-slate-500 list-disc pl-3">
                      {milestone.points.map((p, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: idx * 0.1 + i * 0.08 + 0.25 }}
                          className="leading-snug"
                        >{p}</motion.li>
                      ))}
                    </ul>
                    {/* Bottom accent bar */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 + 0.4 }}
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-sky-400 to-[#1E1B5C] rounded-full origin-left"
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Spine row */}
            <div className="relative grid grid-cols-8 gap-0 h-16 my-1">
              {/* Animated horizontal line */}
              <div className="absolute top-1/2 left-8 right-8 h-[4px] bg-slate-200 -translate-y-1/2 rounded-full overflow-hidden z-0">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-sky-400 via-slate-300 to-orange-400 rounded-full"
                />
              </div>
              {MILESTONES.map((milestone, idx) => {
                const isBlue = milestone.theme === "blue";
                const stepNumber = String(idx + 1).padStart(2, '0');
                return (
                  <div key={idx} className="relative flex flex-col items-center justify-center h-full z-10">
                    {/* Vertical tick up (even) */}
                    {idx % 2 === 0 && (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: idx * 0.1 + 0.5 }}
                        className="absolute bottom-1/2 w-[2px] h-[calc(50%-16px)] bg-slate-300 origin-bottom"
                      />
                    )}
                    {/* Vertical tick down (odd) */}
                    {idx % 2 !== 0 && (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: idx * 0.1 + 0.5 }}
                        className="absolute top-1/2 w-[2px] h-[calc(50%-16px)] bg-slate-300 origin-top"
                      />
                    )}
                    {/* Step node */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.12 + 0.3, type: "spring", stiffness: 200 }}
                      className={`relative w-10 h-10 rounded-full border-4 border-white text-white font-bold text-xs shadow-lg z-10 flex items-center justify-center
                        ${ isBlue ? "bg-sky-400" : "bg-[#FF6700]" }
                      `}
                    >
                      {stepNumber}
                      {/* Ripple ring */}
                      <motion.span
                        initial={{ scale: 1, opacity: 0.5 }}
                        whileInView={{ scale: 2.2, opacity: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: idx * 0.12 + 0.6, ease: "easeOut" }}
                        className={`absolute inset-0 rounded-full ${ isBlue ? "bg-sky-400" : "bg-[#FF6700]" }`}
                      />
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {/* Bottom row — odd cards (1, 3, 5) */}
            <div className="grid grid-cols-8 gap-0">
              {MILESTONES.map((milestone, idx) => {
                const IconComp = ICON_MAP[milestone.icon];
                if (idx % 2 !== 1) return <div key={idx} />;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 40, scale: 0.92 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-1 rounded-xl border border-slate-100 bg-white shadow-sm p-3 pb-6 pt-4 text-left group hover:shadow-lg hover:translate-y-1 transition-all duration-300"
                  >
                    {/* Top accent bar */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 + 0.4 }}
                      className="absolute top-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#FF6700] to-red-500 rounded-full origin-left"
                    />
                    <div className="font-black text-xl font-oswald text-[#FF6700] mb-1">{milestone.year}</div>
                    <ul className="space-y-1 text-[10px] text-slate-500 list-disc pl-3">
                      {milestone.points.map((p, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: idx * 0.1 + i * 0.08 + 0.25 }}
                          className="leading-snug"
                        >{p}</motion.li>
                      ))}
                    </ul>
                    {/* Bottom pill */}
                    <div className="absolute -bottom-3.5 left-2 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-white shadow-md text-[8px] font-bold uppercase tracking-wider font-oswald bg-gradient-to-r from-[#FF6700] to-red-500 max-w-[95%]">
                      <div className="w-4 h-4 rounded-full bg-white text-[#FF6700] flex items-center justify-center shrink-0">
                        <IconComp size={9} />
                      </div>
                      <span>{milestone.title}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ─── MOBILE / TABLET VERTICAL TIMELINE ─── */}
          <div className="lg:hidden relative">
            {/* Animated vertical line */}
            <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-slate-200 rounded-full">
              <motion.div
                className="w-full bg-gradient-to-b from-sky-400 via-[#FF6700] to-red-500 rounded-full origin-top"
                style={{ height: lineHeight }}
              />
            </div>

            <div className="flex flex-col gap-10 relative z-10 py-10">
              {MILESTONES.map((milestone, idx) => {
                const IconComp = ICON_MAP[milestone.icon];
                const isBlue = milestone.theme === "blue";
                const stepNumber = String(idx + 1).padStart(2, '0');
                const isLeft = idx % 2 === 0;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="pl-14 md:pl-0 md:flex md:items-start md:gap-8"
                  >
                    <div className="md:w-1/2 md:flex md:justify-end">
                      <div className="w-full max-w-sm rounded-2xl border border-slate-100 bg-white shadow-md p-5 pt-8 relative group hover:shadow-xl transition-all duration-300">
                        {/* Pill */}
                        <div className={`absolute -top-4 left-5 px-3 py-1 rounded-full flex items-center gap-1.5 text-white text-[10px] font-bold uppercase tracking-wider font-oswald shadow-md
                          ${ isBlue ? "bg-gradient-to-r from-sky-400 to-[#1E1B5C]" : "bg-gradient-to-r from-[#FF6700] to-red-500" }
                        `}>
                          <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                            <IconComp size={10} className={isBlue ? "text-[#1E1B5C]" : "text-[#FF6700]"} />
                          </div>
                          {milestone.title}
                        </div>
                        <div className={`font-black text-3xl font-oswald mb-1 ${ isBlue ? "text-sky-500" : "text-[#FF6700]" }`}>
                          {milestone.year}
                        </div>
                        <p className="text-[13px] text-slate-600 leading-relaxed mb-3">{milestone.description}</p>
                        <ul className="space-y-1.5 text-xs text-slate-500 list-disc pl-4">
                          {milestone.points.map((p, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -8 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3, delay: i * 0.07 + 0.2 }}
                            >{p}</motion.li>
                          ))}
                        </ul>
                        {/* Animated accent bar */}
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.3 }}
                          className={`absolute bottom-0 left-4 right-4 h-[3px] rounded-full origin-left ${ isBlue ? "bg-gradient-to-r from-sky-400 to-[#1E1B5C]" : "bg-gradient-to-r from-[#FF6700] to-red-500" }`}
                        />
                      </div>
                    </div>

                    {/* Step node */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.1, type: "spring", stiffness: 220 }}
                      className="absolute left-[8px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-white border-4 border-[#EFF6FF] shadow-lg flex items-center justify-center z-20"
                    >
                      <div className={`w-full h-full rounded-full flex items-center justify-center text-white text-[10px] font-bold ${ isBlue ? "bg-sky-400" : "bg-[#FF6700]" }`}>
                        {stepNumber}
                      </div>
                    </motion.div>

                    <div className="hidden md:block md:w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
