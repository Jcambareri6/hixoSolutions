import { MessageSquare, DollarSign, Target, Calendar } from "lucide-react";
import { motion } from "motion/react";

const differentiators = [
  {
    icon: MessageSquare,
    title: "Comunicación Clara",
    description: "Actualizaciones semanales y un solo punto de contacto",
    image: "https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzAxMjQ0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    icon: DollarSign,
    title: "Precios Transparentes",
    description: "Sin sorpresas. Cotización detallada desde el día 1",
    image: "https://images.unsplash.com/photo-1642522029691-029b5a432954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcwMTI4MDIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    icon: Target,
    title: "Enfoque en Resultados",
    description: "Nos medimos por el éxito de tu negocio, no solo por entregar código",
    image: "https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzAxNTMzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    icon: Calendar,
    title: "Flexibilidad Total",
    description: "Adaptamos nuestros procesos a tus necesidades reales",
    image: "https://images.unsplash.com/photo-1665360786531-28f152b73086?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwb2ZmaWNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzAxNTA3OTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function DifferentiatorsSection() {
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
            Por qué elegirnos
          </h2>
          <p className="text-xl text-[#3F434C] max-w-2xl mx-auto">
            Trabajamos diferente para que obtengas mejores resultados
          </p>
        </motion.div>

        <div className="space-y-16">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  isEven ? "" : "lg:grid-flow-dense"
                }`}
              >
                {/* Image */}
                <div
                  className={`relative group ${isEven ? "" : "lg:col-start-2"}`}
                >
                  <div className="absolute -inset-4 bg-gradient-to-r from-[#E24A32]/20 to-[#E4EEE3] rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative rounded-xl overflow-hidden shadow-lg border-t-4 border-[#E24A32]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151618]/60 to-transparent"></div>
                  </div>
                </div>

                {/* Content */}
                <div className={isEven ? "" : "lg:col-start-1 lg:row-start-1"}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E24A32] rounded-xl mb-6 shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-3xl font-bold text-[#151618] mb-4 border-t-4 border-[#E24A32] pt-4 inline-block">
                    {item.title}
                  </h3>
                  
                  <p className="text-xl text-[#3F434C] leading-relaxed">
                    {item.description}
                  </p>

                  {/* Additional benefits */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {index === 0 && (
                      <>
                        <span className="px-4 py-2 bg-[#E4EEE3] text-[#3F434C] rounded-full text-sm">
                          Reuniones semanales
                        </span>
                        <span className="px-4 py-2 bg-[#E4EEE3] text-[#3F434C] rounded-full text-sm">
                          Slack/WhatsApp directo
                        </span>
                      </>
                    )}
                    {index === 1 && (
                      <>
                        <span className="px-4 py-2 bg-[#E4EEE3] text-[#3F434C] rounded-full text-sm">
                          Presupuesto fijo
                        </span>
                        <span className="px-4 py-2 bg-[#E4EEE3] text-[#3F434C] rounded-full text-sm">
                          Sin costos ocultos
                        </span>
                      </>
                    )}
                    {index === 2 && (
                      <>
                        <span className="px-4 py-2 bg-[#E4EEE3] text-[#3F434C] rounded-full text-sm">
                          KPIs claros
                        </span>
                        <span className="px-4 py-2 bg-[#E4EEE3] text-[#3F434C] rounded-full text-sm">
                          ROI medible
                        </span>
                      </>
                    )}
                    {index === 3 && (
                      <>
                        <span className="px-4 py-2 bg-[#E4EEE3] text-[#3F434C] rounded-full text-sm">
                          Metodología ágil
                        </span>
                        <span className="px-4 py-2 bg-[#E4EEE3] text-[#3F434C] rounded-full text-sm">
                          Cambios sin drama
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
