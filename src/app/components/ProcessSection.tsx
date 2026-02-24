import { Search, PenTool, Code2, TestTube, Rocket, LifeBuoy } from "lucide-react";
import { motion } from "motion/react";
import * as Tooltip from "@radix-ui/react-tooltip";

const processSteps = [
  {
    number: 1,
    icon: Search,
    title: "Consulta Inicial",
    description: "Entendemos tu visión y necesidades específicas",
    extra: "30 minutos de consulta gratuita para conocer tu proyecto y objetivos",
  },
  {
    number: 2,
    icon: PenTool,
    title: "Diseño de Solución",
    description: "Creamos una propuesta técnica personalizada",
    extra: "Incluye mockups, arquitectura técnica y estimación detallada de costos",
  },
  {
    number: 3,
    icon: Code2,
    title: "Desarrollo Iterativo",
    description: "Construimos tu producto con actualizaciones semanales",
    extra: "Entregas incrementales para que veas el progreso constantemente",
  },
  {
    number: 4,
    icon: TestTube,
    title: "Pruebas de Calidad",
    description: "Validamos cada funcionalidad con rigor",
    extra: "Testing automatizado, manual y validación de usuarios reales",
  },
  {
    number: 5,
    icon: Rocket,
    title: "Lanzamiento Guiado",
    description: "Desplegamos tu producto con total confianza",
    extra: "Deploy estratégico con monitoreo en tiempo real y soporte inmediato",
  },
  {
    number: 6,
    icon: LifeBuoy,
    title: "Soporte Post-lanzamiento",
    description: "Te acompañamos después del lanzamiento",
    extra: "Soporte continuo, ajustes y optimizaciones basadas en métricas reales",
  },
];

export function ProcessSection() {
  return (
    <section className="py-24 bg-[#E4EEE3]/30">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#151618] mb-4">
            Proceso transparente y predecible
          </h2>
          <p className="text-xl text-[#3F434C] max-w-2xl mx-auto">
            Metodología probada que transforma ideas en productos exitosos
          </p>
        </motion.div>

        <Tooltip.Provider delayDuration={200}>
          {/* Desktop: Horizontal Timeline */}
          <div className="hidden lg:block relative">
            {/* Connection Line */}
            <div className="absolute top-[30px] left-0 right-0 h-0.5 bg-[#BAC1B9]"></div>

            <div className="grid grid-cols-6 gap-4">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="relative"
                  >
                    <Tooltip.Root>
                      <Tooltip.Trigger asChild>
                        <div className="cursor-help">
                          {/* Number Circle */}
                          <div className="relative z-10 w-[60px] h-[60px] mx-auto bg-[#E24A32] rounded-full flex items-center justify-center mb-6 shadow-lg">
                            <span className="text-white text-xl font-bold">
                              {step.number}
                            </span>
                          </div>

                          {/* Card */}
                          <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all min-h-[240px]">
                            <Icon className="w-12 h-12 text-[#E24A32] mx-auto mb-4" />
                            <h3 className="text-lg font-bold text-[#151618] mb-2 text-center">
                              {step.title}
                            </h3>
                            <p className="text-sm text-[#3F434C] text-center leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </Tooltip.Trigger>
                      <Tooltip.Portal>
                        <Tooltip.Content
                          className="bg-[#151618] text-white px-4 py-3 rounded-lg shadow-xl max-w-xs text-sm z-50"
                          sideOffset={5}
                        >
                          {step.extra}
                          <Tooltip.Arrow className="fill-[#151618]" />
                        </Tooltip.Content>
                      </Tooltip.Portal>
                    </Tooltip.Root>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet: Vertical Timeline */}
          <div className="lg:hidden space-y-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  {/* Left: Number and Line */}
                  <div className="flex flex-col items-center">
                    <div className="w-[60px] h-[60px] bg-[#E24A32] rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                      <span className="text-white text-xl font-bold">
                        {step.number}
                      </span>
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="w-0.5 h-full bg-[#BAC1B9] mt-4"></div>
                    )}
                  </div>

                  {/* Right: Content */}
                  <div className="flex-1 pb-8">
                    <div className="bg-white rounded-lg p-6 shadow-md">
                      <Icon className="w-12 h-12 text-[#E24A32] mb-4" />
                      <h3 className="text-xl font-bold text-[#151618] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[#3F434C] mb-3 leading-relaxed">
                        {step.description}
                      </p>
                      <p className="text-sm text-[#BAC1B9] border-t border-[#BAC1B9]/20 pt-3">
                        {step.extra}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Tooltip.Provider>
      </div>
    </section>
  );
}
