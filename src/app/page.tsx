'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Heart, Star, Menu, X, ExternalLink,
  BookMarked, ChevronRight, Sparkles, ArrowRight, Shield,
  Truck, Gift, Zap, MapPin, Check, Baby, Users, Brain,
  Mail, ChevronLeft, XIcon,
} from 'lucide-react';

/* ─── Animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.25, 0.4, 0.25, 1] },
  }),
};

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} custom={delay} className={className}>
      {children}
    </motion.div>
  );
}

/* ─── Floating SVG Decorations ─── */
function FloatingMagnet({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none"><path d="M20 8C13.37 8 8 13.37 8 20s5.37 12 12 12c2.5 0 4.83-.77 6.75-2.08" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round"/><rect x="24" y="6" width="5" height="10" rx="1.5" fill="#EF4444" opacity="0.7"/><rect x="30" y="6" width="5" height="10" rx="1.5" fill="#3B82F6" opacity="0.7"/></svg>
  );
}
function FloatingPaperclip({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 40" fill="none"><path d="M8 32V12a4 4 0 018 0v18a6 6 0 01-12 0V14" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" opacity="0.6"/></svg>
  );
}
function FloatingBottleCap({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#F97316" strokeWidth="2" opacity="0.5"/><circle cx="16" cy="16" r="8" stroke="#F97316" strokeWidth="1.5" opacity="0.3"/><circle cx="16" cy="16" r="3" fill="#F97316" opacity="0.4"/></svg>
  );
}
function FloatingRocket({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 40" fill="none"><path d="M14 4C14 4 8 12 8 22c0 4 2 6 6 6s6-2 6-6c0-10-6-18-6-18z" fill="#8B5CF6" opacity="0.5"/><path d="M10 28l-3 6 5-2M18 28l3 6-5-2" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/></svg>
  );
}

/* ─── Hero Slideshow ─── */
const slides = [
  { image: '/book-cover.png', label: 'Book Cover' },
  { image: '/mockup-desk.png', label: 'On the Desk' },
  { image: '/mockup-magical.png', label: 'Magical Edition' },
  { image: '/mockup-open.png', label: 'Open & Read' },
];

function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => { setDirection(1); setCurrent((p) => (p + 1) % slides.length); }, []);
  const prev = useCallback(() => { setDirection(-1); setCurrent((p) => (p - 1 + slides.length) % slides.length); }, []);
  const goTo = useCallback((i: number) => { setDirection(i > current ? 1 : -1); setCurrent(i); }, [current]);

  useEffect(() => { const t = setInterval(next, 4500); return () => clearInterval(t); }, [next]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0, scale: 0.96 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0, scale: 0.96 }),
  };

  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] mx-auto">
      {/* Glow behind */}
      <div className="absolute -inset-10 bg-gradient-to-br from-[#EF4444]/10 via-[#F97316]/8 to-[#FCD34D]/5 rounded-full blur-3xl animate-glow-breathe pointer-events-none" />

      {/* Floating decorations */}
      <FloatingMagnet className="absolute -top-6 -right-4 w-12 h-12 animate-float-slow opacity-60 z-10" />
      <FloatingPaperclip className="absolute -bottom-2 -left-6 w-6 h-12 animate-float-reverse opacity-40 z-10" />
      <FloatingBottleCap className="absolute top-1/4 -left-8 w-8 h-8 animate-float-slow opacity-30 z-10" style={{ animationDelay: '1s' }} />
      <FloatingRocket className="absolute -top-2 left-1/4 w-5 h-10 animate-float-reverse opacity-30 z-10" style={{ animationDelay: '2s' }} />

      {/* 3D Book wrapper */}
      <div className="book-3d">
        <div className="book-3d-inner relative">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-[#F97316]/15 ring-1 ring-[#FBD9A6]/50">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.25, 0.4, 0.25, 1] }}
                className="absolute inset-0"
              >
                <img src={slides[current].image} alt={slides[current].label} className="w-full h-full object-cover" />
              </motion.div>
            </AnimatePresence>

            {/* Label */}
            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-sm text-[11px] font-semibold text-[#78350F] z-10">
              {slides[current].label}
            </div>
          </div>
          <div className="book-spine" />
        </div>
      </div>

      {/* Arrows */}
      <button onClick={prev} className="absolute left-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center text-[#78350F]/50 hover:text-[#78350F] transition-colors backdrop-blur-sm z-20" aria-label="Previous">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button onClick={next} className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center text-[#78350F]/50 hover:text-[#78350F] transition-colors backdrop-blur-sm z-20" aria-label="Next">
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-[#F97316] w-6' : 'bg-[#FBD9A6] hover:bg-[#FDBA74]'}`}
            aria-label={`Slide ${i + 1}`} />
        ))}
      </div>

      {/* Age badge */}
      <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-gradient-to-br from-[#FCD34D] to-[#F97316] text-white px-3 py-1.5 rounded-full text-[11px] font-bold shadow-lg shadow-[#F97316]/20 rotate-6 animate-wiggle-soft z-10 font-[var(--font-montserrat)]">
        Ages 3–8 ✨
      </div>
    </div>
  );
}

/* ─────────── Navigation ─────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'The Story', href: '#synopsis' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Specs', href: '#specs' },
    { label: 'Author', href: '#author' },
  ];

  return (
    <motion.nav
      initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#FFFDF7]/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.04)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <a href="#" className="flex items-center gap-2">
            <span className="text-[#F97316] text-base">🧲</span>
            <span className="text-sm font-black tracking-wider text-[#452213] font-[var(--font-montserrat)]">ERNESTO VILLALOBOS</span>
          </a>
          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="relative px-3 py-1.5 text-[12.5px] font-medium text-[#78350F]/50 hover:text-[#452213] transition-colors duration-300 group font-[var(--font-inter)]">
                {l.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-gradient-to-r from-[#EF4444] to-[#F59E0B] group-hover:w-3/4 transition-all duration-300" />
              </a>
            ))}
            <a href="https://www.amazon.com/dp/B0GXMMNNVC" target="_blank" rel="noopener noreferrer"
              className="ml-3 inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#DC2626] hover:bg-[#EF4444] text-white text-[12.5px] font-bold rounded-full transition-all duration-300 hover:shadow-md hover:shadow-[#DC2626]/20 font-[var(--font-montserrat)]">
              Order Now <ArrowRight className="w-3 h-3" />
            </a>
          </div>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-1.5 text-[#452213]/60 hover:text-[#452213] transition-colors" aria-label="Toggle menu">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FFFDF7]/95 backdrop-blur-2xl border-t border-[#FBD9A6]/30 overflow-hidden">
            <div className="px-5 py-3 space-y-0.5">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 text-sm text-[#78350F]/60 hover:text-[#452213] rounded-md transition-colors">{l.label}</a>
              ))}
              <a href="https://www.amazon.com/dp/B0GXMMNNVC" target="_blank" rel="noopener noreferrer" className="block mt-2 text-center px-4 py-2.5 bg-[#DC2626] text-white text-sm font-bold rounded-full">Order Now</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ─────────── Read Sample Modal ─────────── */
function ReadSampleModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
          <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} transition={{ duration: 0.3 }}
            className="relative max-w-lg w-full bg-[#FDFBF7] rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#F5E6D0]">
              <h3 className="text-lg font-bold text-[#452213] font-[var(--font-montserrat)]">📖 Read a Sample</h3>
              <button onClick={onClose} className="p-1 text-[#78350F]/40 hover:text-[#78350F] rounded-md transition-colors"><XIcon className="w-4 h-4" /></button>
            </div>
            <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto space-y-4 text-[14px] text-[#78350F]/80 leading-[1.9] font-[var(--font-inter)]">
              <p className="text-lg italic text-[#452213]/60 font-medium">&ldquo;Some things you never forget.&rdquo;</p>
              <p>Flynn was seven years old the summer he found the magnet. It wasn&apos;t a special magnet — not really. Just a small, red horseshoe magnet with chipped paint and one slightly bent end.</p>
              <p>But when Flynn wrapped his fingers around it for the first time, something shifted. Not in the magnet — in him.</p>
              <p>He didn&apos;t know it yet, but that tiny piece of metal would become the thread that held together every memory that mattered.</p>
              <p className="text-[#78350F]/40 text-sm italic">— Continued in &ldquo;The Magnet That Just Wouldn&apos;t Let Go&rdquo;</p>
            </div>
            <div className="px-6 py-4 bg-[#FEF3E2]/50 border-t border-[#F5E6D0]">
              <a href="https://www.amazon.com/dp/B0GXMMNNVC" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-bold rounded-full transition-all duration-300">
                <BookOpen className="w-4 h-4" /> Buy the Full Book
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─────────── Hero Section ─────────── */
function HeroSection() {
  const [sampleOpen, setSampleOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFFDF7] via-[#FFF8EC] to-[#FEF3E2]" />

        {/* Soft warm glows */}
        <div className="absolute top-[10%] right-[10%] w-80 h-80 bg-[#FFE0D8]/50 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[15%] left-[5%] w-96 h-96 bg-[#DBEAFE]/30 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-[40%] left-[40%] w-[500px] h-[500px] bg-[#FDE8C8]/40 rounded-full blur-[140px] pointer-events-none" />

        {/* Dots pattern */}
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: `radial-gradient(circle, #F97316 0.8px, transparent 0.8px)`, backgroundSize: '28px 28px' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full py-28 sm:py-36">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left */}
            <div className="text-center lg:text-left">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3E2] border border-[#FBD9A6]/60 text-[#92400E] text-[10px] font-medium tracking-wider uppercase mb-6 font-[var(--font-inter)]">
                  Children&apos;s Books &gt; Self-Esteem &amp; Self-Respect
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[2.2rem] sm:text-[2.8rem] lg:text-[3.2rem] xl:text-[3.8rem] font-black text-[#452213] leading-[1.05] tracking-[-0.02em] mb-5 font-[var(--font-montserrat)]"
              >
                THE MAGNET THAT JUST{' '}
                <span className="bg-gradient-to-r from-[#FCD34D] via-[#F59E0B] to-[#EF4444] bg-clip-text text-transparent">WOULDN&apos;T</span>{' '}
                LET GO
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }}
                className="text-[14px] sm:text-[15px] text-[#78350F]/55 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-7 font-[var(--font-inter)]"
              >
                Flynn is seven when he finds a small red horseshoe magnet — chipped paint, one bent end, nothing special.
                But some things hold more than metal. Some things hold <em className="text-[#452213]/70 not-italic font-medium">memories</em>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.45 }}
                className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start"
              >
                <a href="https://www.amazon.com/dp/B0GXMMNNVC" target="_blank" rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-2 px-6 py-3 bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-bold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#DC2626]/15 overflow-hidden font-[var(--font-montserrat)]">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <BookOpen className="w-4 h-4" /> Buy on Amazon <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
                <button onClick={() => setSampleOpen(true)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-[#78350F]/55 hover:text-[#452213] text-sm font-medium rounded-full border border-[#FBD9A6] hover:border-[#F97316]/30 hover:bg-[#FEF3E2] transition-all duration-300 font-[var(--font-inter)]">
                  ✨ Read Sample <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.55 }}
                className="flex items-center gap-3 mt-7 justify-center lg:justify-start">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (<Star key={i} className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />))}
                </div>
                <span className="text-[12px] text-[#78350F]/40 font-[var(--font-inter)]">
                  5.0 out of 5 — <em className="not-italic">&ldquo;A heartfelt tribute to childhood.&rdquo;</em>
                </span>
              </motion.div>
            </div>

            {/* Right: Slideshow */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
              <HeroSlideshow />
            </motion.div>
          </div>
        </div>
      </section>
      <ReadSampleModal open={sampleOpen} onClose={() => setSampleOpen(false)} />
    </>
  );
}

/* ─────────── Pricing Widget (with desk mockup) ─────────── */
function PricingWidget() {
  const [format, setFormat] = useState<'kindle' | 'paperback'>('paperback');

  return (
    <section id="pricing" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#FDFBF7]" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#EF4444]/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF3E2] border border-[#FBD9A6]/50 text-[#92400E] text-[10px] font-semibold tracking-widest uppercase mb-3 font-[var(--font-inter)]">Format &amp; Pricing</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#452213] font-[var(--font-montserrat)]">
            Choose Your <span className="bg-gradient-to-r from-[#DC2626] to-[#F97316] bg-clip-text text-transparent">Edition</span>
          </h2>
        </Reveal>

        <Reveal delay={1} className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-[1fr_280px] gap-6 items-start">
            {/* Left: Pricing card */}
            <div className="rounded-2xl overflow-hidden bg-white border border-[#F5E6D0]/60 shadow-xl shadow-black/[0.03]">
              <div className="flex border-b border-[#F5E6D0]/60">
                {(['kindle', 'paperback'] as const).map((f) => (
                  <button key={f} onClick={() => setFormat(f)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold transition-all duration-300 font-[var(--font-montserrat)] ${
                      format === f
                        ? (f === 'kindle' ? 'bg-[#FEF3E2] text-[#452213] border-b-2 border-[#F97316]' : 'bg-[#FFF1EE] text-[#452213] border-b-2 border-[#DC2626]')
                        : 'text-[#78350F]/40 hover:text-[#78350F]/70'
                    }`}>
                    {f === 'kindle' ? <BookOpen className="w-4 h-4" /> : <BookMarked className="w-4 h-4" />}
                    {f === 'kindle' ? 'Kindle Edition' : 'Paperback'}
                  </button>
                ))}
              </div>
              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div key={format} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-3xl sm:text-4xl font-black text-[#452213] font-[var(--font-montserrat)]">{format === 'kindle' ? '$9.99' : '$12.99'}</span>
                      <span className="text-sm text-[#78350F]/30 line-through font-[var(--font-inter)]">{format === 'kindle' ? '$14.99' : '$16.99'}</span>
                    </div>
                    <p className="text-[13px] text-[#78350F]/40 mb-5 font-[var(--font-inter)]">{format === 'kindle' ? 'Instant digital download on any device' : 'Beautifully printed, perfect for gifting'}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-[#ECFDF5]/60 border border-[#D1FAE5]/40">
                  <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" /></span>
                  <span className="text-[12.5px] font-semibold text-emerald-700 font-[var(--font-inter)]"><Zap className="w-3 h-3 inline mr-0.5" /> In Stock — Available Instantly</span>
                </div>
                <div className="flex items-start gap-2 mb-4 p-3 rounded-lg bg-[#EFF6FF]/60 border border-[#DBEAFE]/40">
                  <MapPin className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                  <div><p className="text-[12px] font-semibold text-blue-700 font-[var(--font-inter)]">Delivering to International Addresses</p><p className="text-[11px] text-blue-500/60 font-[var(--font-inter)]">Estimated arrival: Wednesday, June 3</p></div>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {[{ icon: Shield, label: '30-day refund' }, { icon: Truck, label: 'Shipped by Amazon' }, { icon: Gift, label: 'Gift options' }].map((g) => (
                    <div key={g.label} className="flex flex-col items-center gap-1 p-2.5 rounded-lg bg-[#FDFBF7] border border-[#F5E6D0]/40 text-center">
                      <g.icon className="w-4 h-4 text-[#F97316]/60" /><span className="text-[10px] text-[#78350F]/40 font-medium font-[var(--font-inter)]">{g.label}</span>
                    </div>
                  ))}
                </div>
                <motion.a href="https://www.amazon.com/dp/B0GXMMNNVC" target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-bold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#DC2626]/15 font-[var(--font-montserrat)]">
                  <BookOpen className="w-4 h-4" /> Buy {format === 'kindle' ? 'Kindle' : 'Paperback'} on Amazon <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </motion.a>
              </div>
            </div>

            {/* Right: Desk mockup */}
            <motion.div whileHover={{ scale: 1.03, rotate: 1 }} transition={{ duration: 0.4 }} className="hidden md:block">
              <img src="/mockup-desk.png" alt="Book on desk mockup" className="w-full rounded-2xl shadow-lg shadow-[#F97316]/8 ring-1 ring-[#F5E6D0]/30" />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── Story Themes (with open book mockup) ─────────── */
function StoryThemesSection() {
  const themes = [
    { icon: Baby, title: 'Growing Up & Facts of Life', description: "From the magic of childhood wonders to skateboards and video games — Flynn's journey mirrors every child's transformation.", color: '#F97316', bg: 'bg-[#FEF3E2]', border: 'border-[#FBD9A6]/50' },
    { icon: Users, title: 'Friendship & School Life', description: 'Collecting keychains, trading bottle caps, and making memories with friends — the bonds that shape who we become.', color: '#8B5CF6', bg: 'bg-[#F5F3FF]', border: 'border-[#EDE9FE]/50' },
    { icon: Brain, title: 'Self-Esteem & Nostalgia', description: 'Even the smallest objects hold the weight of memory. What we hold dear shapes who we are — and some memories never lose their pull.', color: '#DC2626', bg: 'bg-[#FFF1EE]', border: 'border-[#FFCBBF]/50' },
  ];

  return (
    <section id="synopsis" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#FEF3E2]/30" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#8B5CF6]/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5F3FF] border border-[#EDE9FE]/50 text-[#7C3AED] text-[10px] font-semibold tracking-widest uppercase mb-3 font-[var(--font-inter)]">Deep Dive</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#452213] font-[var(--font-montserrat)] mb-2">
            The Story & Its <span className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] bg-clip-text text-transparent">Themes</span>
          </h2>
        </Reveal>

        {/* Synopsis + Open book mockup */}
        <Reveal delay={1} className="max-w-5xl mx-auto mb-14">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="relative p-6 rounded-2xl bg-white/80 border border-[#F5E6D0]/40 shadow-sm">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#DC2626] via-[#F97316] to-[#FCD34D] rounded-l-2xl" />
              <p className="text-[14px] text-[#78350F]/65 leading-[1.85] pl-3 font-[var(--font-inter)]">
                In <em className="text-[#452213] font-semibold not-italic">&ldquo;The Magnet That Just Wouldn&apos;t Let Go,&rdquo;</em>{' '}
                Ernesto Villalobos invites readers into the world of Flynn, a bright-eyed seven-year-old who discovers that the smallest objects can hold the largest memories — reminding us that some memories never lose their pull.
              </p>
            </div>
            <motion.img src="/mockup-open.png" alt="Open book in reading nook" className="w-full rounded-2xl shadow-lg shadow-[#F97316]/5 ring-1 ring-[#F5E6D0]/30" whileHover={{ scale: 1.02 }} transition={{ duration: 0.4 }} />
          </div>
        </Reveal>

        {/* Theme Cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          {themes.map((theme, i) => (
            <motion.div key={theme.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }} whileHover={{ y: -4 }}
              className={`group relative p-5 rounded-2xl ${theme.bg} border ${theme.border} shadow-sm hover:shadow-lg transition-all duration-300`}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${theme.color}12` }}>
                <theme.icon className="w-4.5 h-4.5" style={{ color: theme.color }} />
              </div>
              <h3 className="text-[14px] font-bold text-[#452213] mb-1.5 font-[var(--font-montserrat)]">{theme.title}</h3>
              <p className="text-[12px] text-[#78350F]/45 leading-relaxed font-[var(--font-inter)]">{theme.description}</p>
              <div className="absolute bottom-0 left-5 right-5 h-px rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(to right, transparent, ${theme.color}40, transparent)` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Specs (light mini-cards) ─────────── */
function SpecsSection() {
  const specs = [
    { label: 'Print Length', value: '36 Pages', sub: 'Richly Illustrated', icon: BookOpen },
    { label: 'Publisher', value: 'Independently Published', sub: 'Self-published', icon: BookMarked },
    { label: 'Release Date', value: 'April 15, 2026', sub: 'Upcoming', icon: Sparkles },
    { label: 'Dimensions', value: '8.5 × 0.09 × 8.5 in', sub: 'Perfect Square', icon: BookOpen },
    { label: 'ISBN-13', value: '979-8257605093', sub: 'Unique identifier', icon: Check },
    { label: 'Bestseller Rank', value: '#11,260', sub: 'Self-Esteem Books', icon: Star },
  ];

  return (
    <section id="specs" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#FDFBF7]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#F59E0B]/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF8EC] border border-[#FDE8C8]/50 text-[#92400E] text-[10px] font-semibold tracking-widest uppercase mb-3 font-[var(--font-inter)]">Specifications</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#452213] font-[var(--font-montserrat)] mb-2">
            Book <span className="bg-gradient-to-r from-[#F59E0B] to-[#F97316] bg-clip-text text-transparent">Metadata</span>
          </h2>
          <p className="text-[13px] text-[#78350F]/40 max-w-md mx-auto font-[var(--font-inter)]">Every detail about this beautifully crafted children&apos;s book.</p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 max-w-3xl mx-auto">
          {specs.map((spec, i) => (
            <motion.div key={spec.label} initial={{ opacity: 0, y: 12, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }} whileHover={{ y: -3, scale: 1.02 }}
              className="group p-4 rounded-xl bg-white border border-[#F5E6D0]/40 hover:border-[#F97316]/20 shadow-sm hover:shadow-md transition-all duration-300">
              <spec.icon className="w-4 h-4 text-[#F97316]/50 mb-2.5 group-hover:text-[#F97316] transition-colors" />
              <p className="text-[10px] text-[#78350F]/40 font-medium uppercase tracking-wider mb-0.5 font-[var(--font-inter)]">{spec.label}</p>
              <p className="text-sm font-bold text-[#452213] font-[var(--font-montserrat)]">{spec.value}</p>
              <p className="text-[10px] text-[#78350F]/30 font-[var(--font-inter)]">{spec.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Author Section (with magical mockup) ─────────── */
function AuthorSection() {
  return (
    <section id="author" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#FEF3E2]/20" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#78350F]/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#D1FAE5]/50 text-[#047857] text-[10px] font-semibold tracking-widest uppercase mb-3 font-[var(--font-inter)]">Author Spotlight</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#452213] font-[var(--font-montserrat)]">
            Meet <span className="bg-gradient-to-r from-[#F59E0B] to-[#F97316] bg-clip-text text-transparent">Ernesto Villalobos</span>
          </h2>
        </Reveal>

        <Reveal delay={1} className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[auto_1fr_200px] gap-8 items-center">
            {/* Portrait */}
            <div className="flex justify-center md:justify-start">
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-br from-[#F97316]/15 to-[#FCD34D]/10 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden ring-2 ring-[#FBD9A6]/40 shadow-lg">
                  <img src="/author-portrait.png" alt="Ernesto Villalobos" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -inset-1.5 rounded-full border border-dashed border-[#F97316]/15 animate-spin-slow" />
              </div>
            </div>

            {/* Bio */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-[#452213] mb-2.5 font-[var(--font-montserrat)]">Ernesto Villalobos</h3>
              <p className="text-[13px] text-[#78350F]/55 leading-[1.85] mb-2 font-[var(--font-inter)]">A storyteller who believes in the power of words to shape young hearts. With a gift for weaving the magical and the everyday, he creates narratives that resonate with children and adults alike.</p>
              <p className="text-[13px] text-[#78350F]/40 leading-[1.85] mb-5 font-[var(--font-inter)]">His stories celebrate the beauty of growing up, the strength in vulnerability, and the invisible threads that connect us to the moments that matter most.</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-semibold text-white bg-[#F97316] hover:bg-[#F59E0B] rounded-full transition-all duration-300 shadow-sm hover:shadow-md font-[var(--font-montserrat)]">
                  <Sparkles className="w-3 h-3" /> Follow Author
                </button>
                <a href="https://www.amazon.com/dp/B0GXMMNNVC" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-semibold text-[#78350F]/60 hover:text-[#78350F] rounded-full border border-[#FBD9A6] hover:border-[#F97316]/30 hover:bg-[#FEF3E2] transition-all duration-300 font-[var(--font-inter)]">
                  <BookOpen className="w-3 h-3" /> Discover more books
                </a>
              </div>
            </div>

            {/* Magical mockup */}
            <motion.div whileHover={{ scale: 1.05, rotate: -2 }} transition={{ duration: 0.4 }} className="hidden md:block">
              <img src="/mockup-magical.png" alt="Magical book edition" className="w-full rounded-xl shadow-lg shadow-[#F97316]/8 ring-1 ring-[#F5E6D0]/30" />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── Newsletter (warm gradient, still light) ─────────── */
function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#FEF3E2] via-[#FFF8EC] to-[#FFE0D8]" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#EF4444]/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[#F59E0B]/[0.04] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#452213] mb-3 font-[var(--font-montserrat)]">
            Some memories never lose their pull.
          </h2>
          <p className="text-[14px] text-[#78350F]/50 mb-8 leading-relaxed font-[var(--font-inter)]">
            Join Ernesto&apos;s Readers Club for updates on new releases, free children&apos;s coloring pages, and reading guides.
          </p>

          {!submitted ? (
            <form onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
              className="flex flex-col sm:flex-row items-center gap-2.5 max-w-md mx-auto">
              <div className="relative flex-1 w-full">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#78350F]/25" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#F5E6D0] rounded-xl text-[#452213] text-sm placeholder:text-[#78350F]/25 focus:outline-none focus:border-[#F97316]/40 focus:ring-2 focus:ring-[#F97316]/10 transition-all duration-300 font-[var(--font-inter)]" />
              </div>
              <button type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-[#DC2626]/10 font-[var(--font-montserrat)]">
                Join Club
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#ECFDF5] border border-[#D1FAE5]/50 rounded-xl text-emerald-700 text-sm font-medium font-[var(--font-inter)]">
              <Check className="w-4 h-4 text-emerald-500" /> Welcome to the Readers Club! ✨
            </motion.div>
          )}

          <div className="mt-8">
            <a href="https://www.amazon.com/dp/B0GXMMNNVC" target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-bold rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-[#DC2626]/15 font-[var(--font-montserrat)]">
              <BookOpen className="w-4 h-4" /> Grab Your Copy on Amazon
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── Footer ─────────── */
function Footer() {
  return (
    <footer className="relative bg-[#FFF8EC] border-t border-[#FBD9A6]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[#F97316] text-sm">🧲</span>
            <span className="text-xs font-bold text-[#78350F]/40 tracking-wider font-[var(--font-montserrat)]">ERNESTO VILLALOBOS</span>
          </div>
          <div className="flex items-center gap-5">
            {[{ l: 'Story', h: '#synopsis' }, { l: 'Pricing', h: '#pricing' }, { l: 'Specs', h: '#specs' }, { l: 'Author', h: '#author' }].map((n) => (
              <a key={n.h} href={n.h} className="text-[11px] text-[#78350F]/30 hover:text-[#78350F]/60 transition-colors duration-300 font-[var(--font-inter)]">{n.l}</a>
            ))}
            <a href="https://www.amazon.com/dp/B0GXMMNNVC" target="_blank" rel="noopener noreferrer"
              className="text-[11px] text-[#DC2626]/50 hover:text-[#DC2626] font-semibold transition-colors duration-300 font-[var(--font-inter)]">Amazon</a>
          </div>
          <p className="text-[10px] text-[#78350F]/20 font-[var(--font-inter)]">&copy; {new Date().getFullYear()} Ernesto Villalobos</p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────── Main ─────────── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PricingWidget />
        <StoryThemesSection />
        <SpecsSection />
        <AuthorSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
