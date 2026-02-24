import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    category: "Costos y presupuestos",
    questions: [
      {
        q: "¿Cuánto cuesta desarrollar una aplicación?",
        a: "El costo varía según complejidad, funcionalidades y timeline. Nuestros proyectos típicamente van desde $5,000 para MVPs simples hasta $30,000+ para plataformas complejas. Usa nuestra calculadora arriba para una estimación personalizada.",
      },
      {
        q: "¿Ofrecen planes de pago?",
        a: "Sí, trabajamos con pagos por hitos del proyecto. Típicamente: 30% al inicio, 40% a mitad de proyecto y 30% al finalizar. También ofrecemos opciones de financiamiento para proyectos mayores.",
      },
    ],
  },
  {
    category: "Tiempos y metodología",
    questions: [
      {
        q: "¿Cuánto tiempo toma desarrollar un proyecto?",
        a: "Depende del alcance. Un MVP puede estar listo en 4-6 semanas, mientras que plataformas más complejas toman 3-6 meses. Usamos desarrollo ágil para entregar valor incremental cada 2 semanas.",
      },
      {
        q: "¿Cómo es el proceso de comunicación?",
        a: "Mantenemos comunicación constante vía Slack/WhatsApp, con reuniones semanales de seguimiento. Tendrás acceso a un dashboard donde puedes ver el progreso en tiempo real.",
      },
    ],
  },
  {
    category: "Soporte y garantías",
    questions: [
      {
        q: "¿Qué incluye el soporte post-lanzamiento?",
        a: "Todos los proyectos incluyen 30 días de soporte gratuito post-lanzamiento para bugs y ajustes menores. Después, ofrecemos planes de mantenimiento desde $500/mes que incluyen actualizaciones, monitoreo y soporte prioritario.",
      },
      {
        q: "¿Ofrecen garantía de satisfacción?",
        a: "Sí. Trabajamos con entregas incrementales y validación continua. Si en algún punto no estás satisfecho, ajustamos el rumbo sin costo adicional dentro del alcance acordado.",
      },
    ],
  },
  {
    category: "Proceso de inicio",
    questions: [
      {
        q: "¿Qué necesito para empezar?",
        a: "Solo necesitas una idea clara del problema que quieres resolver. En nuestra consulta inicial (gratuita) te ayudamos a definir el alcance, tecnologías y roadmap del proyecto.",
      },
      {
        q: "¿Trabajan con empresas fuera de su región?",
        a: "¡Absolutamente! Somos un equipo remoto que trabaja con clientes en toda Latinoamérica y más allá. Nos adaptamos a tu zona horaria para facilitar la comunicación.",
      },
    ],
  },
];

export function FAQSection() {
  const [expandedIndex, setExpandedIndex] = useState<string | null>(null);

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setExpandedIndex(expandedIndex === key ? null : key);
  };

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
            Preguntas Frecuentes
          </h2>
          <p className="text-xl text-[#3F434C] max-w-2xl mx-auto">
            Respuestas a las dudas más comunes de nuestros clientes
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {faqs.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <h3 className="text-xl font-bold text-[#E24A32] mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#E24A32] rounded-full"></span>
                {category.category}
              </h3>

              <div className="space-y-4">
                {category.questions.map((faq, qIndex) => {
                  const key = `${catIndex}-${qIndex}`;
                  const isExpanded = expandedIndex === key;

                  return (
                    <div
                      key={qIndex}
                      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    >
                      <button
                        onClick={() => toggleQuestion(catIndex, qIndex)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#E4EEE3]/20 transition-colors"
                      >
                        <span className="font-semibold text-[#151618] pr-4">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#E24A32] flex-shrink-0 transition-transform duration-300 ${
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
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-4 text-[#3F434C] leading-relaxed">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Question CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#E24A32] to-[#E24A32]/80 rounded-2xl p-8 text-white text-center"
        >
          <MessageCircle className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">¿Tu pregunta no está aquí?</h3>
          <p className="mb-6 text-white/90">
            Escríbenos directamente y te responderemos en minutos
          </p>
          <button className="bg-white text-[#E24A32] px-8 py-3 rounded-lg font-semibold hover:bg-[#E4EEE3] transition-colors">
            Contactar por WhatsApp
          </button>
        </motion.div>
      </div>
    </section>
  );
}
