/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { ArrowRight, Play, Instagram, Linkedin, Twitter, ExternalLink, Terminal, Brain, Sparkles, RefreshCcw, BarChart3, TrendingUp, Users, Award, Send, X, MessageSquare, ChevronRight, Menu, ShoppingCart, ShieldCheck } from "lucide-react";
import CreativeAssistant from './components/CreativeAssistant';
import { generateBrief, critiqueIdea } from './services/gemini';

const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  React.useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 bg-lime rounded-full mix-blend-difference pointer-events-none z-[9999] hidden desktop:block"
      style={{
        translateX: cursorXSpring,
        translateY: cursorYSpring,
        x: "-50%",
        y: "-50%",
      }}
    />
  );
};

const Reveal = ({ children, delay = 0, y = 30, className = "" }: { children: React.ReactNode; delay?: number; y?: number; key?: React.Key; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const SplitText = ({ text, delay = 0, className = "" }: { text: string, delay?: number, className?: string }) => {
  const letters = text.split("");
  return (
    <div className={`flex flex-nowrap ${className}`}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, rotateX: -90 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.6, 
            ease: [0.16, 1, 0.3, 1], 
            delay: delay + (i * 0.03) 
          }}
          className="inline-block origin-bottom hover:text-lime hover:scale-110 transition-all duration-300 cursor-default"
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </div>
  );
};

const Ticker = () => {
  const items = [
    "Dirección de Arte",
    "24 Sesiones",
    "Profes activos en la industria",
    "Certificación Head of Art",
    "Cupos limitados",
    "Brother Ad School",
    "Santiago · Chile",
  ];

  return (
    <div className="w-full bg-lime overflow-hidden py-1.5 border-b-2 border-black sticky top-0 z-[100]">
      <div className="flex whitespace-nowrap animate-ticker">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-mono text-mono-xs font-medium text-black tracking-[0.12em] uppercase px-8"
          >
            {item} <span className="text-[#555] mx-2">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const Navbar = () => (
  <div className="container-custom flex justify-between items-center py-6 border-b border-[#222]">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-lime text-black font-bebas text-h2 flex items-center justify-center">B</div>
      <div className="hidden tablet:flex flex-col">
        <span className="font-mono text-mono-xs tracking-[0.2em] uppercase text-white">
          Brother Santiago
        </span>
        <div className="flex items-center gap-2 mt-0.5">
          <div className="w-1 h-1 bg-lime rounded-full animate-pulse"></div>
          <span className="font-mono text-[7px] tracking-[0.1em] uppercase text-[#444]">System: Active // 2026</span>
        </div>
      </div>
    </div>
    <nav className="flex gap-8 items-center">
      <a href="#programa" className="font-mono text-mono-xs tracking-[0.15em] uppercase text-[#888] hover:text-lime transition-colors">
        Programa
      </a>
      <a href="#profesores" className="font-mono text-mono-xs tracking-[0.15em] uppercase text-[#888] hover:text-lime transition-colors">
        Profesores
      </a>
      <a href="#matricula" className="bg-lime text-black px-6 py-2 font-bebas text-h3 tracking-wider uppercase hover:bg-white transition-all duration-300 relative group">
        Matricúlate
        <div className="absolute inset-0 border border-black opacity-0 group-hover:opacity-100 translate-x-1 translate-y-1 transition-all"></div>
      </a>
    </nav>
  </div>
);

const Hero = () => (
  <section className="min-h-[100svh] flex flex-col relative overflow-hidden bg-ink">
    {/* Dynamic Background: Recipe 7 + 11 */}
    <div className="absolute inset-0 z-0 opacity-20">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-lime/20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 blur-[150px] rounded-full"></div>
      <div className="absolute inset-0 brother-grid opacity-30"></div>
    </div>

    {/* Scanline Effect */}
    <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
    
    <Navbar />

    <div className="flex-1 container-custom flex flex-col justify-center py-[var(--space-lg)] relative z-10">
      {/* Floating Elements: Recipe 11 */}
      <motion.div 
        animate={{ rotate: [-2, 2, -2], y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-20 w-32 h-32 border border-white/10 rounded-full flex items-center justify-center hidden desktop:flex"
      >
        <div className="w-24 h-24 border border-lime/20 rounded-full flex items-center justify-center">
          <div className="w-16 h-16 bg-lime/5 rounded-full animate-ping"></div>
        </div>
      </motion.div>

      <div className="font-bebas text-[28vw] leading-[0.75] text-transparent text-stroke absolute top-1/2 right-[-15vw] -translate-y-1/2 pointer-events-none select-none tracking-[-0.05em] opacity-5 glitch-hover">
        ART_DIR
      </div>

      <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden desktop:block">
        <div className="rail-text">CRAFT — CONCEPT — EXECUTION — BROTHER SANTIAGO // 2026</div>
      </div>

      <div className="relative max-w-[1100px]">
        <Reveal delay={0.1}>
          <div className="inline-flex items-center gap-4 px-6 py-2.5 border border-white/10 rounded-full mb-16 bg-white/5 backdrop-blur-md group hover:border-lime/50 transition-all duration-700 relative">
            <div className="w-2.5 h-2.5 bg-lime rounded-full animate-pulse shadow-[0_0_10px_rgba(203,251,4,0.8)]"></div>
            <span className="font-mono text-mono-xs tracking-[0.3em] uppercase text-white/90 group-hover:text-white transition-colors">Admisión 2026 // Cupos Críticos</span>
            {/* Industrial Label */}
            <div className="absolute -top-5 -right-12 tape-effect text-[8px] font-mono text-white tracking-widest uppercase rotate-12 shadow-xl">Status: Urgent</div>
          </div>
        </Reveal>

        <motion.h1 
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="leading-[0.8] tracking-tighter flex flex-col mb-16"
        >
          <div className="flex items-baseline gap-6">
            <span className="font-barlow font-black text-[15vw] uppercase text-white tracking-[-0.06em] stencil-text">
              DIRECCIÓN
            </span>
            <div className="hidden tablet:block w-24 h-[2px] bg-lime mb-8"></div>
          </div>
          <div className="flex items-baseline gap-6 tablet:gap-16 -mt-4">
            <span className="font-barlow font-light text-[15vw] uppercase text-white/40 tracking-[-0.06em]">
              DE
            </span>
            <span className="font-barlow font-black italic text-[15vw] uppercase text-lime tracking-[-0.06em] glitch-hover relative">
              ARTE.
              <span className="absolute -top-10 -right-10 handwritten text-h3 rotate-[-15deg] opacity-80 text-white hidden desktop:block">Poder visual real.</span>
            </span>
          </div>
        </motion.h1>

        <div className="flex flex-col tablet:flex-row items-start tablet:items-center gap-12">
          <Reveal delay={0.4}>
            <a href="#matricula" className="btn-brother flex items-center gap-8 group relative overflow-hidden">
              <span className="relative z-10">Matricúlate ahora</span>
              <ArrowRight className="w-7 h-7 group-hover:translate-x-3 transition-transform relative z-10" />
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </a>
          </Reveal>
          
          <Reveal delay={0.5}>
            <div className="flex flex-col border-l border-white/10 pl-8">
              <span className="font-mono text-mono-xs tracking-[0.3em] uppercase text-[#555] mb-1">Próximo inicio</span>
              <span className="font-bebas text-h2 text-white tracking-widest uppercase">Abril 2026 // Santiago</span>
            </div>
          </Reveal>
        </div>
      </div>
    </div>

    {/* Bottom Stats Bar: Recipe 1 */}
    <div className="border-t border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="container-custom grid grid-cols-2 tablet:grid-cols-4 !px-0">
        {[
          { num: "24", label: "Sesiones de choque", sub: "Entrenamiento real" },
          { num: "100%", label: "Profes activos", sub: "Directores de arte" },
          { num: "≠", label: "No es academia", sub: "Es industria" },
          { num: "16", label: "Años de historia", sub: "Formando líderes" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 + i * 0.1 }}
            className="p-8 tablet:p-12 border-r border-white/5 last:border-r-0 hover:bg-lime/5 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-0 bg-lime group-hover:h-full transition-all duration-500"></div>
            <div className="font-bebas text-h1 text-lime leading-none mb-3 group-hover:scale-110 transition-transform origin-left">{stat.num}</div>
            <div className="font-mono text-mono-xs tracking-[0.2em] uppercase text-white mb-1">{stat.label}</div>
            <div className="font-mono text-[7px] tracking-[0.1em] uppercase text-[#444]">{stat.sub}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Statement = () => (
  <section className="border-b border-white/10 relative overflow-hidden bg-ink">
    {/* Split Layout: Recipe 11 */}
    <div className="grid grid-cols-1 desktop:grid-cols-2 min-h-[60vh]">
      {/* Left Pane: Visual Impact */}
      <div className="relative p-12 desktop:p-24 flex flex-col justify-center border-b desktop:border-b-0 desktop:border-r border-white/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full brother-grid opacity-10"></div>
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 font-bebas text-[30vw] text-white/[0.02] leading-none pointer-events-none select-none">TRUTH</div>
        
        <Reveal>
          <div className="flex flex-col gap-4 relative z-10">
            <span className="font-mono text-mono-xs tracking-[0.4em] uppercase text-lime mb-4">The Manifesto // 01</span>
            <h2 className="font-barlow font-light text-[8vw] desktop:text-[6vw] text-white leading-[0.85] tracking-tighter uppercase">
              EL MUNDO NO <br />
              NECESITA <br />
              <span className="font-black italic text-lime glitch-hover">MÁS CREATIVOS.</span>
            </h2>
            <div className="w-20 h-1 bg-white/20 mt-8"></div>
          </div>
        </Reveal>
      </div>

      {/* Right Pane: Content & Persuasion */}
      <div className="p-12 desktop:p-24 flex flex-col justify-center bg-black/20 backdrop-blur-sm relative">
        <Reveal delay={0.2}>
          <div className="max-w-[500px] flex flex-col gap-10">
            <h3 className="font-barlow font-light text-h1 text-white leading-[0.95] tracking-tight uppercase">
              NECESITA MÁS <br />
              <span className="font-black italic text-lime">DIRECCIONES DE ARTE.</span>
            </h3>
            
            <div className="space-y-6">
              <p className="text-h3 font-light leading-relaxed text-[#888]">
                Es la diferencia entre una marca que <strong className="text-white font-bold">domina el mercado</strong> y una que pasa desapercibida. Entre un creativo que ejecuta y uno que <strong className="text-white font-bold">toma decisiones.</strong>
              </p>
              <p className="text-body font-light leading-relaxed text-[#666]">
                En este diplomado no te enseñamos a usar programas. Te entrenamos a pensar como un <strong className="text-white font-bold">Head of Art.</strong> El craft es tu lenguaje, el concepto es tu alma.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["Pensamiento visual", "Conceptualización", "Criterio estético", "Book profesional", "Campaña real"].map((pill) => (
                <span key={pill} className="font-mono text-[9px] tracking-[0.2em] uppercase px-4 py-2 border border-white/10 rounded-full text-[#555] hover:border-lime/50 hover:text-lime transition-all duration-500 cursor-default">
                  {pill}
                </span>
              ))}
            </div>

            {/* Creative Stamp */}
            <div className="absolute bottom-10 right-10 stamp-effect text-[10px] opacity-40 rotate-[-15deg]">Verified // Brother</div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

const CreativeChallenge = () => {
  const [challenge, setChallenge] = useState<{ title: string; brief: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateNewChallenge = async () => {
    setIsLoading(true);
    try {
      const result = await generateBrief();
      const parsed = JSON.parse(result || '{}');
      setChallenge(parsed);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid desktop:grid-cols-12 gap-12 items-center">
            {/* Left: Info & Trigger */}
            <div className="desktop:col-span-5">
              <div className="inline-block bg-lime text-black px-3 py-1 font-mono text-[10px] tracking-widest uppercase mb-6 relative">
                Daily_Challenge
                <div className="absolute -top-2 -right-2 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
              </div>
              <h2 className="font-bebas text-display text-white leading-none mb-6">
                ¿TE AGUANTÁS UN <span className="text-lime">BRIEF</span> REAL?
              </h2>
              <p className="font-barlow text-xl text-[#888] mb-10 leading-relaxed">
                En Brother no hay simulacros. Hay desafíos. Generá un brief aleatorio y demostrá que tenés el criterio para resolverlo.
              </p>
              <button
                onClick={generateNewChallenge}
                disabled={isLoading}
                className="w-full tablet:w-auto bg-transparent border border-white/20 text-white font-bebas text-3xl px-12 py-4 hover:bg-white hover:text-black transition-all flex items-center justify-center gap-4 group"
              >
                {isLoading ? 'GENERANDO...' : 'GENERAR DESAFÍO'}
                <Sparkles className={`w-6 h-6 group-hover:fill-current ${isLoading ? 'animate-pulse' : ''}`} />
              </button>
            </div>

            {/* Right: Challenge Card - Recipe 3 Aesthetic */}
            <div className="desktop:col-span-7">
              <AnimatePresence mode="wait">
                {challenge ? (
                  <motion.div
                    key={challenge.title}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="bg-black border border-white/10 p-10 relative overflow-hidden group"
                  >
                    {/* Industrial Texture */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-lime/5 blur-[80px] group-hover:bg-lime/10 transition-all"></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-full border border-lime/30 flex items-center justify-center">
                          <span className="font-mono text-lime text-xs">01</span>
                        </div>
                        <h3 className="font-bebas text-4xl text-white tracking-wide uppercase">
                          {challenge.title}
                        </h3>
                      </div>
                      
                      <div className="space-y-6">
                        <div className="p-6 bg-[#050505] border-l-4 border-lime">
                          <p className="font-mono text-sm text-[#aaa] leading-relaxed uppercase">
                            {challenge.brief}
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 border border-white/5 bg-[#080808]">
                            <div className="font-mono text-[8px] text-[#444] uppercase mb-1">Deadline</div>
                            <div className="font-bebas text-xl text-white">48 HORAS</div>
                          </div>
                          <div className="p-4 border border-white/5 bg-[#080808]">
                            <div className="font-mono text-[8px] text-[#444] uppercase mb-1">Dificultad</div>
                            <div className="font-bebas text-xl text-lime">HARDCORE</div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-10 flex items-center gap-6">
                        <div className="flex-1 h-[1px] bg-white/10"></div>
                        <div className="font-mono text-[10px] text-[#333] tracking-[0.3em]">CHALLENGE_ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="aspect-video bg-black/50 border border-dashed border-white/10 flex flex-col items-center justify-center text-[#333]">
                    <Terminal className="w-12 h-12 mb-4 opacity-20" />
                    <p className="font-mono text-[10px] tracking-[0.4em] uppercase">Esperando Input...</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SmartStats = () => (
  <section className="border-b border-[#222] bg-[#050505] relative">
    {/* Technical Markers */}
    <div className="absolute top-4 left-4 font-mono text-[7px] text-[#222] tracking-widest uppercase hidden desktop:block">Data_Stream // 0x445</div>
    <div className="absolute bottom-4 right-4 font-mono text-[7px] text-[#222] tracking-widest uppercase hidden desktop:block">Status: Optimized</div>
    
    <div className="container-custom py-12">
      <div className="grid grid-cols-2 tablet:grid-cols-4 gap-8">
        {[
          { label: "Premios Globales", value: "450+", icon: Award },
          { label: "Egresados Activos", value: "2.5k", icon: Users },
          { label: "Crecimiento Book", value: "85%", icon: TrendingUp },
          { label: "Agencias Partner", value: "120", icon: BarChart3 }
        ].map((stat, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="flex flex-col items-center text-center group">
              <div className="w-10 h-10 bg-[#111] border border-[#222] flex items-center justify-center mb-4 group-hover:border-lime transition-colors">
                <stat.icon className="w-5 h-5 text-[#555] group-hover:text-lime transition-colors" />
              </div>
              <div className="font-bebas text-h1 text-white mb-1">{stat.value}</div>
              <div className="font-mono text-mono-xs tracking-[0.2em] uppercase text-[#666]">{stat.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const VideoSection = () => (
  <div className="border-b border-[#222]">
    <div className="container-custom">
      <div className="flex items-center justify-between py-6 border-b border-[#222] mb-10">
        <span className="font-mono text-mono-xs tracking-[0.2em] uppercase text-[#888]">Preview — ¿De qué va esto?</span>
        <div className="flex items-center gap-2 text-lime text-mono-xs tracking-[0.2em] uppercase">
          <div className="w-2 h-2 bg-lime rounded-full animate-pulse" />
          <span>Play</span>
        </div>
      </div>
      <Reveal>
        <div className="relative pb-[52%] h-0 overflow-hidden rounded mb-10">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/MHKhQaSZVHU"
            title="Dirección de Arte — Brother Ad School"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </Reveal>
    </div>
  </div>
);

const Curriculum = () => {
  const modules = [
    { num: "01", name: "Amplificar tu pensamiento visual", desc: "De la ejecución simple a ideas que rompen el scroll. Aprendes a pensar antes de abrir Figma.", tag: "Fundamentos" },
    { num: "02", name: "Mensaje persuasivo", desc: "Campañas que conectan emocionalmente en cualquier formato. Lo que se queda en la cabeza.", tag: "Estrategia", outline: true },
    { num: "03", name: "Elevar tu competitividad", desc: "Criterio estético + técnico para cumplir objetivos de negocio reales. No solo que se vea bien.", tag: "Craft", outline: true },
    { num: "04", name: "Pensar como Head of Art", desc: "Liderar proyectos visuales. Tomar decisiones. Defender ideas ante clientes y directores.", tag: "Liderazgo", outline: true },
    { num: "05", name: "Tu Book. Tu arma.", desc: "Tu portafolio pesa más que tu currículum. Muestras proceso creativo, no solo resultado final.", tag: "⭐ Clave" },
    { num: "06", name: "Certificación Profesional", desc: "Egresas como Director de Arte / Head of Art. Con respaldo de la escuela de creatividad más premiada de Chile.", tag: "Certificado" },
  ];

  return (
    <section className="pb-[var(--space-lg)]">
      <div className="container-custom">
        <Reveal>
          <div className="flex items-baseline justify-between py-8 border-b border-[#222] mb-0 group cursor-default">
            <h2 className="font-bebas text-h1 tracking-[-0.01em] leading-none group-hover:italic transition-all duration-500">
              Lo que vas a <span className="text-lime text-stroke-lime text-transparent group-hover:text-lime transition-colors duration-700">trabajar</span>
            </h2>
            <span className="font-mono text-mono-xs tracking-[0.15em] uppercase text-[#888] animate-pulse">24 sesiones / Presencial + Online</span>
          </div>
        </Reveal>
        <ul className="list-none">
          {modules.map((m, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <li className="group grid grid-cols-[40px_1fr_auto] tablet:grid-cols-[60px_1fr_auto] items-start py-8 border-b border-[#1A1A1A] gap-4 tablet:gap-6 transition-colors hover:bg-[#0D0D0D] tablet:hover:-mx-10 tablet:hover:px-10">
                <span className="font-mono text-mono-xs tracking-[0.1em] text-[#333] pt-1 group-hover:text-lime transition-colors group-hover:glitch-hover relative">
                  {m.num} —
                  {i === 1 && <span className="absolute -top-4 -left-2 handwritten text-[10px] rotate-[-15deg] opacity-60 whitespace-nowrap">Fundamental.</span>}
                </span>
                <div>
                  <div className="font-barlow text-h2 font-bold uppercase tracking-[0.05em] mb-1.5 group-hover:text-white transition-colors">{m.name}</div>
                  <div className="font-barlow text-body font-light text-[#888] leading-[1.4] group-hover:text-[#ccc] transition-colors">{m.desc}</div>
                </div>
                <span className={`font-mono text-mono-xs tracking-[0.15em] uppercase px-2.5 py-1 rounded-full whitespace-nowrap self-start ${m.outline ? 'bg-transparent text-[#333] border border-[#333]' : 'bg-lime text-black'}`}>
                  {m.tag}
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

const QuoteBand = () => (
  <div className="bg-lime py-[var(--space-lg)] overflow-hidden relative">
    <div className="container-custom relative">
      <Reveal>
        <div className="max-w-[900px]">
          <div className="font-mono text-mono-xs tracking-[0.2em] uppercase text-[#666] mb-6">Brother — Filosofía</div>
          <div className="font-bebas text-display leading-[0.9] text-black tracking-[-0.01em]">
            Creativx<br />
            se es las 24 hs<br />
            <em className="font-barlow italic font-light text-[0.7em]">del día.</em>
          </div>
        </div>
      </Reveal>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 font-bebas text-[clamp(150px,25vw,280px)] text-black/10 leading-none pointer-events-none select-none">B</div>
    </div>
  </div>
);

const ForWho = () => (
  <section className="border-b border-[#222]">
    <div className="container-custom py-[var(--space-md)] grid grid-cols-1 desktop:grid-cols-2 gap-10 desktop:gap-16">
      <Reveal>
        <div>
          <div className="font-mono text-mono-xs tracking-[0.2em] uppercase text-lime mb-6">¿Para quién es?</div>
          <h2 className="font-bebas text-h1 leading-[0.92] tracking-[-0.01em]">Esto es para vos si ya creás.<br />Y querés crecer.</h2>
        </div>
      </Reveal>
      <ul className="list-none flex flex-col">
        {[
          "Diseñadores que quieren <strong>pasar de ejecutar a dirigir</strong>.",
          "Creativos con feeling visual pero sin <strong>metodología.</strong>",
          "Personas que hacen contenido y quieren darle <strong>peso conceptual.</strong>",
          "Gente que quiere entrar a una agencia <strong>con el book listo.</strong>",
          "Profesionales que necesitan validar su criterio <strong>en la industria real.</strong>",
        ].map((item, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <li className="flex items-start gap-4 py-5 border-b border-[#1A1A1A] first:border-t">
              <span className="font-mono text-mono-xs text-lime mt-1 flex-shrink-0">→</span>
              <span className="font-barlow text-body font-normal leading-[1.4] text-[#ccc]" dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

const ProfeSection = () => (
  <div className="border-b border-[#222]">
    <div className="container-custom py-[var(--space-md)] flex flex-col tablet:flex-row items-center gap-10 tablet:gap-15">
      <Reveal>
        <div className="w-[100px] h-[100px] tablet:w-[120px] tablet:h-[120px] rounded-full border border-[#333] bg-[#111] flex items-center justify-center flex-shrink-0 font-bebas text-h2 tablet:text-h1 text-lime">DA</div>
      </Reveal>
      <Reveal delay={0.2}>
        <div className="text-center tablet:text-left">
          <div className="font-mono text-mono-xs tracking-[0.2em] uppercase text-lime mb-2">Tu profe — Activo en la industria</div>
          <div className="font-bebas text-h1 leading-none mb-2">Director de Arte</div>
          <div className="font-barlow text-body font-light text-[#888] max-w-[600px] leading-[1.5]">
            Profes de McCann, BBDO, MRM y las agencias que mueven Chile. Gente que no viene a contar lo que leyó, sino lo que vivió adentro de un brief.
          </div>
        </div>
      </Reveal>
    </div>
  </div>
);

const TeacherCard = ({ teacher, index, reverse = false }: { teacher: any, index: number, reverse?: boolean, key?: React.Key }) => (
  <div className="border-b border-[#222] bg-[#050505] relative overflow-hidden">
    <div className="container-custom py-12 desktop:py-16 relative z-10">
      <div className={`flex flex-col ${reverse ? 'desktop:flex-row-reverse' : 'desktop:flex-row'} gap-8 desktop:gap-16 items-center`}>
        
        {/* Name & Info Block */}
        <div className="flex-1">
          <Reveal>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-lime text-mono-xs tracking-widest">0{index + 1} //</span>
              <span className="font-mono text-mono-xs tracking-[0.3em] uppercase text-[#555]">{teacher.sectionTitle}</span>
            </div>
            
            <h2 className="font-bebas text-h1 leading-[0.8] tracking-tight mb-6 group cursor-default">
              {teacher.name.split(' ')[0]}<br />
              <span className="text-transparent text-stroke-lime group-hover:text-lime transition-colors duration-500">{teacher.name.split(' ')[1]}</span>
            </h2>

            <div className="max-w-[500px]">
              <p className="font-mono text-mono-xs tracking-wider uppercase text-lime mb-4 border-b border-[#222] pb-3">
                {teacher.role}
              </p>
              <p className="font-barlow text-body font-light leading-relaxed text-[#999] mb-6">
                {teacher.description}
              </p>
              
              <div className="flex items-center gap-6">
                <a 
                  href={teacher.socialLink} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brother !px-4 !py-2 !text-sm flex items-center gap-3"
                >
                  {teacher.socialIcon === 'linkedin' ? 'LinkedIn' : 'Bēhance'}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Photo Block - Smaller and more compact */}
        <Reveal delay={0.2} className="w-full tablet:w-[280px] desktop:w-[220px] flex-shrink-0">
          <div className="relative group">
            {/* Decorative Borders */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t border-l border-lime z-20" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b border-r border-lime z-20" />
            
            <div className="relative overflow-hidden aspect-[4/5] shadow-xl shadow-black border border-white/5">
              <img 
                src={teacher.image} 
                alt={teacher.name} 
                className="w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 scale-105 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-lime/20 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            </div>

            {/* Industrial Caption */}
            <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-md px-2 py-1 border border-[#333] z-30">
              <span className="font-mono text-mono-xs tracking-widest uppercase text-lime">
                {teacher.name} // 2026
              </span>
            </div>
          </div>
        </Reveal>

      </div>
    </div>

    {/* Background Text */}
    <div className={`absolute bottom-0 ${reverse ? 'left-10' : 'right-10'} font-bebas text-display text-white/[0.02] leading-none pointer-events-none select-none z-0`}>
      {teacher.name.split(' ')[0]}
    </div>
  </div>
);

const Methodology = () => (
  <section className="border-b border-[#222] bg-[#080808] relative overflow-hidden">
    <div className="absolute top-0 right-0 font-bebas text-display text-white/[0.02] leading-none pointer-events-none select-none animate-float">CRAFT</div>
    <div className="container-custom py-[var(--space-md)] relative z-10">
      <div className="flex flex-col tablet:flex-row justify-between items-start tablet:items-end gap-8 mb-16 relative">
        <Reveal>
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-xs tracking-[0.2em] uppercase text-[#666]">Nuestra Metodología</span>
            <h2 className="font-bebas text-h1 leading-none tracking-tighter uppercase">
              CÓMO <span className="font-black italic text-lime glitch-hover">PENSAMOS.</span>
            </h2>
          </div>
        </Reveal>
        {/* Creative Stamp */}
        <div className="absolute top-0 right-0 stamp-effect text-xs hidden desktop:block">Original // Brother</div>
        
        <Reveal delay={0.2}>
          <p className="font-barlow text-body text-[#888] max-w-[400px] leading-relaxed">
            Nuestra metodología no es teórica. Es un entrenamiento intensivo diseñado para romper tus límites creativos.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-0 border border-[#222]">
        {[
          { title: "Pensamiento Crítico", desc: "No aceptamos lo obvio. Cuestionamos cada brief para encontrar el ángulo visual que nadie vio.", size: "col-span-1" },
          { title: "Craft de Elite", desc: "Dominio técnico absoluto. Desde la tipografía hasta el color, cada pixel tiene una intención.", size: "col-span-1" },
          { title: "Feedback Real", desc: "Tus trabajos son revisados por directores de arte que hoy están liderando las mejores agencias.", size: "col-span-1" },
          { title: "Book Profesional", desc: "Tu portafolio es tu arma. Lo construimos desde el día uno con estándares de industria global.", size: "desktop:col-span-2" },
          { title: "Campaña Real", desc: "Trabajamos sobre briefs reales, con tiempos reales y exigencia real.", size: "col-span-1" }
        ].map((item, i) => (
          <Reveal key={i} delay={0.2 + i * 0.1} className={item.size}>
            <div className="p-8 border-b tablet:border-b border-[#222] tablet:border-r last:border-r-0 hover:bg-lime hover:text-black transition-all duration-500 group h-full">
              <div className="font-bebas text-h2 mb-4 group-hover:translate-x-2 transition-transform">{item.title}</div>
              <p className="font-barlow text-body text-[#888] group-hover:text-black/80 leading-relaxed">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const IdeaCritique = () => {
  const [idea, setIdea] = useState('');
  const [critique, setCritique] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCritique = async () => {
    if (!idea.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const result = await critiqueIdea(idea);
      setCritique(result || 'SISTEMA OFFLINE.');
    } catch (error) {
      setCritique('ERROR EN LA TRANSMISIÓN.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-black relative overflow-hidden border-y border-white/5">
      <div className="absolute top-0 left-0 w-full h-full brother-grid opacity-10"></div>
      
      <div className="container-custom relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header: Recipe 1 Aesthetic */}
          <div className="flex flex-col tablet:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-[1px] bg-lime"></div>
                <span className="font-mono text-mono-xs text-lime tracking-[0.3em] uppercase">Workbench // 01</span>
              </div>
              <h2 className="font-bebas text-display text-white leading-none tracking-tight">
                CRÍTICA <span className="text-lime italic">BRUTAL</span>
              </h2>
              <p className="font-barlow text-lg text-[#888] mt-4 leading-relaxed">
                No estamos acá para decirte que todo está bien. Estamos acá para que tu idea sea <span className="text-white">IMBATIBLE</span>. Subí tu concepto y recibí el feedback del Head of Art AI.
              </p>
            </div>
            <div className="font-mono text-[10px] text-[#444] text-right hidden tablet:block">
              SYSTEM_STATUS: ACTIVE<br />
              LATENCY: 12ms<br />
              CREATIVE_CORE: STABLE<br />
              <span className="text-lime/50">IDEAS_CRITIQUED_TODAY: 142</span>
            </div>
          </div>

          <div className="grid desktop:grid-cols-2 gap-1">
            {/* Input Area: Recipe 3 Aesthetic */}
            <div className="bg-[#0a0a0a] border border-white/10 p-8 relative group">
              <div className="absolute top-4 right-4 font-mono text-[8px] text-[#333] group-hover:text-lime transition-colors">INPUT_FIELD</div>
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="ESCRIBÍ TU IDEA ACÁ... (SÉ BREVE, SÉ DIRECTO)"
                className="w-full h-64 bg-transparent border-none font-mono text-sm text-white placeholder:text-[#222] focus:ring-0 resize-none uppercase tracking-wider leading-relaxed"
              />
              <div className="mt-8 flex justify-between items-center">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-lime rounded-full"></div>
                  <div className="w-2 h-2 bg-[#222] rounded-full"></div>
                  <div className="w-2 h-2 bg-[#222] rounded-full"></div>
                </div>
                <button
                  onClick={handleCritique}
                  disabled={isLoading}
                  className="bg-lime text-black font-bebas text-2xl px-10 py-3 hover:bg-white transition-all disabled:opacity-50 relative overflow-hidden group"
                >
                  <span className="relative z-10">{isLoading ? 'PROCESANDO...' : 'DESTRUIR MI IDEA'}</span>
                  <motion.div 
                    className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                  />
                </button>
              </div>
            </div>

            {/* Output Area: Recipe 3 Aesthetic */}
            <div className="bg-[#050505] border border-white/10 p-8 relative min-h-[400px] flex flex-col">
              <div className="absolute top-4 right-4 font-mono text-[8px] text-[#333]">OUTPUT_LOG</div>
              <div className="flex-1 font-mono text-xs text-[#aaa] leading-relaxed overflow-y-auto pr-4 custom-scrollbar">
                {critique ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-lime mb-4">
                      <Terminal className="w-4 h-4" />
                      <span className="text-[10px] tracking-widest">FEEDBACK_RECEIVED:</span>
                    </div>
                    <p className="whitespace-pre-wrap uppercase tracking-wide">{critique}</p>
                  </motion.div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center opacity-20 grayscale">
                    <Brain className="w-16 h-16 mb-4 animate-pulse" />
                    <p className="text-center tracking-[0.2em]">ESPERANDO TRANSMISIÓN...</p>
                  </div>
                )}
              </div>
              
              {/* Decorative Bottom Rail */}
              <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center opacity-30">
                <div className="font-mono text-[8px] tracking-widest">ART_DIR_v2.6 // BROTHER</div>
                <div className="flex gap-4">
                  <div className="w-1 h-4 bg-lime/50"></div>
                  <div className="w-1 h-4 bg-lime/30"></div>
                  <div className="w-1 h-4 bg-lime/10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TeachersSection = () => {
  const teachers = [
    // ... (teachers data remains same)
  ];

  return (
    <section id="profesores" className="border-t border-[#222]">
      <div className="container-custom py-12 desktop:py-16 border-b border-[#222] brother-grid">
        <Reveal>
          <div className="flex flex-col tablet:flex-row tablet:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-mono-xs tracking-[0.3em] uppercase text-lime mb-3">Nuestros Profesores</div>
              <h2 className="font-bebas text-display leading-[0.8] tracking-tight group">
                STAFF DE <br />
                <span className="text-transparent text-stroke-lime hover:text-lime transition-colors duration-700 cursor-default">ELITE.</span>
              </h2>
            </div>
            <p className="font-barlow text-body text-[#666] max-w-[350px] leading-relaxed">
              No son académicos. Son profesionales que hoy están liderando las agencias más premiadas de Chile y el mundo.
            </p>
          </div>
        </Reveal>
      </div>
      
      {teachers.map((teacher, i) => (
        <TeacherCard key={i} teacher={teacher} index={i} reverse={i % 2 !== 0} />
      ))}
    </section>
  );
};

const CTASection = () => (
  <section className="grid grid-cols-1 desktop:grid-cols-2 min-h-[50vh] border-t border-[#222]">
    <div className="bg-lime p-8 tablet:p-16 flex flex-col justify-between relative overflow-hidden group">
      <div className="absolute bottom-[-40px] right-[-40px] font-bebas text-display leading-none text-black/5 pointer-events-none select-none group-hover:scale-110 transition-transform duration-1000">→</div>
      <Reveal>
        <div className="mb-10">
          <div className="font-mono text-mono-xs tracking-[0.3em] uppercase text-black/60 mb-6">DIPLOMADO 2026 — CUPOS LIMITADOS</div>
          <h2 className="font-bebas text-h1 text-black leading-[0.82] tracking-[-0.02em] relative z-10">LIDERA<br />LA INDUSTRIA.</h2>
        </div>
      </Reveal>
      <Reveal delay={0.3}>
        <a href="#" className="btn-brother !px-6 !py-3 !text-h3 inline-flex items-center gap-4 self-start relative z-10">
          Matricúlate ahora
          <ArrowRight className="w-5 h-5" />
        </a>
      </Reveal>
    </div>
    <div className="bg-dim p-8 tablet:p-16 flex flex-col justify-between border-t desktop:border-t-0 desktop:border-l border-[#222] brother-grid">
      <ul className="list-none flex flex-col">
        {[
          { k: "Formato", v: "Presencial + Online" },
          { k: "Duración", v: "24 Sesiones" },
          { k: "Certificación", v: "Head of Art" },
          { k: "Cupos", v: "Limitados", lime: true },
          { k: "Pago", v: "Hasta 12 cuotas" },
        ].map((d, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <li className="flex justify-between items-baseline py-5 border-b border-[#252525] first:border-t hover:bg-white/5 transition-colors px-2">
              <span className="font-mono text-mono-xs tracking-[0.2em] uppercase text-[#666]">{d.k}</span>
              <span className={`font-bebas text-h3 tracking-wider uppercase ${d.lime ? 'text-lime' : 'text-white'}`}>{d.v}</span>
            </li>
          </Reveal>
        ))}
      </ul>
      <Reveal delay={0.6}>
        <div className="mt-10">
          <p className="font-mono text-mono-xs tracking-[0.15em] uppercase text-[#444] leading-[2]">
            Escuela de creatividad más premiada de Chile.<br />
            16 años formando creativos de la industria.<br />
            <span className="text-lime">#BROTHERSANTIAGO</span>
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

const AdmissionInfo = () => (
  <section id="matricula" className="border-t border-[#222] bg-black relative overflow-hidden">
    {/* Background Grid & Noise */}
    <div className="absolute inset-0 brother-grid opacity-20 pointer-events-none"></div>
    
    <div className="container-custom py-24 desktop:py-40 relative z-10">
      <div className="grid grid-cols-1 desktop:grid-cols-12 gap-16 desktop:gap-8">
        
        {/* Left Column: The Hook (Neuromarketing: Emotional Trigger) */}
        <div className="desktop:col-span-4 flex flex-col gap-8">
          <Reveal>
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-[2px] bg-lime"></div>
              <span className="font-mono text-mono-xs tracking-[0.3em] uppercase text-lime font-bold">Admisión 2026 // Abierta</span>
            </div>
          </Reveal>
          
          <Reveal delay={0.1}>
            <h2 className="font-barlow font-light text-h1 text-white leading-[0.85] tracking-tighter uppercase flex flex-col">
              <span className="opacity-50">ES HORA DE</span>
              <span className="font-black italic text-lime glitch-hover text-[1.2em]">HACKEAR TU</span>
              <span className="font-black text-white">PORTAFOLIO.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="p-6 border-l-2 border-lime bg-white/5 backdrop-blur-sm relative group">
              <div className="absolute -top-3 -right-3 stamp-effect text-[10px]">Cupos Críticos</div>
              <p className="font-barlow text-body text-[#999] leading-relaxed">
                No es un curso. Es un <strong className="text-white">entrenamiento de alto rendimiento</strong> para quienes buscan liderar departamentos de arte. 24 sesiones que separan a los que hacen de los que dirigen.
              </p>
            </div>
          </Reveal>

          {/* Industrial Tag */}
          <div className="mt-auto hidden desktop:block">
            <div className="flex items-center gap-2 font-mono text-[8px] text-[#333] tracking-[0.4em] uppercase">
              <ShieldCheck className="w-3 h-3" /> Secure_Enrollment_v2.6
            </div>
          </div>
        </div>

        {/* Center Column: The Logistics (Neuromarketing: Logical Justification) */}
        <div className="desktop:col-span-4 flex flex-col gap-12 border-x border-[#222] desktop:px-12">
          <Reveal delay={0.3}>
            <div className="space-y-8">
              <div>
                <h3 className="font-bebas text-h3 tracking-widest text-white mb-6 uppercase flex items-center gap-3">
                  <Terminal className="w-5 h-5 text-lime" /> Hoja de Ruta
                </h3>
                <ul className="font-mono text-mono-sm text-[#777] space-y-4">
                  <li className="flex justify-between border-b border-[#1A1A1A] pb-2">
                    <span className="text-white">INICIO</span>
                    <span className="text-off-white">27 ABR 2026</span>
                  </li>
                  <li className="flex justify-between border-b border-[#1A1A1A] pb-2">
                    <span className="text-white">TÉRMINO</span>
                    <span className="text-off-white">15 JUL 2026</span>
                  </li>
                  <li className="flex justify-between border-b border-[#1A1A1A] pb-2">
                    <span className="text-white">HORARIO</span>
                    <span className="text-off-white">LUN & MIÉ // 19:30</span>
                  </li>
                  <li className="flex justify-between border-b border-[#1A1A1A] pb-2">
                    <span className="text-white">MODALIDAD</span>
                    <span className="text-off-white">PRESENCIAL</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bebas text-h3 tracking-widest text-white mb-6 uppercase">Perfil del Postulante</h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "Diseñadores & Publicistas",
                    "Directores de Arte Jr.",
                    "Creativos Visuales",
                    "Profesionales Afines"
                  ].map((req, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-[#0A0A0A] border border-[#1A1A1A] group hover:border-lime transition-colors">
                      <div className="w-1.5 h-1.5 bg-lime rounded-full group-hover:scale-150 transition-transform"></div>
                      <span className="font-barlow text-small text-[#999] group-hover:text-white transition-colors uppercase tracking-wider">{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: The Action (Neuromarketing: Risk Reversal & Scarcity) */}
        <div className="desktop:col-span-4 flex flex-col gap-10">
          <Reveal delay={0.4}>
            <div className="bg-lime p-8 text-black relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-2 font-mono text-[8px] opacity-20 group-hover:opacity-40 transition-opacity">INV_STMT_026</div>
              <h3 className="font-bebas text-h2 mb-6 leading-none tracking-tight">INVERSIÓN PROFESIONAL</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-end border-b border-black/10 pb-2">
                  <span className="font-mono text-mono-xs uppercase font-bold">Matrícula</span>
                  <span className="font-bebas text-h3">$140.000 CLP</span>
                </div>
                <div className="flex justify-between items-end border-b border-black/10 pb-2">
                  <span className="font-mono text-mono-xs uppercase font-bold">Arancel</span>
                  <span className="font-bebas text-h3">$1.410.000 CLP</span>
                </div>
                <p className="font-mono text-[9px] uppercase tracking-tighter opacity-70">
                  * Pago de arancel sujeto a confirmación de quórum.
                </p>
              </div>
              
              <a 
                href="#" 
                className="w-full bg-black text-lime font-bebas text-h3 py-5 px-8 flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all duration-500 shadow-[0px_0px_30px_rgba(203,251,4,0.3)] group"
              >
                <ShoppingCart className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                RESERVAR MI CUPO
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="flex flex-col gap-6">
              {/* Trust Seal (Risk Reversal) */}
              <div className="flex items-start gap-4 p-5 border border-[#222] bg-[#050505] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-lime/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
                <ShieldCheck className="w-8 h-8 text-lime flex-shrink-0 relative z-10" />
                <div className="relative z-10">
                  <h4 className="font-bebas text-h3 text-white mb-1 tracking-wider">GARANTÍA BROTHER</h4>
                  <p className="font-barlow text-[11px] text-[#666] leading-relaxed">
                    Tu inversión está protegida. Si el programa no cuenta con el mínimo de inscritos, devolvemos el <strong className="text-white">100% de tu dinero</strong> de forma inmediata y sin burocracia.
                  </p>
                </div>
              </div>

              {/* Social Proof Hook */}
              <div className="flex items-center gap-4 px-2">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-[#222] overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <span className="font-mono text-[8px] text-[#444] uppercase tracking-widest">
                  +2.5k Egresados <br /> Liderando la industria
                </span>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </div>

    {/* Bottom Decorative Rail */}
    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-lime/20 to-transparent"></div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-[#222] bg-ink pt-20 pb-10">
    <div className="container-custom">
      <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 desktop:col-span-2">
          <div className="font-bebas text-display leading-none mb-8">SANTIAGO<br /><span className="text-lime">DE CHILE.</span></div>
          <p className="font-mono text-mono-sm tracking-[0.2em] uppercase text-[#666] max-w-[400px]">
            La escuela de creatividad más premiada del país. Formando los directores de arte que hoy lideran la industria.
          </p>
        </div>
        
        <div>
          <div className="font-mono text-mono-xs tracking-[0.2em] uppercase text-lime mb-6">Contacto</div>
          <ul className="flex flex-col gap-4">
            <li><a href="mailto:hola@brothersantiago.cl" className="font-barlow text-h3 hover:text-lime transition-colors">hola@brothersantiago.cl</a></li>
            <li><a href="tel:+56900000000" className="font-barlow text-h3 hover:text-lime transition-colors">+56 9 0000 0000</a></li>
            <li className="font-barlow text-[#666]">Av. Providencia 1234, Santiago.</li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-mono-xs tracking-[0.2em] uppercase text-lime mb-6">Social</div>
          <div className="flex gap-4">
            {[
              { icon: <Instagram className="w-5 h-5" />, link: "#" },
              { icon: <Linkedin className="w-5 h-5" />, link: "#" },
              { icon: <Twitter className="w-5 h-5" />, link: "#" }
            ].map((social, i) => (
              <a key={i} href={social.link} className="w-12 h-12 border border-[#333] flex items-center justify-center hover:border-lime hover:text-lime transition-all">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col tablet:flex-row justify-between items-center pt-10 border-t border-[#222] gap-6">
        <span className="font-mono text-mono-xs tracking-[0.15em] uppercase text-[#333]">© 2026 Brother Ad School — Santiago</span>
        <div className="flex gap-8">
          <a href="#" className="font-mono text-mono-xs tracking-[0.15em] uppercase text-[#333] hover:text-lime">Privacy Policy</a>
          <a href="#" className="font-mono text-mono-xs tracking-[0.15em] uppercase text-[#333] hover:text-lime">Terms of Service</a>
        </div>
        <span className="font-mono text-mono-xs tracking-[0.15em] uppercase text-lime animate-pulse">#ESCUELADECREATIV@</span>
      </div>
    </div>
  </footer>
);

const CreativeMarquee = () => {
  const words = ["CREATIVIDAD", "DISRUPCIÓN", "DIRECCIÓN DE ARTE", "HACK THE SYSTEM", "BROTHER SANTIAGO", "NO ES UNA ACADEMIA", "ES INDUSTRIA", "CRAFT", "CONCEPTUALIZACIÓN"];
  return (
    <div className="bg-white py-4 overflow-hidden border-y-2 border-black">
      <div className="flex whitespace-nowrap animate-ticker">
        {[...words, ...words, ...words].map((word, i) => (
          <span key={i} className="font-bebas text-h2 text-black px-10 flex items-center gap-4">
            {word} <span className="w-2 h-2 bg-black rounded-full"></span>
          </span>
        ))}
      </div>
    </div>
  );
};

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 right-0 z-[150] tablet:hidden bg-ink border-t border-[#222] p-4 flex items-center justify-between gap-4"
        >
          <div className="flex flex-col">
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-lime">Cupos Limitados</span>
            <span className="font-bebas text-h3 text-white uppercase">Abril 2026</span>
          </div>
          <a href="#matricula" className="bg-lime text-black px-6 py-3 font-bebas text-h3 tracking-wider uppercase flex items-center gap-2">
            Matricularme <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-lime selection:text-black relative">
      <CustomCursor />
      <Ticker />
      <Hero />
      <Statement />
      <SmartStats />
      <Methodology />
      <IdeaCritique />
      <CreativeChallenge />
      <VideoSection />
      <Curriculum />
      <QuoteBand />
      <TeachersSection />
      <ForWho />
      <AdmissionInfo />
      <CreativeMarquee />
      <CTASection />
      <Footer />
      <CreativeAssistant />
      <StickyCTA />
    </div>
  );
}
