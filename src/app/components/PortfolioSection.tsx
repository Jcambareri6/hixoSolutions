import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const projects = [
  {
    name: "E-commerce Local",
    industry: "Retail",
    challenge: "Necesitaban vender online sin complejidades técnicas",
    solution: "Plataforma simple con gestión de inventario integrada",
    technologies: ["React", "Node.js", "Stripe", "PostgreSQL"],
    result: "Capacidad de escalar a 1000+ productos",
    image: "https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzAxNTMzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "Sistema de Reservas",
    industry: "Hospitalidad",
    challenge: "Gestión manual de citas generaba errores y pérdida de clientes",
    solution: "Sistema automatizado con confirmaciones y recordatorios",
    technologies: ["Next.js", "Prisma", "Tailwind", "Twilio"],
    result: "85% reducción en no-shows",
    image: "https://images.unsplash.com/photo-1665360786531-28f152b73086?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwb2ZmaWNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzAxNTA3OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "App de Delivery",
    industry: "Food & Beverage",
    challenge: "Dependencia de plataformas de terceros con altas comisiones",
    solution: "App móvil propia con sistema de tracking en tiempo real",
    technologies: ["React Native", "Firebase", "Google Maps API"],
    result: "30% ahorro en comisiones mensuales",
    image: "https://images.unsplash.com/photo-1758411898021-ef0dadaaa295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcwMTI3MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "Dashboard Analítico",
    industry: "Marketing",
    challenge: "Datos dispersos en múltiples herramientas",
    solution: "Panel unificado con métricas en tiempo real",
    technologies: ["Vue.js", "D3.js", "Express", "MongoDB"],
    result: "90% menos tiempo en reportes",
    image: "https://images.unsplash.com/photo-1642522029691-029b5a432954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcwMTI4MDIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function PortfolioSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[currentIndex];

  return (
    <section className="py-24 bg-[#E4EEE3]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#151618] mb-4">
            Casos de Estudio
          </h2>
          <p className="text-xl text-[#3F434C] max-w-2xl mx-auto">
            Proyectos que demuestran nuestra capacidad de resolver problemas reales
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="grid lg:grid-cols-2">
                {/* Image */}
                <div className="relative h-80 lg:h-auto">
                  <img
                    src={currentProject.image}
                    alt={currentProject.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#E24A32] text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {currentProject.industry}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-[#151618] mb-6">
                    {currentProject.name}
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="text-sm uppercase tracking-wide text-[#E24A32] font-semibold mb-2">
                        Desafío
                      </h4>
                      <p className="text-[#3F434C]">{currentProject.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-sm uppercase tracking-wide text-[#E24A32] font-semibold mb-2">
                        Solución
                      </h4>
                      <p className="text-[#3F434C]">{currentProject.solution}</p>
                    </div>

                    <div>
                      <h4 className="text-sm uppercase tracking-wide text-[#E24A32] font-semibold mb-2">
                        Resultado
                      </h4>
                      <p className="text-[#151618] font-semibold text-lg">
                        {currentProject.result}
                      </p>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-sm uppercase tracking-wide text-[#BAC1B9] mb-3">
                      Tecnologías
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentProject.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-[#E4EEE3] text-[#3F434C] rounded-md text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="group flex items-center gap-2 text-[#E24A32] font-semibold hover:gap-3 transition-all">
                    Ver proceso completo
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#E24A32] hover:bg-[#E24A32] hover:text-white transition-all z-10"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#E24A32] hover:bg-[#E24A32] hover:text-white transition-all z-10"
            aria-label="Next project"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-2 rounded-full transition-all ${
                idx === currentIndex
                  ? "w-8 bg-[#E24A32]"
                  : "w-2 bg-[#BAC1B9] hover:bg-[#E24A32]/50"
              }`}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
