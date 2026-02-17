"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin, Search, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export default function CampusFinder() {
  
type CampusData = {
  [state: string]: {
    [city: string]: string[];
  };
};

  const campusData: CampusData = {

    Telangana: {
      Hyderabad: ["Madhapur", "Kukatpally", "Kompally"],
      Warangal: ["Hanamkonda", "Kazipet"],
    },
    "Andhra Pradesh": {
      Vijayawada: ["Benz Circle", "Governorpet"],
      Guntur: ["Lakshmipuram", "Arundelpet"],
    },
    Karnataka: {
      Bengaluru: ["Whitefield", "Electronic City"],
      Mysuru: ["Vijayanagar", "Kuvempunagar"],
    },
    TamilNadu: {
      Chennai: ["Anna Nagar", "Velachery"],
      Coimbatore: ["RS Puram", "Peelamedu"],
    },
    Maharashtra: {
      Mumbai: ["Andheri", "Borivali"],
      Pune: ["Hinjewadi", "Kothrud"],
    },
  };

  
  const [state, setState] = useState<string>("");
const [city, setCity] = useState<string>("");
const [branch, setBranch] = useState<string>("");


  const states = Object.keys(campusData);
  const cities = state && campusData[state]
  ? Object.keys(campusData[state])
  : [];

const branches =
  state && city && campusData[state]?.[city]
    ? campusData[state][city]
    : [];


  // Reset downstream selections
  useEffect(() => {
    setCity("");
    setBranch("");
  }, [state]);

  useEffect(() => {
    setBranch("");
  }, [city]);

  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-br from-white to-slate-50/80">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute -top-60 -left-60 w-[800px] h-[800px] bg-blue-100/30 rounded-full blur-[200px] animate-pulse [animation-duration:8s]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          className="absolute -bottom-60 -right-60 w-[800px] h-[800px] bg-indigo-100/30 rounded-full blur-[200px] animate-pulse [animation-duration:10s]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Floating Premium Card */}
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[36px] bg-white/95 backdrop-blur-3xl shadow-[0_60px_120px_-40px_rgba(0,40,86,0.18)] p-10 lg:p-14 border border-white"
        >
          {/* Heading with Stagger */}
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl lg:text-5xl font-serif font-bold text-[#002856] tracking-[-0.02em]"
            >
              Discover Your Ideal Campus
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-500 mt-4 text-lg lg:text-xl max-w-2xl mx-auto"
            >
              Explore our state-of-the-art campuses across India, tailored for academic excellence
            </motion.p>
          </div>

          {/* Dropdown Grid with Stagger Animation */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1fr_auto] items-end">
            {[
              { label: "Select State", value: state, setValue: setState, options: states },
              { label: "Select City", value: city, setValue: setCity, options: cities, disabled: !state },
              { label: "Select Branch", value: branch, setValue: setBranch, options: branches, disabled: !city },
            ].map((field, index) => (
              <motion.div
                key={field.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <label className="block text-[13px] font-semibold mb-3 text-slate-600 uppercase tracking-wide">{field.label}</label>
                <div className="relative group">
                  <select
                    value={field.value}
                    onChange={(e) => field.setValue(e.target.value)}
                    disabled={field.disabled}
                    className={`appearance-none h-[58px] w-full rounded-2xl border border-slate-200/80 bg-white px-6 py-3 text-[15px] text-slate-700 outline-none transition-all focus:border-[#002856] focus:shadow-[0_0_0_4px_rgba(0,40,86,0.15)] disabled:bg-slate-50/50 disabled:cursor-not-allowed group-hover:border-slate-300 ${field.disabled ? 'opacity-50' : ''}`}
                  >
                    <option value="">{field.label}</option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 size-5 text-slate-400 pointer-events-none transition-all group-focus-within:rotate-180 group-hover:scale-110" />
                </div>
              </motion.div>
            ))}

            {/* Premium Search Button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              disabled={!branch}
              onClick={() => {
                const selectedCampus = `${city} - ${branch}`;
                localStorage.setItem("selectedCampus", selectedCampus);
                window.dispatchEvent(new Event("campusUpdated"));
              }}
              className="group relative flex h-[58px] items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#002856] to-[#0d3a6c] px-10 font-semibold text-white shadow-[0_20px_40px_-20px_rgba(0,40,86,0.6)] hover:shadow-[0_30px_60px_-25px_rgba(0,40,86,0.7)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Search className="size-5 transition-transform group-hover:scale-110" />
              Find Campus
              <Sparkles className="size-5 opacity-70 transition-transform group-hover:rotate-12" />
              {/* Shine Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </motion.button>
          </div>

          {/* Popular Cities with Stagger */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-14 border-t border-slate-200/50 pt-8"
          >
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <span className="font-semibold text-slate-600 tracking-wide text-[15px]">Popular Cities:</span>
              {["Hyderabad", "Bengaluru", "Chennai", "Mumbai", "Pune"].map((cityName, index) => (
                <motion.button
                  key={cityName}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 rounded-full bg-white border border-slate-200 px-6 py-3 text-[#002856] font-medium shadow-sm hover:shadow-md hover:bg-slate-50 transition-all"
                >
                  <MapPin className="size-4 text-[#a41f2a]" />
                  {cityName}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}