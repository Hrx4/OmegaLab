'use client';

import { motion } from 'motion/react';

export default function LabTourPage() {
  const tours = [
    {
      title: "Kolkata Lab-1 & Lab-2 Tour",
      description: "Inside our Kolkata laboratories—built for precision and performance.",
      videoUrl: "https://www.youtube.com/embed/pLIYLNYsun4",
      addresses: [
        { label: "Kolkata Lab 1", detail: "256A, M. G. Road, Purbasan, Thakurpukur, Kolkata - 700 063" },
        { label: "Kolkata Lab 2", detail: "996, M. G. Road, Purbasan, Thakurpukur, Kolkata - 700 063" }
      ]
    },
    {
      title: "Siliguri Lab Tour",
      description: "Inside our Siliguri laboratory—serving North Bengal, Sikkim & Northeast India.",
      videoUrl: "https://www.youtube.com/embed/wK_DHCjYaUw",
      addresses: [
        { label: "Siliguri Lab", detail: "1052/A, Narmada Bagan, Ward No. 46, Siliguri, Darjeeling - 734003" }
      ]
    },
    {
      title: "Ranchi Lab Tour",
      description: "Inside our Ranchi laboratory—serving Jharkhand, Bihar & surrounding regions.",
      videoUrl: "https://www.youtube.com/embed/5pyymBDa-vU",
      addresses: [
        { label: "Ranchi Lab", detail: "2085/B, Ward No. 19/4, Bariatu Basti Hill View Road, Bariatu, Ranchi, Jharkhand - 834009" }
      ]
    },
    {
      title: "Odisha Lab Tour",
      description: "Inside our Odisha laboratory—serving Odisha & Bhubaneswar region.",
      videoUrl: "https://www.youtube.com/embed/c8GTwWilyhQ",
      addresses: [
        { label: "Odisha Lab", detail: "Plot no. 891/1572, Uttarasasana, Kousalyaganga, Pubasasan, P.S - Pipli, Dist.-Puri, Odisha, PIN-751002." }
      ]
    }
  ];

  return (
    <div className="w-full bg-white min-h-[calc(100vh-200px)] pt-16 pb-24 font-montserrat">
      {/* Header Section */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-12 mb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-oswald font-black text-[32px] md:text-[56px] text-[#1E1B5C] mb-4 uppercase tracking-tight"
        >
          Inside <span className="text-[#FF6700]">OmegaLab</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-slate-500 text-[15px] md:text-[17px] leading-relaxed max-w-2xl mx-auto"
        >
          Explore OmegaLab&apos;s infrastructure through guided video tours of our laboratories. From advanced equipment to specialized testing divisions, our facilities are designed to deliver accuracy, efficiency, and compliance across all operations.
        </motion.p>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        {/* Divider line */}
        <div className="w-full h-[2px] bg-[#FF6700] mb-16"></div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {tours.map((tour, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="flex flex-col"
            >
              {/* Tour Header */}
              <div className="text-center lg:text-left mb-6">
                <h2 className="text-[#1E1B5C] font-oswald font-black text-[24px] md:text-[32px] uppercase mb-2 tracking-tight">
                  {tour.title}
                </h2>
                <p className="text-slate-500 text-[14px] md:text-[15px] leading-relaxed min-h-[48px]">
                  {tour.description}
                </p>
              </div>

              {/* Video Container */}
              <div className="w-full aspect-video rounded-lg shadow-xl overflow-hidden mb-6 bg-black transition-transform duration-300 hover:scale-[1.01]">
                <iframe
                  width="100%"
                  height="100%"
                  src={tour.videoUrl}
                  title={tour.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Addresses */}
              <div className="text-center lg:text-left flex flex-col gap-2 mt-auto">
                {tour.addresses.map((addr, addrIdx) => (
                  <p key={addrIdx} className="text-[14px] font-bold text-[#222222]">
                    <span className="text-black">{addr.label}</span> :- <span className="font-normal text-slate-600">{addr.detail}</span>
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
