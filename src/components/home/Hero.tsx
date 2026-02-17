"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    type: "video",
    src: "/videos/hero.mp4",
    title: "Unlocking Student Potential",
    subtitle: "Empowering the next generation with world-class education",
  },
  {
    type: "video",
    src: "/videos/hero_1.mp4",
    title: "Excellence in Every Step",
    subtitle: "Building foundations for lifelong success",
  },
  {
    type: "image",
    src: "https://srichaitanyaapp.s3.ap-south-1.amazonaws.com/prod/assets/uploads/banner-home-corporate-9.jpg",
    title: "Innovative Learning Environments",
    subtitle: "State-of-the-art campuses designed for optimal learning",
  },
  {
    type: "image",
    src: "https://srichaitanyaapp.s3.ap-south-1.amazonaws.com/prod/assets/uploads/banner-home-corporate-8.jpg",
    title: "Holistic Development",
    subtitle: "Nurturing minds, bodies, and spirits",
  },
  {
    type: "image",
    src: "https://content.jdmagicbox.com/v2/comp/sircilla/w8/9999p8723.8723.231006121440.l6w8/catalogue/sri-chaitanya-school-rajanna-sircilla-sircilla-schools-2cBGn5RQE0.jpg",
    title: "Vibrant Campus Life",
    subtitle: "Where learning meets adventure",
  },
  {
    type: "image",
    src: "https://www.srichaitanyaschool.co.in/public/branch_img/rajasthan/Ajmer-Road-Jaipur.jpg",
    title: "Global Standards, Local Roots",
    subtitle: "International curriculum with Indian values",
  },
  {
    type: "image",
    src: "https://www.topbengaluru.com/wp-content/uploads/2024/04/IMG_20190216_110107.jpg",
    title: "Community Engagement",
    subtitle: "Fostering social responsibility from young age",
  },
  {
    type: "image",
    src: "https://content.jdmagicbox.com/comp/nalgonda/s8/9999p8682.8682.171014122213.z8s8/catalogue/sri-chaitanya-school-of-excellence-nalgonda-schools-msj7tx8ji1.jpg",
    title: "Academic Excellence",
    subtitle: "Proven track record of outstanding results",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100vh] w-full overflow-hidden">

      {/* Background Slides */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {slides[currentSlide].type === "video" ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            >
              <source src={slides[currentSlide].src} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={slides[currentSlide].src}
              alt={slides[currentSlide].title}
              fill
              priority
              className="object-cover"
            />
          )}

          {/* Premium Overlay */}
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081c36]/90 via-[#0f2f5f]/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* LEFT CONTENT PANEL */}
      <div className="relative z-20 flex h-full items-center">
        <div className="ml-6 md:ml-24 max-w-2xl">

  {/* Glass Premium Card */}
  <div className="relative p-12 rounded-[32px] 
      bg-gradient-to-br from-white/15 via-white/10 to-white/5 
      backdrop-blur-2xl border border-white/20 
      shadow-[0_20px_60px_rgba(0,0,0,0.4)]">

    {/* Decorative Accent Line */}
    <div className="absolute left-0 top-10 h-16 w-1 bg-gradient-to-b from-red-500 to-red-700 rounded-full"></div>

    {/* School Label */}
    <span className="text-white/70 tracking-[0.25em] text-xs uppercase font-medium">
      Sri Chaitanya School
    </span>

    {/* Main Heading */}
    <h1 className="mt-6 text-4xl md:text-6xl font-semibold text-white leading-[1.1] tracking-tight">
      {slides[currentSlide].title}
    </h1>

    {/* Subtitle */}
    <p className="mt-6 text-white/80 text-lg md:text-xl leading-relaxed max-w-lg">
      {slides[currentSlide].subtitle}
    </p>

    {/* CTA Section */}
    <div className="mt-10 flex flex-wrap items-center gap-6">

      {/* Primary CTA */}
      <button className="group relative px-8 py-3 rounded-full 
          bg-gradient-to-r from-red-600 to-red-700 
          text-white font-semibold tracking-wide 
          shadow-lg hover:shadow-red-600/40 
          transition-all duration-300">

        <span className="relative z-10">Explore Programs</span>

        {/* subtle shine effect */}
        <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition"></span>
      </button>

      {/* Secondary CTA */}
      <button className="px-8 py-3 rounded-full 
          border border-white/40 text-white 
          backdrop-blur-md hover:bg-white/20 
          transition-all duration-300">

        Contact Us
      </button>

    </div>

    {/* Bottom Info Row */}
    <div className="mt-12 flex items-center justify-between">

      {/* Slide Counter */}
      <div className="text-white/60 text-sm tracking-widest">
        {String(currentSlide + 1).padStart(2, "0")} 
        <span className="mx-2 text-white/40">/</span> 
        {String(slides.length).padStart(2, "0")}
      </div>

      {/* Divider Line */}
      <div className="flex-1 mx-6 h-px bg-white/20"></div>

      {/* Tagline */}
      <span className="text-white/50 text-xs uppercase tracking-widest">
        Excellence • Integrity • Innovation
      </span>

    </div>

  </div>
</div>

      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur-md hover:bg-white/20"
      >
        <ArrowLeft />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur-md hover:bg-white/20"
      >
        <ArrowRight />
      </button>

      {/* Bottom Center Thumbnail Navigation */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-4 bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-xl">

        {slides.map((slide, index) => (
          <div
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`relative h-16 w-24 cursor-pointer overflow-hidden rounded-lg transition-all duration-300 ${
              index === currentSlide
                ? "ring-2 ring-white scale-110"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            {slide.type === "video" ? (
              <video
                src={slide.src}
                className="h-full w-full object-cover"
                muted
              />
            ) : (
              <Image
                src={slide.src}
                alt=""
                fill
                className="object-cover"
              />
            )}
          </div>
        ))}

      </div>
    </section>
  );
}
