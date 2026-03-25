import { motion, useScroll, useTransform } from "motion/react";
import { 
  ChevronRight, 
  Play, 
  CheckCircle2, 
  ArrowRight, 
  Instagram, 
  Twitter, 
  Facebook,
  Quote,
  Zap,
  Target,
  Shield
} from "lucide-react";
import { useRef } from "react";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12">
    <div className="text-2xl font-display font-bold tracking-tighter">
      VANGUARD<span className="text-accent">.</span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest opacity-70">
      <a href="#method" className="hover:text-accent transition-colors">Method</a>
      <a href="#results" className="hover:text-accent transition-colors">Results</a>
      <a href="#testimonials" className="hover:text-accent transition-colors">Testimonials</a>
    </div>
    <button className="px-6 py-2 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
      Apply Now
    </button>
  </nav>
);

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-premium-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Trainer mid-session" 
          className="w-full h-full object-cover grayscale-[0.2] brightness-75"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div 
        style={{ opacity }}
        className="relative z-20 text-center px-6 max-w-4xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.span 
          className="inline-block text-accent font-bold tracking-[0.3em] uppercase text-xs mb-6"
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Elite Performance Coaching
        </motion.span>
        <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter leading-[0.9] mb-8">
          I HELP <span className="italic text-white/90">EXECUTIVES</span> RECLAIM THEIR PRIME.
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="group relative px-10 py-5 bg-accent text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
            <span className="relative z-10 flex items-center gap-2">
              START YOUR JOURNEY <ChevronRight size={18} />
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
          </button>
        </div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce opacity-30">
        <div className="w-[1px] h-12 bg-white" />
      </div>
    </section>
  );
};

const Struggle = () => (
  <section className="py-32 px-6 md:px-12 bg-premium-black">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
      <div className="relative">
        <div className="absolute -top-10 -left-10 text-accent/10 font-display text-[15rem] font-bold leading-none select-none">
          01
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight relative z-10">
          I GET THE <br /><span className="text-accent">STRUGGLE.</span>
        </h2>
      </div>
      <div className="space-y-6 text-lg text-white/60 font-light leading-relaxed">
        <p>
          You've conquered the boardroom, but your body is paying the price. The long hours, the constant travel, and the relentless pressure have pushed your health to the back burner.
        </p>
        <p>
          You don't need another generic workout app or a trainer who doesn't understand your schedule. You need a system that integrates into your life, not one that demands you change it.
        </p>
        <div className="pt-4">
          <button className="flex items-center gap-2 text-white font-bold border-b border-accent pb-1 hover:gap-4 transition-all">
            READ MY STORY <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Method = () => {
  const steps = [
    {
      icon: <Target className="text-accent" size={32} />,
      title: "PRECISION AUDIT",
      desc: "We analyze your biomechanics, metabolic markers, and lifestyle constraints to build a blueprint unique to your DNA."
    },
    {
      icon: <Zap className="text-accent" size={32} />,
      title: "ADAPTIVE TRAINING",
      desc: "Workouts designed for maximum ROI. High-intensity, science-backed sessions that fit into your 45-minute windows."
    },
    {
      icon: <Shield className="text-accent" size={32} />,
      title: "LIFESTYLE SHIELD",
      desc: "Nutrition and recovery protocols that travel with you. Stay in peak condition whether you're at home or in Hong Kong."
    }
  ];

  return (
    <section id="method" className="py-32 px-6 md:px-12 bg-premium-gray">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.4em] text-accent uppercase mb-4">The Vanguard Method</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold">THREE STEPS TO PEAK PERFORMANCE.</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 bg-premium-black border border-white/5 rounded-3xl group transition-all"
            >
              <div className="mb-8 p-4 bg-accent/5 rounded-2xl inline-block group-hover:bg-accent/10 transition-colors">
                {step.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 tracking-tight">{step.title}</h4>
              <p className="text-white/50 font-light leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Transformations = () => {
  const results = [
    {
      name: "David R.",
      role: "CEO, FinTech",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop",
      stat: "-15% Body Fat"
    },
    {
      name: "Sarah L.",
      role: "Venture Partner",
      image: "https://images.unsplash.com/photo-1548690312-e3b507d17a4d?q=80&w=1974&auto=format&fit=crop",
      stat: "+20lb Lean Muscle"
    },
    {
      name: "Marcus T.",
      role: "Tech Founder",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      stat: "Peak Energy Restored"
    }
  ];

  return (
    <section id="results" className="py-32 px-6 md:px-12 bg-premium-black overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold tracking-[0.4em] text-accent uppercase mb-4">Transformations</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">REAL RESULTS. <br />NO EXCUSES.</h3>
          </div>
          <p className="text-white/40 max-w-xs text-sm uppercase tracking-widest leading-relaxed">
            Proven transformations from high-performers who thought they didn't have the time.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {results.map((res, i) => (
            <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-3xl">
              <img 
                src={res.image} 
                alt={res.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="text-accent font-bold text-2xl mb-1">{res.stat}</div>
                <div className="text-white font-bold tracking-tight">{res.name}</div>
                <div className="text-white/50 text-xs uppercase tracking-widest">{res.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => (
  <section id="testimonials" className="py-32 px-6 md:px-12 bg-premium-gray">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-video bg-premium-black rounded-3xl overflow-hidden group cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop" 
            alt="Testimonial Video" 
            className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.4)] group-hover:scale-110 transition-transform">
              <Play fill="black" size={32} className="ml-1" />
            </div>
          </div>
          <div className="absolute bottom-6 left-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
              <Quote size={16} className="text-accent" />
            </div>
            <span className="text-xs font-bold tracking-widest uppercase">Watch James's Story</span>
          </div>
        </div>
        
        <div className="space-y-8">
          <Quote className="text-accent opacity-20" size={64} />
          <p className="text-2xl md:text-3xl font-display font-medium leading-tight italic">
            "Vanguard didn't just change my physique; they changed my capacity for work. I'm sharper, more resilient, and I have more energy at 50 than I did at 30."
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-accent" />
            <div>
              <div className="font-bold tracking-tight">James Sterling</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Managing Director, Global Equity</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-20 px-6 md:px-12 bg-premium-black border-t border-white/5">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-2">
          <div className="text-3xl font-display font-bold tracking-tighter mb-6">
            VANGUARD<span className="text-accent">.</span>
          </div>
          <p className="text-white/40 max-w-sm leading-relaxed mb-8">
            The standard for high-performance personal training. We don't just train bodies; we build legacies.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-black transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-black transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-black transition-all">
              <Facebook size={18} />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6 tracking-widest uppercase text-xs text-accent">Navigation</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">The Method</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Transformations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Testimonials</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Journal</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 tracking-widest uppercase text-xs text-accent">Legal</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
        <p className="text-xs text-white/20 tracking-widest uppercase">
          © 2026 VANGUARD PERFORMANCE. ALL RIGHTS RESERVED.
        </p>
        <p className="text-xs text-white/20 tracking-widest uppercase flex items-center gap-2">
          DESIGNED FOR <span className="text-white/40 font-bold">THE ELITE</span>
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Struggle />
      <Method />
      <Transformations />
      <Testimonials />
      
      {/* Final CTA */}
      <section className="py-40 px-6 bg-premium-black text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-10">
            READY TO RECLAIM <br />YOUR <span className="text-accent">PRIME?</span>
          </h2>
          <p className="text-white/50 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            We only take on 5 new clients per month to ensure absolute focus on your results. Apply today to see if you're a fit.
          </p>
          <button className="px-12 py-6 bg-white text-black font-bold rounded-full hover:scale-105 transition-all shadow-2xl">
            APPLY FOR COACHING
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
