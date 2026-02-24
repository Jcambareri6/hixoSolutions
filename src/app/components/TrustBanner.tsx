import { Shield, Clock, Users, Award } from "lucide-react";
import { motion } from "motion/react";

const trustSignals = [
  {
    icon: Shield,
    metric: "100%",
    label: "Satisfacción garantizada",
  },
  {
    icon: Clock,
    metric: "24-48h",
    label: "Tiempo de respuesta",
  },
  {
    icon: Users,
    metric: "50+",
    label: "Proyectos completados",
  },
  {
    icon: Award,
    metric: "5★",
    label: "Calificación promedio",
  },
];

export function TrustBanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-[#151618] to-[#3F434C]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustSignals.map((signal, index) => {
            const Icon = signal.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <Icon className="w-10 h-10 text-[#E24A32] mx-auto mb-3" />
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  {signal.metric}
                </div>
                <div className="text-[#BAC1B9] text-sm lg:text-base">
                  {signal.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
