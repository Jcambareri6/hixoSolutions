import { useState } from "react";
import { Code, Smartphone, Cloud, Plug, Lightbulb, Headphones, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const services = [
  {
    icon: Code,
    title: "Desarrollo Web Personalizado",
    description: "Plataformas web escalables diseñadas específicamente para tu negocio",
    details: [
      "React, Next.js y tecnologías modernas",
      "Diseño responsive y optimizado",
      "SEO y performance de primera",
    ],
  },
  {
    icon: Smartphone,
    title: "Apps Móviles",
    description: "Aplicaciones nativas e híbridas para iOS y Android",
    details: [
      "Desarrollo cross-platform",
      "UX/UI intuitiva",
      "Integración con servicios nativos",
    ],
  },
  {
    icon: Cloud,
    title: "SaaS para PYMES",
    description: "Software como servicio adaptado a tu modelo de negocio",
    details: [
      "Arquitectura escalable en la nube",
      "Gestión de suscripciones",
      "Dashboard administrativo completo",
    ],
  },
  {
    icon: Plug,
    title: "Integraciones API",
    description: "Conectamos tus sistemas existentes con nuevas herramientas",
    details: [
      "APIs RESTful y GraphQL",
      "Integración con servicios externos",
      "Automatización de procesos",
    ],
  },
  {
    icon: Lightbulb,
    title: "Consultoría Tech",
    description: "Asesoría estratégica para transformar tu negocio digitalmente",
    details: [
      "Auditoría tecnológica",
      "Roadmap de producto",
      "Arquitectura y stack tecnológico",
    ],
  },
  {
    icon: Headphones,
    title: "Soporte Continuo",
    description: "Acompañamiento post-lanzamiento para mantener tu producto en óptimas condiciones",
    details: [
      "Soporte técnico 24/7",
      "Actualizaciones y mejoras",
      "Monitoreo y mantenimiento",
    ],
  },
];

export function ServicesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#151618] mb-4">
            Servicios que impulsan tu crecimiento
          </h2>
          <p className="text-xl text-[#3F434C] max-w-2xl mx-auto">
            Soluciones completas para cada etapa de tu transformación digital
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isExpanded = expandedIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-lg p-8 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-transparent hover:border-[#E24A32]/20"
                onClick={() => setExpandedIndex(isExpanded ? null : index)}
              >
                <div className="mb-6">
                  <Icon className="w-16 h-16 text-[#E24A32] stroke-[1.5]" />
                </div>

                <h3 className="text-xl font-bold text-[#151618] mb-3">
                  {service.title}
                </h3>

                <p className="text-[#3F434C] mb-4 leading-relaxed">
                  {service.description}
                </p>

                <button
                  className="flex items-center gap-2 text-[#E24A32] font-semibold group-hover:gap-3 transition-all"
                >
                  <span>{isExpanded ? "Ver menos" : "Ver más"}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-4 space-y-2 border-t border-[#BAC1B9]/20 pt-4">
                        {service.details.map((detail, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-[#3F434C] text-sm"
                          >
                            <span className="w-1.5 h-1.5 bg-[#E24A32] rounded-full mt-1.5 flex-shrink-0"></span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
