"use client";

import { AnimatePresence, motion, useScroll, useTransform, useInView } from "framer-motion";
import { 
  Star, ChevronRight, ArrowUpRight, Sparkles, Award, Users, BookOpen, 
  Target, Globe, Brain, Trophy, GraduationCap, MapPin, Phone, Mail, 
  Clock, CheckCircle, BarChart3, Heart, Shield, BookCheck, Globe2, 
  Target as TargetIcon, Users2, Award as AwardIcon, TrendingUp, 
  Rocket, Lightbulb, Zap, Activity, Compass, Feather,
  Layers, Microscope, Palette, Music, Dumbbell, FlaskConical,
  Library, Laptop, Bus, Coffee, Wind, Sunrise, Sunset, Moon,
  Flower, PartyPopper, Cake, Cherry, Gem, Crown
} from "lucide-react";


import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LucideIcon } from "lucide-react";



// Festival Theme Configuration
type FestivalTheme = {
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
  pattern: string;
  icon: LucideIcon;
  decorations: React.ReactNode[];
};

const festivalThemes: Record<string, FestivalTheme> = {
  default: {
    name: "Default",
    primaryColor: "from-blue-600 to-cyan-600",
    secondaryColor: "from-purple-600 to-pink-600",
    accentColor: "from-amber-500 to-orange-500",
    gradientFrom: "from-blue-900",
    gradientTo: "to-cyan-900",
    pattern: "default",
    icon: Star,
    decorations: []
  },
  ugadi: {
    name: "Ugadi",
    primaryColor: "from-amber-500 to-orange-500",
    secondaryColor: "from-yellow-500 to-red-500",
    accentColor: "from-green-500 to-emerald-500",
    gradientFrom: "from-amber-900",
    gradientTo: "to-red-900",
    pattern: "ugadi",
    icon: Flower,
    decorations: [
      <motion.div key="rangoli" className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20px 20px, #FF9933 2px, transparent 2px)`,
          backgroundSize: '40px 40px'
        }}
      />,
      <motion.div key="mango" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity }} 
        className="absolute top-20 right-20 text-6xl">🥭</motion.div>,
      <motion.div key="flower" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-40 left-20 text-4xl">🌼</motion.div>
    ]
  },
  diwali: {
    name: "Diwali",
    primaryColor: "from-yellow-500 to-amber-500",
    secondaryColor: "from-orange-500 to-red-500",
    accentColor: "from-purple-500 to-pink-500",
    gradientFrom: "from-amber-800",
    gradientTo: "to-yellow-800",
    pattern: "diwali",
    icon: PartyPopper,
    decorations: [
      <motion.div key="diya" animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-40 left-20 text-6xl">🪔</motion.div>,
      <motion.div key="firework" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1, repeat: Infinity }}
        className="absolute top-60 right-40 text-5xl">✨</motion.div>,
      <motion.div key="lamp" animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-20 left-40 text-5xl">🏮</motion.div>
    ]
  },
  holi: {
    name: "Holi",
    primaryColor: "from-pink-500 to-red-500",
    secondaryColor: "from-purple-500 to-blue-500",
    accentColor: "from-green-500 to-yellow-500",
    gradientFrom: "from-pink-800",
    gradientTo: "to-purple-800",
    pattern: "holi",
    icon: Cherry,
    decorations: [
      <motion.div key="color1" animate={{ x: [0, 100, 0], y: [0, 50, 0] }} transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 left-20 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl" />,
      <motion.div key="color2" animate={{ x: [0, -100, 0], y: [0, 100, 0] }} transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-20 right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />,
      <motion.div key="pichkari" animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-40 right-40 text-6xl">💦</motion.div>
    ]
  },
  christmas: {
    name: "Christmas",
    primaryColor: "from-red-500 to-green-500",
    secondaryColor: "from-green-500 to-emerald-500",
    accentColor: "from-yellow-500 to-amber-500",
    gradientFrom: "from-red-800",
    gradientTo: "to-green-800",
    pattern: "christmas",
    icon: Cake,
    decorations: [
      <motion.div key="tree" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-20 left-20 text-6xl">🎄</motion.div>,
      <motion.div key="santa" animate={{ x: [0, 50, 0] }} transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-40 right-40 text-6xl">🎅</motion.div>,
      <motion.div key="snow" animate={{ y: [0, 100, 0] }} transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='10' cy='10' r='2' fill='white'/%3E%3C/svg%3E')]" />
    ]
  },
  pongal: {
    name: "Pongal",
    primaryColor: "from-orange-500 to-yellow-500",
    secondaryColor: "from-red-500 to-orange-500",
    accentColor: "from-green-600 to-emerald-600",
    gradientFrom: "from-orange-800",
    gradientTo: "to-yellow-800",
    pattern: "pongal",
    icon: Gem,
    decorations: [
      <motion.div key="pot" animate={{ y: [0, -20, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-40 right-40 text-6xl">🏺</motion.div>,
      <motion.div key="sun" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity }}
        className="absolute bottom-20 left-40 text-5xl text-yellow-500">☀️</motion.div>,
      <motion.div key="cane" className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(45deg, #FF9933 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      />
    ]
  }
};

// Festival Selector Component
const FestivalSelector = ({
  currentTheme,
  onThemeChange,
}: {
  currentTheme: string;
  onThemeChange: (theme: string) => void;
}) => {
  const [open, setOpen] = useState(false);

  const currentThemeData = festivalThemes[currentTheme];
  const CurrentIcon = currentThemeData.icon;

  return (
    <div className="fixed top-24 right-6 z-50">
      {/* Toggle Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/90 backdrop-blur-lg shadow-xl border border-gray-200 hover:shadow-2xl transition-all"
      >
        <CurrentIcon className="w-5 h-5" />
        <span className="font-medium text-gray-700">
          {currentThemeData.name}
        </span>
        <ChevronRight
          className={`w-4 h-4 transition-transform ${
            open ? "rotate-90" : ""
          }`}
        />
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 10, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
          >
            {Object.keys(festivalThemes).map((themeKey) => {
              const themeData = festivalThemes[themeKey];
              const Icon = themeData.icon;

              return (
                <motion.button
                  key={themeKey}
                  whileHover={{ x: 5 }}
                  onClick={() => {
                    onThemeChange(themeKey);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-5 py-3 text-left transition-all
                    ${
                      currentTheme === themeKey
                        ? `bg-gradient-to-r ${themeData.primaryColor} text-white`
                        : "hover:bg-gray-100 text-gray-700"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="capitalize font-medium">
                    {themeData.name}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


// Rest of the types remain the same...
type Particle = {
  left: string;
  top: string;
  duration: number;
  delay: number;
  size: number;
  color: string;
};

// Enhanced achievers data
const topAchievers = [
  {
    name: "DHANUSH KUMAR",
    rollNo: "18104088",
    score: "99.6%",
    grade: "CBSE XII - Science",
    rank: "National Topper",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=500&fit=crop&crop=face",
    achievements: ["AIR 1 - JEE Advanced", "INSPIRE Scholar", "NTSE Scholar"],
    college: "IIT Bombay - Computer Science"
  },
  {
    name: "ANANYA SHARMA",
    rollNo: "18104235",
    score: "98.8%",
    grade: "CBSE XII - Science",
    rank: "State Topper",
    image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=500&fit=crop&crop=face",
    achievements: ["AIIMS Delhi", "NEET AIR 45", "KVPY Fellow"],
    college: "AIIMS Delhi - MBBS"
  },
  {
    name: "RAJAT VERMA",
    rollNo: "18104167",
    score: "98.2%",
    grade: "CBSE XII - Science",
    rank: "City Topper",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
    achievements: ["BITS Pilani", "VIT Vellore", "SRM University"],
    college: "BITS Pilani - Computer Science"
  },
  {
    name: "PRIYA PATEL",
    rollNo: "18104389",
    score: "97.8%",
    grade: "CBSE XII - Commerce",
    rank: "Commerce Topper",
    image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=500&fit=crop&crop=face",
    achievements: ["CA Foundation", "CS Foundation", "CMA Foundation"],
    college: "SRCC - Economics Hons"
  }
];

// Enhanced statistics
const stats = [
  { label: "Campuses Nationwide", value: 156, icon: Globe, suffix: "+", color: "from-blue-600 to-cyan-500", description: "Across 28 States" },
  { label: "Total Students", value: 125000, icon: Users, suffix: "+", color: "from-purple-600 to-pink-500", description: "Currently Enrolled" },
  { label: "Expert Faculty", value: 8200, icon: GraduationCap, suffix: "+", color: "from-orange-600 to-red-500", description: "Qualified Teachers" },
  { label: "Medical Selections", value: 1250, icon: Heart, suffix: "+", color: "from-green-600 to-emerald-500", description: "NEET Qualified" },
  { label: "Engineering Selections", value: 3800, icon: Brain, suffix: "+", color: "from-indigo-600 to-blue-500", description: "JEE Advanced" },
  { label: "Success Rate", value: 98.5, icon: TrendingUp, suffix: "%", color: "from-rose-600 to-pink-500", description: "Board Exams" },
];

// Campus data
const campuses = [
  { city: "Hyderabad", state: "Telangana", students: "25000+", established: "1986", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&h=400&fit=crop", facilities: ["Smart Classrooms", "Olympiad Training", "Sports Complex"] },
  { city: "Bengaluru", state: "Karnataka", students: "18000+", established: "1998", image: "https://images.unsplash.com/photo-1594122230689-45899d9e6f69?w=600&h=400&fit=crop", facilities: ["Robotics Lab", "Swimming Pool", "IIT Academy"] },
  { city: "Chennai", state: "Tamil Nadu", students: "15000+", established: "2002", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop", facilities: ["NEET Center", "Library", "Auditorium"] },
  { city: "Mumbai", state: "Maharashtra", students: "12000+", established: "2005", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop", facilities: ["JEE Academy", "Sports Ground", "Hostel"] },
  { city: "Delhi NCR", state: "Delhi", students: "10000+", established: "2008", image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&h=400&fit=crop", facilities: ["Commerce Hub", "Moot Court", "CA Center"] },
  { city: "Kolkata", state: "West Bengal", students: "8000+", established: "2010", image: "https://images.unsplash.com/photo-1566140967404-b8b3932483f5?w=600&h=400&fit=crop", facilities: ["Cultural Center", "Science Park", "Research Lab"] },
];

// Programs offered
const programs = [
  { name: "CBSE Curriculum", icon: BookOpen, color: "from-blue-500 to-cyan-500", description: "Class I-XII with integrated coaching" },
  { name: "IIT-JEE Advanced", icon: Brain, color: "from-purple-500 to-pink-500", description: "Comprehensive engineering preparation" },
  { name: "NEET/Medical", icon: Heart, color: "from-red-500 to-orange-500", description: "Expert medical entrance coaching" },
  { name: "Foundation", icon: Layers, color: "from-green-500 to-emerald-500", description: "Early preparation for competitive exams" },
  { name: "Commerce", icon: TrendingUp, color: "from-indigo-500 to-blue-500", description: "CA/CS/CMA integrated programs" },
  { name: "Olympiad", icon: Trophy, color: "from-yellow-500 to-orange-500", description: "National & international Olympiad training" },
];

export default function HomeSections() {
  const [currentTheme, setCurrentTheme] = useState<string>("default");
  const theme = festivalThemes[currentTheme];
  
  const statsRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const [particles, setParticles] = useState<Particle[]>([]);
  const [activeTab, setActiveTab] = useState<"mission" | "vision" | "values" | "philosophy">("mission");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [statsActive, setStatsActive] = useState(false);
  const [statsAnimated, setStatsAnimated] = useState(() => stats.map(() => 0));

  const statsFormatter = useMemo(() => new Intl.NumberFormat("en-US"), []);

  // Track mouse for parallax effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate particles
  useEffect(() => {
    const colors = ['bg-blue-500/20', 'bg-cyan-500/20', 'bg-purple-500/20', 'bg-pink-500/20', 'bg-indigo-500/20'];
    const generate = (count: number) =>
      Array.from({ length: count }).map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: 10 + Math.random() * 20,
        delay: Math.random() * 5,
        size: Math.random() * 300 + 100,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    setParticles(generate(25));
  }, []);

  // Intersection observer for stats
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    if (!statsActive) return;
    let rafId = 0;
    const duration = 2500;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setStatsAnimated(stats.map((stat) => Math.round(stat.value * eased)));
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [statsActive]);

  const whoWeData = {
    mission: {
      title: "Our Mission",
      heading: "Empowering Future Leaders",
      content: `To provide transformative education that nurtures intellectual curiosity, 
      fosters innovation, and develops well-rounded individuals equipped with 21st-century 
      skills and strong moral values.`,
      stats: ["38+ Years", "1.5M+ Alumni", "98.5% Success"],
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
    },
    vision: {
      title: "Our Vision",
      heading: "Global Excellence, Indian Values",
      content: `To be the premier institution that produces global citizens with strong 
      cultural roots, capable of leading innovation and positive change in an 
      interconnected world.`,
      stats: ["Global Partners", "25 Countries", "100+ Collaborations"],
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80",
    },
    values: {
      title: "Core Values",
      heading: "Integrity. Excellence. Innovation.",
      content: `We believe in nurturing character alongside competence, fostering an 
      environment where integrity, excellence, and innovation thrive in every aspect 
      of education.`,
      stats: ["500+ Awards", "Zero Tolerance", "100% Ethical"],
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    },
    philosophy: {
      title: "Our Philosophy",
      heading: "Beyond Academics",
      content: `Education is not just about marks; it's about building character, 
      discovering passions, and developing the resilience to face life's challenges 
      with confidence.`,
      stats: ["Holistic Growth", "Individual Focus", "Life Skills"],
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    },
  };

  return (
    <main className="bg-white text-gray-900 overflow-x-hidden">
      {/* Festival Theme Selector */}
      <FestivalSelector currentTheme={currentTheme} onThemeChange={setCurrentTheme} />

      {/* Floating Particles Background with Theme */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full blur-3xl ${p.color}`}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={{
              x: [0, mousePosition.x * 2],
              y: [0, mousePosition.y * 2],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Theme-specific decorations */}
        {theme.decorations.map((decoration, i) => (
          <div key={`theme-dec-${i}`}>{decoration}</div>
        ))}
      </div>

      {/* Hero Section with Logo Background */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80"
            alt="Campus"
            fill
            className="object-cover scale-105"
            priority
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${theme.gradientFrom} ${theme.gradientTo} opacity-95`} />
        </div>

        {/* Logo Pattern Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url('/logo-scs.svg')`,
            backgroundSize: '150px 150px',
            backgroundRepeat: 'repeat',
            filter: 'brightness(0) invert(1)'
          }} />
        </div>

        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px),
                             linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Floating Elements with Theme Colors */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className={`absolute top-20 right-20 w-64 h-64 bg-gradient-to-br ${theme.primaryColor} rounded-full blur-3xl opacity-20`}
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className={`absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr ${theme.secondaryColor} rounded-full blur-3xl opacity-20`}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            {/* Logo */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="flex justify-center mb-8"
            >
              <div className="relative w-32 h-32">
                <Image
                  src="/logo-scs.svg"
                  alt="Sri Chaitanya Logo"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8"
            >
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-white font-medium">India's Most Trusted Educational Institution • Since 1986</span>
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
            >
              <span className="relative inline-block">
                Sri Chaitanya
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-6 -right-6 text-4xl"
                >
                  ✦
                </motion.span>
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-200 via-white to-cyan-200 bg-clip-text text-transparent">
                School of Excellence
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-xl md:text-2xl text-blue-100/90 mb-12 max-w-3xl mx-auto"
            >
              Nurturing minds, building character, and shaping the leaders of tomorrow 
              through innovative education and holistic development.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-10 py-5 bg-white text-blue-900 rounded-2xl font-bold text-lg shadow-2xl overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Begin Your Journey
                  <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${theme.primaryColor}`}
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-transparent border-2 border-white/30 text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                <span className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5" />
                  Explore Programs
                </span>
              </motion.button>
            </motion.div>

            {/* Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {[
                { value: '38+', label: 'Years of Excellence', icon: Award },
                { value: '1.5L+', label: 'Students', icon: Users },
                { value: '156', label: 'Campuses', icon: Globe },
                { value: '98.5%', label: 'Success Rate', icon: TrendingUp },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -5 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl mb-3">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-blue-100/80">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center">
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Campus Selector Section */}
      <section className="relative py-20 overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className={`bg-gradient-to-r ${theme.primaryColor} bg-clip-text text-transparent`}>
                Discover Your Ideal Campus
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Explore our state-of-the-art campuses across India, tailored for academic excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* City Selection */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <MapPin className={`w-6 h-6 text-${theme.primaryColor.split(' ')[0].replace('from-', '')}`} />
                SELECT YOUR CITY
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {["Tanjore", "Warangal", "Naranpur", "Hasanpur", "Chameli", "Mumbai", "Pune"].map((city) => (
                  <motion.button
                    key={city}
                    whileHover={{ scale: 1.05, x: 5 }}
                    className={`px-4 py-3 rounded-xl border-2 border-gray-100 hover:border-${theme.primaryColor.split(' ')[0].replace('from-', '')} transition-all text-left font-medium`}
                  >
                    {city}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Branch Selection */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Target className={`w-6 h-6 text-${theme.primaryColor.split(' ')[0].replace('from-', '')}`} />
                SELECT BRANCH
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {["Hasanpurka", "Chameli", "Mumbai Central", "Pune West", "Hyderabad", "Bengaluru"].map((branch) => (
                  <motion.button
                    key={branch}
                    whileHover={{ scale: 1.05, x: 5 }}
                    className={`px-4 py-3 rounded-xl border-2 border-gray-100 hover:border-${theme.primaryColor.split(' ')[0].replace('from-', '')} transition-all text-left font-medium`}
                  >
                    {branch}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Popular Cities */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h4 className="text-lg font-semibold text-gray-600 mb-4">Popular Cities</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {["Hyderabad", "Bengaluru", "Chennai", "Mumbai", "Pune", "Delhi"].map((city) => (
                <motion.span
                  key={city}
                  whileHover={{ scale: 1.1 }}
                  className={`px-6 py-2 bg-gradient-to-r ${theme.primaryColor} text-white rounded-full font-medium shadow-lg cursor-pointer`}
                >
                  {city}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${theme.primaryColor} bg-opacity-10 text-blue-600 rounded-full text-sm font-semibold mb-4`}>
              <Rocket className="w-4 h-4" />
              WORLD-CLASS PROGRAMS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className={`bg-gradient-to-r ${theme.primaryColor} bg-clip-text text-transparent`}>
                Academic Excellence Programs
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Comprehensive curriculum designed to prepare students for academic success and competitive excellence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <motion.div
                  key={program.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  onHoverStart={() => setHoveredCard(index)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className="group relative"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${theme.primaryColor} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl`} />
                  <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 overflow-hidden">
                    <motion.div
                      animate={{
                        scale: hoveredCard === index ? 1.5 : 1,
                        rotate: hoveredCard === index ? 180 : 0,
                      }}
                      className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${theme.primaryColor} rounded-full blur-2xl opacity-20`}
                    />
                    
                    <div className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.name}</h3>
                    <p className="text-gray-600 mb-6">{program.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-semibold text-${theme.primaryColor.split(' ')[0].replace('from-', '')}`}>Learn More</span>
                      <motion.div
                        animate={{ x: hoveredCard === index ? 5 : 0 }}
                        className={`w-8 h-8 rounded-full bg-gradient-to-r ${theme.primaryColor} bg-opacity-10 flex items-center justify-center`}
                      >
                        <ArrowUpRight className="w-4 h-4 text-blue-600" />
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                      className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.primaryColor} origin-left`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="relative py-20 overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Left Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-1/3"
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-12">
                <span className={`bg-gradient-to-r ${theme.primaryColor} bg-clip-text text-transparent`}>
                  Who We Are
                </span>
              </h2>

              <div className="space-y-4">
                {[
                  { key: "mission", title: "Our Mission", icon: TargetIcon },
                  { key: "vision", title: "Our Vision", icon: Globe2 },
                  { key: "values", title: "Core Values", icon: Shield },
                  { key: "philosophy", title: "Our Philosophy", icon: Compass },
                ].map((item) => (
                  <motion.button
                    key={item.key}
                    onClick={() => setActiveTab(item.key as any)}
                    whileHover={{ x: 10 }}
                    className={`flex items-center gap-4 px-6 py-5 rounded-2xl border transition-all w-full text-left
                      ${activeTab === item.key
                        ? `bg-gradient-to-r ${theme.primaryColor} text-white shadow-xl border-transparent`
                        : "bg-white border-gray-200 hover:border-blue-300 hover:shadow-lg"
                      }
                    `}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                      ${activeTab === item.key ? "bg-white/20" : "bg-blue-50"}`}>
                      <item.icon className={`w-5 h-5 ${activeTab === item.key ? "text-white" : "text-blue-600"}`} />
                    </div>
                    <div>
                      <div className="font-semibold capitalize text-lg">{item.title}</div>
                      <div className={`text-sm ${activeTab === item.key ? "text-blue-100" : "text-gray-500"}`}>
                        {whoWeData[item.key as keyof typeof whoWeData].heading}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Right Side */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:w-2/3"
            >
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="p-8 md:p-12">
                    <h3 className={`text-sm font-semibold text-${theme.primaryColor.split(' ')[0].replace('from-', '')} uppercase tracking-wider mb-3`}>
                      {whoWeData[activeTab].title}
                    </h3>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6">
                      {whoWeData[activeTab].heading}
                    </h4>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                      {whoWeData[activeTab].content}
                    </p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {whoWeData[activeTab].stats.map((stat, index) => (
                        <motion.div
                          key={stat}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="text-center"
                        >
                          <div className="text-xl font-bold text-gray-900">{stat}</div>
                          <div className="text-xs text-gray-500">Achievement</div>
                        </motion.div>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r ${theme.primaryColor} text-white rounded-xl font-semibold hover:shadow-lg transition-all group`}
                    >
                      Discover More
                      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </motion.button>
                  </div>

                  <div className="relative h-full min-h-[400px] overflow-hidden">
                    <Image
                      src={whoWeData[activeTab].image}
                      alt={whoWeData[activeTab].title}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className={`absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-xl border-l-4 border-${theme.primaryColor.split(' ')[0].replace('from-', '')}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 bg-gradient-to-r ${theme.primaryColor} rounded-lg flex items-center justify-center`}>
                          <Award className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Ranked #1</div>
                          <div className="font-bold text-gray-900">Academic Excellence</div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <motion.section
        ref={statsRef}
        className="relative py-20 overflow-hidden"
      >
        <div className={`absolute inset-0 bg-gradient-to-r ${theme.gradientFrom} ${theme.gradientTo}`}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }} />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              By The Numbers
            </h2>
            <p className="text-blue-100/80 text-lg max-w-3xl mx-auto">
              A legacy of excellence built on decades of dedication and countless success stories
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="group"
                >
                  <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20 hover:bg-white/15 transition-all">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-2xl border border-white/20"
                    />
                    
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                      className="text-4xl font-bold text-white mb-1"
                    >
                      {statsFormatter.format(statsAnimated[index])}{item.suffix}
                    </motion.div>
                    
                    <div className="text-sm font-medium text-blue-100/80 mb-1">{item.label}</div>
                    <div className="text-xs text-blue-100/60">{item.description}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Top Achievers Section */}
      <section ref={resultsRef} className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${theme.accentColor} bg-opacity-10 text-amber-600 rounded-full text-sm font-semibold mb-4`}>
              <Trophy className="w-4 h-4" />
              CLASS OF 2024
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className={`bg-gradient-to-r ${theme.primaryColor} bg-clip-text text-transparent`}>
                Top Mark Achievers
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Celebrating the extraordinary achievements of our students who have set new benchmarks in academic excellence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {topAchievers.map((achiever, index) => (
              <motion.div
                key={achiever.rollNo}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -15 }}
                className="group"
              >
                <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={achiever.image}
                      alt={achiever.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className={`absolute top-4 right-4 bg-gradient-to-r ${theme.accentColor} text-white px-4 py-2 rounded-full font-bold text-lg`}
                    >
                      {achiever.score}
                    </motion.div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-1">{achiever.name}</h3>
                      <p className="text-white/80 text-sm">{achiever.grade}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 bg-gradient-to-r ${theme.primaryColor} bg-opacity-10 text-blue-700 rounded-full text-sm font-semibold`}>
                        {achiever.rank}
                      </span>
                      <span className="text-sm text-gray-500">Roll: {achiever.rollNo}</span>
                    </div>

                    <div className="space-y-2 mb-4">
                      {achiever.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle className={`w-4 h-4 text-${theme.primaryColor.split(' ')[0].replace('from-', '')}`} />
                          <span className="text-gray-600">{achievement}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Selected at</span>
                        <span className={`font-semibold text-${theme.primaryColor.split(' ')[0].replace('from-', '')} text-sm`}>{achiever.college}</span>
                      </div>
                    </div>

                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.primaryColor} origin-left`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Beyond Academics Section */}
      <section className={`relative py-20 overflow-hidden bg-gradient-to-r ${theme.gradientFrom} ${theme.gradientTo}`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(2px)'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Beyond Academics
            </h2>
            <p className="text-xl text-blue-100/90 max-w-3xl mx-auto">
              Achieving your dreams is not just a goal; it's a reality through holistic development
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Microscope,
                title: "Science & Innovation",
                description: "State-of-the-art labs, research projects, and innovation challenges",
                image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop"
              },
              {
                icon: Palette,
                title: "Arts & Culture",
                description: "Music, dance, drama, and fine arts programs with expert mentors",
                image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=600&h=400&fit=crop"
              },
              {
                icon: Dumbbell,
                title: "Sports Excellence",
                description: "Professional coaching in 20+ sports with world-class facilities",
                image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop"
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative h-96 rounded-3xl overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${theme.primaryColor} mb-4`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/80 text-sm mb-4">{item.description}</p>
                    <motion.div
                      initial={{ x: -10, opacity: 0 }}
                      whileHover={{ x: 0, opacity: 1 }}
                      className="flex items-center gap-2 text-white font-semibold"
                    >
                      Learn More
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Festival Greeting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <AnimatePresence mode="wait">
  <motion.div
    key={currentTheme}
    initial={{ y: -60, opacity: 0, scale: 0.95 }}
    animate={{ y: 0, opacity: 1, scale: 1 }}
    exit={{ y: 40, opacity: 0, scale: 0.95 }}
    transition={{
      type: "spring",
      stiffness: 120,
      damping: 18
    }}
    className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl"
  >
    <h3 className="text-3xl font-bold text-white mb-3">
      {currentTheme === 'diwali' && "🪔 Happy Diwali! 🪔"}
      {currentTheme === 'holi' && "🌈 Happy Holi! 🌈"}
      {currentTheme === 'ugadi' && "🌼 Happy Ugadi! 🌼"}
      {currentTheme === 'christmas' && "🎄 Merry Christmas! 🎄"}
      {currentTheme === 'pongal' && "🌾 Happy Pongal! 🌾"}
      {currentTheme === 'default' && "✨ Welcome to Excellence ✨"}
    </h3>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-blue-100/80 text-lg"
    >
      Wishing you and your family joy, prosperity, and success
    </motion.p>
  </motion.div>
</AnimatePresence>

          </motion.div>
        </div>
      </section>

      
    </main>
  );
}