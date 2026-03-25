import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from "motion/react";
import { 
  ChevronRight, 
  Play,
  Heart,
  ArrowRight, 
  Instagram, 
  Twitter, 
  Facebook,
  Quote,
  Zap,
  Target,
  Shield,
  Sparkles,
  Star,
  Users,
  Award,
  Clock,
  ArrowDown,
  Menu,
  X
} from "lucide-react";
import { useRef, useState, useEffect } from "react";

/* ───────────────── NAVBAR ───────────────── */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 transition-all duration-500 ${
        scrolled
          ? "glass border-b border-white/5 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <a href="#" className="text-2xl font-display font-bold tracking-tighter">
        VANGUARD<span className="text-accent">.</span>
      </a>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
        <a href="#method" className="hover:text-accent transition-colors duration-300 relative group">
          Method
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-300" />
        </a>
        <a href="#results" className="hover:text-accent transition-colors duration-300 relative group">
          Results
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-300" />
        </a>
        <a href="#testimonials" className="hover:text-accent transition-colors duration-300 relative group">
          Testimonials
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-300" />
        </a>
      </div>

      <div className="flex items-center gap-4">
        <button
          id="apply-now-nav"
          className="hidden md:block px-7 py-2.5 border border-accent/40 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-accent hover:bg-accent hover:text-black transition-all duration-400 glow-accent-subtle"
        >
          Apply Now
        </button>

        {/* Mobile hamburger */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 right-0 glass border-b border-white/5 p-8 flex flex-col gap-6 md:hidden"
        >
          <a href="#method" onClick={() => setMobileOpen(false)} className="text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors">Method</a>
          <a href="#results" onClick={() => setMobileOpen(false)} className="text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors">Results</a>
          <a href="#testimonials" onClick={() => setMobileOpen(false)} className="text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors">Testimonials</a>
          <button className="mt-4 px-7 py-3 bg-accent text-black font-bold rounded-full text-sm uppercase tracking-widest">
            Apply Now
          </button>
        </motion.div>
      )}
    </nav>
  );
};

/* ───────────────── HERO ───────────────── */
const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Parallax background image */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Premium gym environment with dramatic lighting" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          loading="eager"
        />
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 z-[1] hero-gradient" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-premium-black/60 via-transparent to-premium-black/60" />
      
      {/* Subtle vignette */}
      <div className="absolute inset-0 z-[1]" style={{
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(7,7,7,0.5) 100%)'
      }} />

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 text-center px-6 max-w-5xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-8 h-[1px] bg-accent" />
          <span className="text-accent font-semibold tracking-[0.4em] uppercase text-[10px] md:text-xs">
            Personal Fitness Coaching
          </span>
          <div className="w-8 h-[1px] bg-accent" />
        </motion.div>

        <motion.h1 
          className="text-[2.5rem] md:text-6xl lg:text-[5.5rem] font-display font-bold tracking-tighter leading-[0.9] mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          YOU DESERVE TO{" "}
          <span className="text-gradient-gold italic">FEEL GOOD</span>
          <br />
          IN YOUR OWN SKIN.
        </motion.h1>

        <motion.p
          className="text-white/40 text-sm md:text-base max-w-lg mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          Compassionate, judgment-free coaching for real people who are ready to build confidence, feel stronger, and finally enjoy the skin they're in.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <button
            id="hero-cta"
            className="group relative px-10 py-5 bg-accent text-black font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 cta-pulse"
          >
            <span className="relative z-10 flex items-center gap-2 text-sm tracking-wider">
              START YOUR JOURNEY <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <button
            id="hero-secondary"
            className="group flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors duration-300"
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
              <Play size={16} className="ml-0.5 group-hover:text-accent transition-colors" />
            </div>
            <span className="tracking-widest uppercase text-[11px] font-medium">Watch Video</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
};

/* ───────────────── TRUST BAR ───────────────── */
const TrustBar = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const stats = [
    { icon: <Users size={20} />, value: "500+", label: "Lives Changed" },
    { icon: <Heart size={20} />, value: "98%", label: "Feel More Confident" },
    { icon: <Award size={20} />, value: "10+", label: "Years Experience" },
    { icon: <Clock size={20} />, value: "30min", label: "Sessions Start Here" },
  ];

  return (
    <section ref={ref} className="relative z-10 -mt-1">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-2xl md:rounded-full px-8 py-6 md:py-5"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-white/10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                className="flex items-center gap-3 md:justify-center md:px-6"
              >
                <div className="text-accent/60">{stat.icon}</div>
                <div>
                  <span className="text-lg md:text-xl font-display font-bold stat-glow text-accent">{stat.value}</span>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ───────────────── STRUGGLE ───────────────── */
const Struggle = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 px-6 md:px-12 bg-premium-black relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-10 -left-6 md:-left-10 text-accent/[0.06] font-display text-[12rem] md:text-[15rem] font-bold leading-none select-none pointer-events-none">
            01
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight relative z-10 leading-[1.05]">
            I GET HOW <br /><span className="text-gradient-gold">YOU FEEL.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 text-[15px] md:text-base text-white/50 font-light leading-[1.8]"
        >
          <p>
            You avoid mirrors. You dread photos. You've tried the diets, the apps, the New Year's resolutions — and every time you end up back where you started, feeling worse than before.
          </p>
          <p>
            You don't need another program that shames you into showing up. You need someone who <span className="text-white/80 font-medium">actually gets it</span> — who meets you where you are and helps you build something that lasts.
          </p>
          <div className="pt-4">
            <button
              id="read-story-cta"
              className="group flex items-center gap-3 text-white font-bold text-sm tracking-wider"
            >
              <span className="border-b border-accent/50 pb-1 group-hover:border-accent transition-colors">HEAR MY STORY</span>
              <ArrowRight size={16} className="text-accent group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ───────────────── METHOD ───────────────── */
const Method = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const steps = [
    {
      icon: <Heart className="text-accent" size={28} />,
      title: "MINDSET RESET",
      desc: "We start with how you feel, not how you look. Together we'll unpack the stories holding you back and replace them with self-belief.",
      num: "01"
    },
    {
      icon: <Sparkles className="text-accent" size={28} />,
      title: "YOUR KIND OF MOVEMENT",
      desc: "No cookie-cutter plans. We find workouts you actually enjoy — ones that fit your body, your life, and your comfort level.",
      num: "02"
    },
    {
      icon: <Shield className="text-accent" size={28} />,
      title: "LASTING HABITS",
      desc: "Small, sustainable changes to nutrition and daily routines that stick — because crash diets and guilt trips don't work.",
      num: "03"
    }
  ];

  return (
    <section ref={ref} id="method" className="py-32 px-6 md:px-12 bg-premium-gray relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-[1px] bg-accent/50" />
            <h2 className="text-[11px] font-bold tracking-[0.4em] text-accent uppercase">How It Works</h2>
            <div className="w-8 h-[1px] bg-accent/50" />
          </div>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight">
            THREE STEPS TO<br /><span className="text-gradient-gold">FEELING LIKE YOU.</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative p-8 md:p-10 bg-premium-card rounded-3xl group card-shine gradient-border"
            >
              {/* Step number */}
              <span className="absolute top-6 right-6 text-[11px] font-display font-bold text-accent/20 tracking-wider">
                {step.num}
              </span>

              <div className="mb-6 p-3.5 bg-accent/[0.07] rounded-xl inline-block group-hover:bg-accent/[0.12] transition-colors duration-300">
                {step.icon}
              </div>
              <h4 className="text-lg font-bold mb-3 tracking-tight group-hover:text-accent transition-colors duration-300">
                {step.title}
              </h4>
              <p className="text-white/40 font-light leading-relaxed text-[14px]">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────────── TRANSFORMATIONS ───────────────── */
const Transformations = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const results = [
    {
      name: "David R.",
      role: "High School Teacher",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop",
      stat: "Finally Feels Confident",
      duration: "12 weeks"
    },
    {
      name: "Sarah L.",
      role: "Nurse & Mom of 2",
      image: "https://images.unsplash.com/photo-1548690312-e3b507d17a4d?q=80&w=1974&auto=format&fit=crop",
      stat: "Loves Her Reflection",
      duration: "6 months"
    },
    {
      name: "Marcus T.",
      role: "Stay-at-Home Dad",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      stat: "Energy & Joy Restored",
      duration: "8 weeks"
    }
  ];

  return (
    <section ref={ref} id="results" className="py-32 px-6 md:px-12 bg-premium-black overflow-hidden relative">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-accent/[0.03] rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-[1px] bg-accent/50" />
              <h2 className="text-[11px] font-bold tracking-[0.4em] text-accent uppercase">Real People, Real Change</h2>
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tighter leading-[1]">
              REAL RESULTS.<br /><span className="text-white/30">REAL LIVES.</span>
            </h3>
          </div>
          <p className="text-white/30 max-w-xs text-[12px] uppercase tracking-widest leading-relaxed">
            Everyday people who thought they'd never feel good again — until they did.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-5">
          {results.map((res, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.15, duration: 0.7 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-3xl cursor-pointer"
            >
              <img 
                src={res.image} 
                alt={`${res.name} transformation`}
                className="w-full h-full object-cover grayscale-[0.8] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/[0.05] transition-colors duration-500" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="text-accent font-display font-bold text-2xl md:text-3xl mb-1 stat-glow">{res.stat}</div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-bold tracking-tight text-sm">{res.name}</div>
                    <div className="text-white/40 text-[10px] uppercase tracking-[0.2em]">{res.role}</div>
                  </div>
                  <div className="text-[10px] text-accent/60 uppercase tracking-widest font-medium">
                    {res.duration}
                  </div>
                </div>
              </div>

              {/* Hover arrow */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/0 group-hover:bg-accent/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <ArrowRight size={16} className="text-accent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────────── TESTIMONIALS ───────────────── */
const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const testimonials = [
    {
      quote: "For the first time in years, I look in the mirror and actually smile. This wasn't about getting abs — it was about getting my confidence back. And I did.",
      name: "James M.",
      role: "Retail Manager & Father of 3",
      rating: 5
    },
    {
      quote: "I used to cancel plans because I hated how I looked. Now I say yes to everything. This coaching changed the way I see myself, not just my body.",
      name: "Alexandra P.",
      role: "Graphic Designer",
      rating: 5
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex];

  return (
    <section ref={ref} id="testimonials" className="py-32 px-6 md:px-12 bg-premium-gray relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent/[0.02] rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Video thumbnail */}
          <div className="relative aspect-video bg-premium-black rounded-2xl overflow-hidden group cursor-pointer gradient-border">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop" 
              alt="Client testimonial video" 
              className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-premium-black/60 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-accent rounded-full flex items-center justify-center glow-accent group-hover:scale-110 transition-transform duration-300">
                <Play fill="black" size={28} className="ml-1" />
              </div>
            </div>
            <div className="absolute bottom-5 left-5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                <Quote size={12} className="text-accent" />
              </div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/70">Watch {activeTestimonial.name.split(' ')[0]}'s Story</span>
            </div>
          </div>
          
          {/* Quote */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Star rating */}
            <div className="flex gap-1">
              {[...Array(activeTestimonial.rating)].map((_, i) => (
                <Star key={i} size={14} fill="#d4a012" className="text-accent" />
              ))}
            </div>

            <Quote className="text-accent/15" size={50} />
            <p className="text-xl md:text-2xl lg:text-[1.7rem] font-display font-medium leading-[1.4] text-white/90 italic">
              "{activeTestimonial.quote}"
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="w-10 h-[1px] bg-accent/50" />
              <div>
                <div className="font-bold tracking-tight text-sm">{activeTestimonial.name}</div>
                <div className="text-[10px] text-white/35 uppercase tracking-[0.2em]">{activeTestimonial.role}</div>
              </div>
            </div>

            {/* Testimonial navigation dots */}
            {testimonials.length > 1 && (
              <div className="flex gap-2 pt-4">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    id={`testimonial-dot-${i}`}
                    onClick={() => setActiveIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeIndex ? "w-8 bg-accent" : "w-4 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

/* ───────────────── FINAL CTA ───────────────── */
const FinalCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-36 md:py-44 px-6 bg-premium-black text-center relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/[0.04] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-accent/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-[1px] bg-accent/30" />
          <span className="text-[10px] text-accent/60 uppercase tracking-[0.3em] font-medium">Limited Availability</span>
          <div className="w-12 h-[1px] bg-accent/30" />
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold tracking-tighter mb-6 leading-[1]">
          READY TO FEEL<br /><span className="text-gradient-gold">GOOD AGAIN?</span>
        </h2>
        <p className="text-white/35 text-sm md:text-base mb-12 max-w-xl mx-auto leading-relaxed">
          No judgment. No pressure. Just a <span className="text-accent font-semibold">free conversation</span> about where you are and where you want to be. You've already taken the hardest step — wanting more for yourself.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            id="final-apply-cta"
            className="group px-12 py-5 bg-accent text-black font-bold rounded-full hover:scale-105 transition-all duration-300 cta-pulse text-sm tracking-wider"
          >
            <span className="flex items-center gap-2">
              BOOK YOUR FREE CALL <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <span className="text-[10px] text-white/20 uppercase tracking-widest">100% free · No commitment</span>
        </div>
      </motion.div>
    </section>
  );
};

/* ───────────────── FOOTER ───────────────── */
const Footer = () => (
  <footer className="py-16 px-6 md:px-12 bg-premium-black border-t border-white/[0.04]">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <a href="#" className="text-2xl font-display font-bold tracking-tighter mb-5 inline-block">
            VANGUARD<span className="text-accent">.</span>
          </a>
          <p className="text-white/30 max-w-sm leading-relaxed mb-6 text-sm">
            Compassionate personal training for real people. We don't just change bodies — we help you fall back in love with yourself.
          </p>
          <div className="flex gap-3">
            {[
              { icon: <Instagram size={16} />, label: "Instagram", id: "social-ig" },
              { icon: <Twitter size={16} />, label: "Twitter", id: "social-tw" },
              { icon: <Facebook size={16} />, label: "Facebook", id: "social-fb" }
            ].map((social) => (
              <a
                key={social.id}
                id={social.id}
                href="#"
                aria-label={social.label}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-black transition-all duration-300 text-white/50"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-5 tracking-[0.2em] uppercase text-[10px] text-accent/70">Navigation</h4>
          <ul className="space-y-3 text-sm text-white/40">
            <li><a href="#method" className="hover:text-white/80 transition-colors duration-300">The Method</a></li>
            <li><a href="#results" className="hover:text-white/80 transition-colors duration-300">Transformations</a></li>
            <li><a href="#testimonials" className="hover:text-white/80 transition-colors duration-300">Testimonials</a></li>
            <li><a href="#" className="hover:text-white/80 transition-colors duration-300">Journal</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-5 tracking-[0.2em] uppercase text-[10px] text-accent/70">Legal</h4>
          <ul className="space-y-3 text-sm text-white/40">
            <li><a href="#" className="hover:text-white/80 transition-colors duration-300">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white/80 transition-colors duration-300">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white/80 transition-colors duration-300">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/[0.04] gap-4">
        <p className="text-[10px] text-white/15 tracking-[0.2em] uppercase">
          © 2026 VANGUARD PERFORMANCE. ALL RIGHTS RESERVED.
        </p>
        <p className="text-[10px] text-white/15 tracking-[0.2em] uppercase flex items-center gap-2">
          BUILT WITH <span className="text-white/30 font-semibold">HEART</span>
        </p>
      </div>
    </div>
  </footer>
);

/* ───────────────── APP ───────────────── */
export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <TrustBar />
      <Struggle />
      <Method />
      <Transformations />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}
