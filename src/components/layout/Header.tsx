// D:\new website design\scs-next_v2\src\components\layout\Header.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Apple,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
  Sparkles,
} from "lucide-react";

export default function Header() {
  // ✅ Hooks MUST be inside component
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);

  // Scroll hide/show logic
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setShowHeader(false); // scrolling down
      } else {
        setShowHeader(true); // scrolling up
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const contactItems = [
    {
      icon: MapPin,
      text: "Hyderabad, Telangana",
      href: "#",
      delay: 0.1,
    },
    {
      icon: Phone,
      text: "+91 1800-XXX-XXXX",
      href: "tel:+911800XXXXXX",
      delay: 0.2,
    },
    {
      icon: Mail,
      text: "admissions@srichaitanya.net",
      href: "mailto:admissions@srichaitanya.net",
      delay: 0.3,
    },
  ];

  const socialItems = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Youtube, label: "YouTube", href: "#" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -60 }}
      animate={{
        opacity: showHeader ? 1 : 0,
        y: showHeader ? 0 : -80,
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className=" top-0 left-0 right-0 z-[1000] bg-gradient-to-r from-[#002856] via-[#001f42] to-[#002856] text-white border-b border-white/10 shadow-[0_4px_30px_rgb(0,40,86,0.18)]"
    >
      {/* Top highlight line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      <div className="max-w-[1480px] mx-auto px-6 lg:px-10 h-[44px] flex items-center justify-between text-[12.5px] font-medium tracking-[-0.3px]">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-10">
          {contactItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.text}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: item.delay, duration: 0.4 }}
                className="group flex items-center gap-2 text-white/90 hover:text-white transition-all duration-300"
              >
                <div className="flex items-center justify-center size-7 rounded-xl bg-white/10 border border-white/10 group-hover:bg-white/20 transition-all">
                  <Icon className="size-[16px] text-[#ffd166]" />
                </div>
                <span className="font-semibold">{item.text}</span>
              </motion.a>
            );
          })}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6">
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialItems.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="size-[30px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 transition-all"
                >
                  <Icon className="size-[16px] text-white/80" />
                </motion.a>
              );
            })}
          </div>

          {/* Divider */}
          <div className="h-[20px] w-px bg-white/30" />

          {/* App Store */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-2xl px-3 py-1.5 transition-all"
          >
            <Apple className="size-[16px]" />
            <span className="text-[11px] font-semibold">App Store</span>
          </motion.a>

          {/* Sparkle */}
          <Sparkles className="size-4 text-[#ffd166] opacity-80" />
        </div>
      </div>
    </motion.div>
  );
}
