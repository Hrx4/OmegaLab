'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import {
  Wrench,
  Beaker,
  CheckCircle,
  Factory,
  ShieldCheck,
  Microscope,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';
import infrastructureDataRaw from '@/data/infrastructure.json';

type InfrastructureKey = 'mechanical' | 'chemical' | 'civil' | 'ndt';

interface Instrument {
  name: string;
  uses: string;
}

interface InfrastructureData {
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  instruments: Instrument[];
}

const ICON_MAP: Record<InfrastructureKey, React.ElementType> = {
  mechanical: Wrench,
  chemical: Beaker,
  civil: Factory,
  ndt: ShieldCheck,
};

const INFRASTRUCTURE_DATA = infrastructureDataRaw as Record<InfrastructureKey, InfrastructureData>;

function ImageSlider({ images, title }: { images: string[]; title: string }) {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isPlaying, setIsPlaying] = useState(true);

  const currentIndex = Math.abs(page % images.length);

  const paginate = useCallback(
    (newDirection: number) => {
      if (images.length <= 1) return;
      setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
    },
    [images.length]
  );

  useEffect(() => {
    setPage([0, 0]);
  }, [images]);

  // Autoplay timer - works reliably across mobile and desktop
  useEffect(() => {
    if (images.length <= 1 || !isPlaying) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 4500);
    return () => clearInterval(timer);
  }, [images.length, isPlaying, paginate]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  const hasMultiple = images.length > 1;

  return (
    <div
      className="w-full lg:w-1/2 relative min-h-[380px] sm:min-h-[440px] lg:min-h-[540px] bg-slate-950 flex flex-col justify-between overflow-hidden group select-none shadow-2xl border-l border-white/10"
    >
      {/* Animated & Touch-Swipable Image Slides */}
      <div className="absolute inset-0 w-full h-full overflow-hidden touch-pan-y">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={page}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
            }}
            drag={hasMultiple ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) * velocity.x;
              if (swipe < -100 || offset.x < -50) {
                paginate(1);
              } else if (swipe > 100 || offset.x > 50) {
                paginate(-1);
              }
            }}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
          >
            <Image
              src={images[currentIndex] || images[0]}
              alt={`${title} slide ${currentIndex + 1}`}
              fill
              className="object-cover pointer-events-none"
              unoptimized
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ambient Top & Bottom Vignette Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60 pointer-events-none z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20 pointer-events-none z-10"></div>

      {/* TOP BAR: Badge & Slide Count */}
      <div className="relative z-20 p-4 sm:p-5 flex items-center justify-between">
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-xl border border-white/15 px-3 py-1.5 rounded-full text-white shadow-lg">
          <Sparkles size={14} className="text-[#FF6700] animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
            {title.split(' ')[0]} Lab View
          </span>
        </div>

        {hasMultiple && (
          <div className="bg-black/60 backdrop-blur-xl border border-white/15 text-white text-xs font-mono font-bold px-3 py-1.5 rounded-full shadow-lg">
            <span className="text-[#FF6700]">{String(currentIndex + 1).padStart(2, '0')}</span>
            <span className="text-white/40 mx-1">/</span>
            <span className="text-white/80">{String(images.length).padStart(2, '0')}</span>
          </div>
        )}
      </div>

      {/* BOTTOM SECTION: Thumbnail Strip & Small Navigation Control Group */}
      <div className="relative z-20 p-3 sm:p-4 md:p-5 flex flex-col gap-3">
        {hasMultiple && (
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            {/* Horizontal Thumbnail Cards */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 px-1 max-w-[65%] sm:max-w-[75%] touch-pan-x">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPage([idx, idx > currentIndex ? 1 : -1])}
                  className={`relative w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 border-2 ${
                    idx === currentIndex
                      ? 'border-[#FF6700] scale-105 shadow-[0_0_15px_rgba(255,103,0,0.5)] ring-2 ring-[#FF6700]/50'
                      : 'border-white/20 opacity-60 hover:opacity-100 hover:border-white/60 hover:scale-95'
                  }`}
                >
                  <Image
                    src={imgUrl}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    className="object-cover pointer-events-none"
                    unoptimized
                  />
                </button>
              ))}
            </div>

            {/* Small Navigation Controls (< Pause >) */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => paginate(-1)}
                className="w-8 h-8 sm:w-9 sm:h-9 bg-black/60 hover:bg-[#FF6700] active:bg-[#FF6700] backdrop-blur-xl border border-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-105 active:scale-95"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="w-8 h-8 sm:w-9 sm:h-9 bg-black/60 hover:bg-[#FF6700] active:bg-[#FF6700] backdrop-blur-xl border border-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-105 active:scale-95"
                title={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={() => paginate(1)}
                className="w-8 h-8 sm:w-9 sm:h-9 bg-black/60 hover:bg-[#FF6700] active:bg-[#FF6700] backdrop-blur-xl border border-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-105 active:scale-95"
                aria-label="Next Slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Animated Auto-play Progress Line */}
        {hasMultiple && (
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden backdrop-blur-md">
            <motion.div
              key={`${currentIndex}-${isPlaying}`}
              initial={{ width: '0%' }}
              animate={{ width: isPlaying ? '100%' : `${((currentIndex + 1) / images.length) * 100}%` }}
              transition={{
                duration: isPlaying ? 4.5 : 0.3,
                ease: 'linear',
              }}
              className="h-full bg-gradient-to-r from-[#FF6700] to-amber-400 shadow-[0_0_10px_#FF6700]"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function InfrastructurePage() {
  const params = useParams();
  const typeParam = params?.type as string;

  // Validate path and fallback if necessary.
  const dataKey = (INFRASTRUCTURE_DATA.hasOwnProperty(typeParam)
    ? typeParam
    : 'mechanical') as InfrastructureKey;

  const data = INFRASTRUCTURE_DATA[dataKey];
  const Icon = ICON_MAP[dataKey] || Wrench;

  return (
    <div className="w-full bg-[#EFF6FF] min-h-screen pb-24">
      {/* Hero Banner Area */}
      <div className="bg-[#1E1B5C] w-full pt-16 pb-24 px-4 md:px-12 relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#EFF6FF] to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6700]/10 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-[-100px] w-64 h-64 bg-white/5 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="max-w-[1300px] mx-auto flex flex-col items-center relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-6 shadow-xl border border-white/20"
          >
            <Icon size={40} className="text-[#FF6700]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white font-black text-[32px] md:text-[48px] lg:text-[56px] font-oswald tracking-tight uppercase leading-[1.1] mb-4 max-w-4xl"
          >
            {data.title.split(' ').map((word, idx) => (
              <span key={idx} className={idx === 0 || word === 'Testing' || word === 'Non-Destructive' ? 'text-[#FF6700]' : ''}>
                {word}{" "}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/80 font-medium tracking-widest uppercase text-sm md:text-base"
          >
            {data.subtitle}
          </motion.p>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-4 md:px-12 mt-[-40px] relative z-30">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row border-t-4 border-[#FF6700]">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <div className="w-16 h-1.5 bg-[#FF6700] mb-8"></div>
            <p className="text-slate-700 text-[16px] md:text-[18px] leading-[1.8] mb-10 whitespace-pre-line">
              {data.description}
            </p>

            <div className="mt-auto">
              <Link href="/#enquiry" className="inline-flex items-center gap-2 bg-[#1E1B5C] text-[#ffffff] font-bold px-8 py-4 rounded uppercase text-sm tracking-wider hover:bg-slate-800 transition-colors shadow-lg group">
                Inquire About Testing <CheckCircle size={18} className="group-hover:text-[#FF6700] transition-colors" />
              </Link>
            </div>
          </div>

          {/* Right Image Slider */}
          <ImageSlider images={data.images} title={data.title} />
        </div>
      </div>

      {/* Instruments Grid Section */}
      <div className="max-w-[1300px] mx-auto px-4 md:px-12 mt-20 md:mt-32">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-[#1E1B5C] font-oswald font-black text-[28px] md:text-[40px] uppercase mb-4">Key <span className="text-[#FF6700]">Instruments & Equipment</span></h2>
          <div className="w-20 h-1 bg-[#1E1B5C] mb-6"></div>
          <p className="text-slate-600 max-w-2xl text-[16px]">Our laboratory is fitted with properly calibrated and regularly maintained equipment to provide world class diagnostic and quantitative accuracy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {data.instruments.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-md border border-slate-100 hover:shadow-xl hover:border-[#FF6700]/30 transition-all group"
            >
              <div className="w-12 h-12 bg-[#EFF6FF] text-[#1E1B5C] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#1E1B5C] group-hover:text-white transition-colors">
                <Microscope size={24} />
              </div>
              <h3 className="font-bold text-[18px] text-[#1E1B5C] mb-3 leading-tight group-hover:text-[#FF6700] transition-colors">{item.name}</h3>
              <p className="text-slate-600 text-[14px] leading-relaxed">
                <strong className="text-slate-800">Application:</strong> {item.uses}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
