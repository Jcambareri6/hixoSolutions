import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, Globe, Smartphone, Cloud, Layers } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";

// Opciones del selector
const projectOptions = [
  {
    id: "web",
    icon: Globe,
    label: "Web",
    description: "Desarrollamos webs que convierten visitantes en clientes.",
    color: "#E24A32",
  },
  {
    id: "movil",
    icon: Smartphone,
    label: "App Móvil",
    description: "Creamos apps que tus usuarios van a amar usar.",
    color: "#3F434C",
  },
  {
    id: "saas",
    icon: Cloud,
    label: "SaaS",
    description: "Construimos plataformas escalables para tu negocio.",
    color: "#E24A32",
  },
  {
    id: "sistema",
    icon: Layers,
    label: "Sistema",
    description: "Automatizamos tus procesos con software a medida.",
    color: "#3F434C",
  },
];

// Nodos de la ilustración (cambian según selección)
const illustrationNodes: Record<string, { cx: number; cy: number; r: number }[]> = {
  web: [
    { cx: 150, cy: 80, r: 25 },
    { cx: 80, cy: 150, r: 18 },
    { cx: 220, cy: 150, r: 18 },
    { cx: 120, cy: 220, r: 15 },
    { cx: 180, cy: 220, r: 15 },
    { cx: 150, cy: 150, r: 35 },
  ],
  movil: [
    { cx: 150, cy: 60, r: 20 },
    { cx: 150, cy: 140, r: 40 },
    { cx: 150, cy: 230, r: 20 },
    { cx: 80, cy: 140, r: 12 },
    { cx: 220, cy: 140, r: 12 },
  ],
  saas: [
    { cx: 150, cy: 70, r: 30 },
    { cx: 70, cy: 150, r: 22 },
    { cx: 230, cy: 150, r: 22 },
    { cx: 100, cy: 230, r: 18 },
    { cx: 200, cy: 230, r: 18 },
    { cx: 150, cy: 170, r: 15 },
  ],
  sistema: [
    { cx: 80, cy: 80, r: 20 },
    { cx: 220, cy: 80, r: 20 },
    { cx: 80, cy: 220, r: 20 },
    { cx: 220, cy: 220, r: 20 },
    { cx: 150, cy: 150, r: 30 },
  ],
};

export function HeroSection() {
  const [selected, setSelected] = useState("web");
  const [hasScrolled, setHasScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const screen2Ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const screen1Opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const screen1Y = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

  // Auto-scroll después de 4 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasScrolled && screen2Ref.current) {
        screen2Ref.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 4000);

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setHasScrolled(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasScrolled]);

  const scrollToScreen2 = () => {
    screen2Ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const currentOption = projectOptions.find((o) => o.id === selected)!;
  const currentNodes = illustrationNodes[selected];

  return (
    <div ref={containerRef} id="hero" className="snap-y snap-mandatory h-screen overflow-y-auto">
      {/* PANTALLA 1: Futurista Digital - Inspirado en Linear/Stripe/Vercel */}
      <motion.section
        style={{ opacity: screen1Opacity, y: screen1Y }}
        className="snap-start relative h-screen flex items-center justify-center overflow-hidden bg-[#fafafa]"
      >
        {/* Grid de fondo - estilo blueprint/matrix */}
        <div className="absolute inset-0 overflow-hidden">
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#151618" strokeWidth="0.5" opacity="0.06" />
              </pattern>
              <pattern id="gridSmall" width="15" height="15" patternUnits="userSpaceOnUse">
                <path d="M 15 0 L 0 0 0 15" fill="none" stroke="#151618" strokeWidth="0.3" opacity="0.03" />
              </pattern>
              <radialGradient id="fadeGrid" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
              <mask id="gridMask">
                <rect width="100%" height="100%" fill="url(#fadeGrid)" />
              </mask>
            </defs>
            <rect width="100%" height="100%" fill="url(#gridSmall)" mask="url(#gridMask)" />
            <rect width="100%" height="100%" fill="url(#grid)" mask="url(#gridMask)" />
          </svg>
        </div>

        {/* Gradiente spotlight central */}
        <div className="absolute inset-0">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-30"
            style={{
              background: "radial-gradient(circle, #E24A32 0%, transparent 50%)",
              filter: "blur(100px)"
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-1/2 opacity-40"
            style={{
              background: "linear-gradient(to top, #151618 0%, transparent 100%)",
              filter: "blur(60px)"
            }}
          />
        </div>

        {/* Elementos futuristas */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">

          {/* Orbital System - izquierda */}
          <div className="absolute top-[20%] left-[8%]">
            <motion.div
              className="relative w-40 h-40"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {/* Órbita exterior */}
              <div className="absolute inset-0 rounded-full border border-[#151618]/10" />
              {/* Órbita media */}
              <div className="absolute inset-4 rounded-full border border-[#151618]/15" />
              {/* Órbita interior */}
              <div className="absolute inset-8 rounded-full border border-[#E24A32]/20" />
              {/* Núcleo */}
              <motion.div
                className="absolute inset-[70px] rounded-full bg-gradient-to-br from-[#E24A32] to-[#151618]"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              {/* Partícula orbitando */}
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E24A32]"
                style={{ boxShadow: "0 0 10px #E24A32" }}
              />
            </motion.div>
          </div>

          {/* Data nodes conectados - derecha */}
          <svg className="absolute top-[15%] right-[5%] w-48 h-48">
            {/* Líneas de conexión */}
            <motion.line
              x1="24" y1="24" x2="96" y2="72"
              stroke="#151618"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.line
              x1="96" y1="72" x2="168" y2="48"
              stroke="#151618"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            />
            <motion.line
              x1="96" y1="72" x2="72" y2="144"
              stroke="#E24A32"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            />
            <motion.line
              x1="72" y1="144" x2="144" y2="168"
              stroke="#151618"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            />
            {/* Nodos */}
            <motion.circle cx="24" cy="24" r="4" fill="#151618" animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
            <motion.circle cx="96" cy="72" r="6" fill="#E24A32" animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ filter: "drop-shadow(0 0 6px #E24A32)" }} />
            <motion.circle cx="168" cy="48" r="4" fill="#151618" animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} />
            <motion.circle cx="72" cy="144" r="5" fill="#151618" animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} />
            <motion.circle cx="144" cy="168" r="4" fill="#E24A32" animate={{ opacity: [0.4, 0.7, 0.4] }} transition={{ duration: 2, repeat: Infinity, delay: 0.9 }} />
          </svg>

          {/* Floating particles */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                left: `${10 + (i * 7)}%`,
                top: `${20 + (i % 4) * 20}%`,
                backgroundColor: i % 3 === 0 ? "#E24A32" : "#151618",
                boxShadow: i % 3 === 0 ? "0 0 6px #E24A32" : "none"
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }}
            />
          ))}

          {/* Hexagon tech - izquierda abajo */}
          <motion.div
            className="absolute bottom-[15%] left-[10%]"
            animate={{ rotate: [0, 60, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="80" height="92" viewBox="0 0 80 92">
              <motion.path
                d="M40 0 L75 23 L75 69 L40 92 L5 69 L5 23 Z"
                fill="none"
                stroke="#151618"
                strokeWidth="1"
                animate={{ opacity: [0.1, 0.25, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.path
                d="M40 15 L62 30 L62 62 L40 77 L18 62 L18 30 Z"
                fill="none"
                stroke="#E24A32"
                strokeWidth="1"
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              />
              <motion.circle
                cx="40"
                cy="46"
                r="8"
                fill="#151618"
                animate={{ opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </svg>
          </motion.div>

          {/* Scan line animada */}
          <motion.div
            className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E24A32] to-transparent"
            initial={{ top: "20%", opacity: 0 }}
            animate={{
              top: ["20%", "80%", "20%"],
              opacity: [0, 0.4, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Data stream - derecha */}
          <div className="absolute top-[40%] right-[3%] flex flex-col gap-2">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="h-[2px] rounded-full bg-[#151618]"
                style={{ width: `${20 + Math.random() * 40}px` }}
                animate={{
                  opacity: [0.1, 0.3, 0.1],
                  scaleX: [1, 1.5, 1]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </div>

          {/* Glassmorphism card - abajo derecha */}
          <motion.div
            className="absolute bottom-[18%] right-[12%] w-32 h-20 rounded-xl"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(21,22,24,0.1)"
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="p-3 space-y-2">
              <motion.div
                className="h-1.5 w-12 rounded-full bg-[#E24A32]"
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="h-1 w-20 rounded-full bg-[#151618]/20" />
              <div className="h-1 w-16 rounded-full bg-[#151618]/10" />
            </div>
          </motion.div>

          {/* Código/terminal decorativo - izquierda */}
          <motion.div
            className="absolute top-[55%] left-[5%] font-mono text-[10px] text-[#151618]/20 space-y-1"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="flex items-center gap-1">
              <span className="text-[#E24A32]/40">{">"}</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                _
              </motion.span>
            </div>
            <div>init.project()</div>
            <div className="text-[#E24A32]/30">// success</div>
          </motion.div>

          {/* Corner accents */}
          <svg className="absolute top-6 left-6 w-12 h-12">
            <motion.path
              d="M0 12 L0 0 L12 0"
              fill="none"
              stroke="#151618"
              strokeWidth="2"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </svg>
          <svg className="absolute top-6 right-6 w-12 h-12">
            <motion.path
              d="M36 0 L48 0 L48 12"
              fill="none"
              stroke="#E24A32"
              strokeWidth="2"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            />
          </svg>
          <svg className="absolute bottom-6 left-6 w-12 h-12">
            <motion.path
              d="M0 36 L0 48 L12 48"
              fill="none"
              stroke="#E24A32"
              strokeWidth="2"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            />
          </svg>
          <svg className="absolute bottom-6 right-6 w-12 h-12">
            <motion.path
              d="M36 48 L48 48 L48 36"
              fill="none"
              stroke="#151618"
              strokeWidth="2"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            />
          </svg>
        </div>

        {/* Contenido central */}
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#151618] mb-6"
          >
            Tu competencia ya está{" "}
            <span className="text-[#E24A32]">online</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-2xl text-[#3F434C]/60 mb-16"
          >
            ¿Y vos?
          </motion.p>

          {/* Scroll indicator */}
          <motion.button
            onClick={scrollToScreen2}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col items-center gap-2 mx-auto text-[#3F434C]/50 hover:text-[#E24A32] transition-colors"
          >
            <span className="text-sm font-medium">Descubrí cómo</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-10 h-10 rounded-full border-2 border-current flex items-center justify-center"
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </div>

        {/* Timer visual */}
        {!hasScrolled && (
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-[#E24A32]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 4, ease: "linear" }}
          />
        )}
      </motion.section>

      {/* PANTALLA 2: Hero con Selector - Fondo oscuro con figuras */}
      <section
        ref={screen2Ref}
        className="snap-start relative min-h-screen flex items-center bg-[#151618] py-20 overflow-hidden"
      >
        {/* Gradiente animado de fondo */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 opacity-50"
            animate={{
              background: [
                "radial-gradient(ellipse at 20% 20%, #E24A32 0%, transparent 50%)",
                "radial-gradient(ellipse at 80% 80%, #E24A32 0%, transparent 50%)",
                "radial-gradient(ellipse at 50% 50%, #E24A32 0%, transparent 50%)",
                "radial-gradient(ellipse at 20% 20%, #E24A32 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            style={{ filter: "blur(100px)" }}
          />
        </div>

        {/* Formas geométricas sólidas flotantes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Círculo grande terracotta - arriba izquierda */}
          <motion.div
            className="absolute top-[10%] left-[5%] w-32 h-32 rounded-full bg-[#E24A32]"
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.05, 1],
              opacity: [0.5, 0.7, 0.5]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Círculo mediano honeydew - arriba derecha */}
          <motion.div
            className="absolute top-[15%] right-[10%] w-24 h-24 rounded-full bg-[#E4EEE3]"
            animate={{
              y: [0, 15, 0],
              x: [0, -10, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          {/* Rectángulo terracotta - izquierda centro */}
          <motion.div
            className="absolute top-[40%] left-[3%] w-16 h-40 rounded-2xl bg-[#E24A32]"
            animate={{
              rotate: [0, 5, 0, -5, 0],
              opacity: [0.4, 0.6, 0.4]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />

          {/* Círculo pequeño ash - centro izquierda */}
          <motion.div
            className="absolute top-[65%] left-[15%] w-12 h-12 rounded-full bg-[#BAC1B9]"
            animate={{
              y: [0, -25, 0],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />

          {/* Rectángulo grande honeydew - derecha */}
          <motion.div
            className="absolute top-[30%] right-[3%] w-20 h-48 rounded-2xl bg-[#E4EEE3]"
            animate={{
              y: [0, 20, 0],
              rotate: [0, -3, 0, 3, 0],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          />

          {/* Círculo grande abajo - izquierda */}
          <motion.div
            className="absolute bottom-[10%] left-[10%] w-28 h-28 rounded-full bg-[#E24A32]"
            animate={{
              x: [0, 15, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          />

          {/* Círculo mediano abajo - derecha */}
          <motion.div
            className="absolute bottom-[15%] right-[15%] w-20 h-20 rounded-full bg-[#BAC1B9]"
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
          />

          {/* Network lines */}
          <svg className="absolute inset-0 w-full h-full">
            <motion.line
              x1="8%" y1="25%" x2="18%" y2="65%"
              stroke="#E24A32"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.25 }}
              transition={{ duration: 2, delay: 0.5 }}
            />
            <motion.line
              x1="90%" y1="35%" x2="82%" y2="80%"
              stroke="#E4EEE3"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.15 }}
              transition={{ duration: 2, delay: 1 }}
            />
          </svg>
        </div>

        {/* Contenido */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Lado izquierdo: Selector */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[#E24A32] font-semibold mb-2"
              >
                HIXO SOLUTIONS
              </motion.p>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                ¿Qué necesitás desarrollar?
              </h2>
            </div>

            {/* Selector de opciones */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {projectOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selected === option.id;

                return (
                  <motion.button
                    key={option.id}
                    onClick={() => setSelected(option.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      isSelected
                        ? "border-[#E24A32] bg-[#E24A32]/20"
                        : "border-white/20 bg-white/5 hover:border-[#E24A32]/50 hover:bg-white/10"
                    }`}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 ${
                        isSelected
                          ? "bg-[#E24A32] text-white"
                          : "bg-white/10 text-white/70"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        isSelected ? "text-[#E24A32]" : "text-white/70"
                      }`}
                    >
                      {option.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Descripción dinámica */}
            <AnimatePresence mode="wait">
              <motion.p
                key={selected}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-xl text-white/70 leading-relaxed"
              >
                {currentOption.description}
              </motion.p>
            </AnimatePresence>

            {/* Métricas */}
            <div className="flex gap-8 text-sm text-white/50">
              <div>
                <span className="block text-2xl font-bold text-white">+50</span>
                proyectos
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">100%</span>
                satisfacción
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">24h</span>
                respuesta
              </div>
            </div>

            {/* CTA */}
            <motion.a
              href="#contacto"
              className="inline-flex items-center gap-3 bg-[#E24A32] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:brightness-110 transition-all"
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              Empezar proyecto
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </motion.div>

          {/* Lado derecho: Ilustración abstracta */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-[300px] h-[300px]">
              {/* SVG con nodos y conexiones */}
              <svg
                viewBox="0 0 300 300"
                className="w-full h-full"
              >
                {/* Líneas de conexión */}
                <AnimatePresence mode="wait">
                  <motion.g
                    key={`lines-${selected}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {currentNodes.map((node, i) =>
                      currentNodes.slice(i + 1).map((node2, j) => (
                        <motion.line
                          key={`line-${i}-${j}`}
                          x1={node.cx}
                          y1={node.cy}
                          x2={node2.cx}
                          y2={node2.cy}
                          stroke="#BAC1B9"
                          strokeWidth="1.5"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 0.4 }}
                          transition={{ duration: 0.8, delay: 0.1 * (i + j) }}
                        />
                      ))
                    )}
                  </motion.g>
                </AnimatePresence>

                {/* Nodos */}
                <AnimatePresence mode="wait">
                  <motion.g
                    key={`nodes-${selected}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {currentNodes.map((node, i) => (
                      <motion.circle
                        key={`node-${i}`}
                        cx={node.cx}
                        cy={node.cy}
                        r={node.r}
                        fill={i % 2 === 0 ? "#E24A32" : "#E4EEE3"}
                        stroke={i % 2 === 0 ? "#E24A32" : "#BAC1B9"}
                        strokeWidth="2"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: i % 2 === 0 ? 0.9 : 0.8 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.1 * i,
                          type: "spring",
                          stiffness: 200,
                        }}
                      />
                    ))}
                  </motion.g>
                </AnimatePresence>

                {/* Icono central */}
                <AnimatePresence mode="wait">
                  <motion.g
                    key={`icon-${selected}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <foreignObject x="125" y="125" width="50" height="50">
                      <div className="w-full h-full flex items-center justify-center">
                        <currentOption.icon className="w-8 h-8 text-white" />
                      </div>
                    </foreignObject>
                  </motion.g>
                </AnimatePresence>
              </svg>

              {/* Efecto glow de fondo */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#E24A32]/20 rounded-full blur-3xl" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
