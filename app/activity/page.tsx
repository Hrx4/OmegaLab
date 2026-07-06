"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Activity, X, ChevronLeft, ChevronRight, Eye } from "lucide-react";

interface GallerySection {
  id: string;
  title: string;
  images: string[];
}

const GALLERY_SECTIONS: GallerySection[] = [
  {
    id: "training",
    title: "Training and Meeting",
    images: [
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264163/image2_ookurh.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264163/hdphoto1_knipbl.webp",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264163/image1_nhg4pz.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264167/image7_krbdam.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264166/image9_beeyq9.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264166/image10_wxm735.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264164/hdphoto2_b59enf.webp",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264164/image4_tnwav3.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264165/image8_tmyi7v.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264165/image5_d8ybkx.png",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264166/image6_axdzj7.png",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264166/image3_hom8hd.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264166/image11_wcqyto.jpg"
    ]
  },
  {
    id: "audit",
    title: "Internal Audit Activity",
    images: [
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264166/image12_o5oyfc.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264278/image14_kqdiwt.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264197/image13_nk4xsl.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264276/image15_v5dh1j.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264276/image18_errxbv.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264276/image17_s6is2v.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264276/image16_tuh6yy.jpg"
    ]
  },
  {
    id: "office",
    title: "Office Tour",
    images: [
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264164/image32_ylmnzj.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264162/image30_zlgbhu.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264163/image29_u5gnwx.png",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264162/image31_ioua6j.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264142/image28_seweno.png"
    ]
  },
  {
    id: "celebration",
    title: "25 Years Celebration",
    images: [
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264278/image19_bcoibt.png",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264278/image22_s4khet.png",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264277/image21_aomt3o.png",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264277/image20_clxz7y.jpg"
    ]
  },
  {
    id: "ganesh-puja",
    title: "Ganesh Puja",
    images: [
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264278/Ganesh1_jlbhxh.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264278/Vishwakarma1_iwd6rf.jpg"
    ]
  },
  {
    id: "vishwakarma-puja",
    title: "Vishwakarma Puja",
    images: [
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264103/Vishwakarma3_echhod.png",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264280/Vishwakarma2_ps4m3z.png",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264286/image25_ytiuk2.jpg",
      "https://res.cloudinary.com/de4cnpfm1/image/upload/v1783264278/Vishwakarma1_iwd6rf.jpg"
    ]
  }
];

export default function ActivityPage() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxSectionId, setLightboxSectionId] = useState<string | null>(null);

  // Flattened images for the current active view or lightbox context
  const getActiveImages = () => {
    if (lightboxSectionId) {
      const sec = GALLERY_SECTIONS.find(s => s.id === lightboxSectionId);
      return sec ? sec.images : [];
    }
    return [];
  };

  const handleOpenLightbox = (sectionId: string, imgIndex: number) => {
    setLightboxSectionId(sectionId);
    setLightboxIndex(imgIndex);
  };

  const handlePrev = () => {
    const imgs = getActiveImages();
    if (lightboxIndex !== null && imgs.length > 0) {
      setLightboxIndex((lightboxIndex - 1 + imgs.length) % imgs.length);
    }
  };

  const handleNext = () => {
    const imgs = getActiveImages();
    if (lightboxIndex !== null && imgs.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % imgs.length);
    }
  };

  const filteredSections = activeTab === "all" 
    ? GALLERY_SECTIONS 
    : GALLERY_SECTIONS.filter(s => s.id === activeTab);

  return (
    <div className="w-full bg-[#EFF6FF] min-h-screen pb-24 font-montserrat">
      {/* Hero Section */}
      <div className="bg-[#1E1B5C] w-full pt-16 pb-28 px-4 md:px-12 relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#EFF6FF] to-transparent z-10" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF6700]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1300px] mx-auto flex flex-col items-center relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-16 h-16 rounded-2xl bg-[#FF6700]/20 border border-[#FF6700]/30 flex items-center justify-center mb-6"
          >
            <Activity size={32} className="text-[#FF6700]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white font-black text-[32px] md:text-[52px] font-oswald tracking-tight uppercase leading-[1.1] mb-4"
          >
            Our <span className="text-[#FF6700]">Activities</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/70 text-sm md:text-base max-w-2xl"
          >
            A visual chronicle of our team training, quality audits, office infrastructure, milestone celebrations, and traditional pujas.
          </motion.p>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="max-w-[1300px] mx-auto px-4 md:px-12 mt-[-40px] mb-12 relative z-30">
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 bg-white/80 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-white/50 max-w-5xl mx-auto">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
              activeTab === "all"
                ? "bg-[#1E1B5C] text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#1E1B5C]"
            }`}
          >
            All Activities
          </button>
          {GALLERY_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveTab(sec.id)}
              className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                activeTab === sec.id
                  ? "bg-[#1E1B5C] text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-100 hover:text-[#1E1B5C]"
              }`}
            >
              {sec.title}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Sections */}
      <div className="max-w-[1300px] mx-auto px-4 md:px-12 relative z-30 flex flex-col gap-16">
        {filteredSections.map((section, secIdx) => (
          <div key={section.id} className="w-full">
            {/* Section Heading */}
            {activeTab === "all" && (
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-[#1E1B5C] font-oswald font-black text-2xl md:text-3xl uppercase tracking-tight">
                  {section.title}
                </h2>
                <div className="flex-1 h-[2px] bg-gradient-to-r from-[#FF6700]/30 to-transparent"></div>
              </div>
            )}

            {/* Images Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
              {section.images.map((img, imgIdx) => {
                // Repeating bento pattern (repeats every 7 items)
                const bentoClasses = [
                  "md:col-span-2 md:row-span-2", // 0 (Large)
                  "col-span-1 md:row-span-1",    // 1 (Small)
                  "col-span-1 md:row-span-1",    // 2 (Small)
                  "col-span-1 md:row-span-2",    // 3 (Tall)
                  "md:col-span-2 md:row-span-1", // 4 (Wide)
                  "col-span-1 md:row-span-1",    // 5 (Small)
                  "col-span-1 md:row-span-1"     // 6 (Small)
                ];
                const gridClass = bentoClasses[imgIdx % bentoClasses.length];

                return (
                  <motion.div
                    key={imgIdx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: imgIdx * 0.05 }}
                    onClick={() => handleOpenLightbox(section.id, imgIdx)}
                    className={`${gridClass} relative rounded-3xl overflow-hidden bg-slate-200 border border-white/80 shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer`}
                  >
                    <img
                      src={img}
                      alt={`${section.title} ${imgIdx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform duration-300">
                        <Eye size={20} />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && lightboxSectionId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-0"
            onClick={() => {
              setLightboxIndex(null);
              setLightboxSectionId(null);
            }}
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(null);
                setLightboxSectionId(null);
              }}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-[10000] text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300"
              aria-label="Close"
            >
              <X size={24} />
            </button>

            {/* Left Arrow */}
            {getActiveImages().length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-[10000] text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300"
                aria-label="Previous image"
              >
                <ChevronLeft size={28} />
              </button>
            )}

            {/* Right Arrow */}
            {getActiveImages().length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-[10000] text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300"
                aria-label="Next image"
              >
                <ChevronRight size={28} />
              </button>
            )}

            {/* Navigation & Image Display */}
            <div 
              className="relative w-full max-w-7xl flex items-center justify-center select-none h-full py-24 px-16 md:px-24"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Main Image */}
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={getActiveImages()[lightboxIndex]}
                alt="Lightbox View"
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Lightbox Status / Title Info */}
            <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none z-[10000]">
              <div className="inline-block bg-black/60 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 shadow-lg">
                <p className="text-white font-bold text-sm md:text-base uppercase tracking-wider font-oswald">
                  {GALLERY_SECTIONS.find(s => s.id === lightboxSectionId)?.title}
                </p>
                <p className="text-white/80 text-xs md:text-sm mt-0.5 font-medium">
                  Image {lightboxIndex + 1} of {getActiveImages().length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
