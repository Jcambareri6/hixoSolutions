import { useState } from "react";
import { Smartphone, Globe, ShoppingCart, LayoutDashboard, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import * as Slider from "@radix-ui/react-slider";

const projectTypes = [
  { id: "mobile", name: "App Móvil", icon: Smartphone, basePrice: 8000 },
  { id: "web", name: "Plataforma Web", icon: Globe, basePrice: 6000 },
  { id: "ecommerce", name: "E-commerce", icon: ShoppingCart, basePrice: 10000 },
  { id: "admin", name: "Sistema Administrativo", icon: LayoutDashboard, basePrice: 7000 },
];

const timelines = [
  { id: "asap", name: "Lo antes posible", multiplier: 1.3 },
  { id: "1-3", name: "1-3 meses", multiplier: 1 },
  { id: "3-6", name: "3-6 meses", multiplier: 0.9 },
  { id: "flexible", name: "Flexible", multiplier: 0.85 },
];

export function CalculatorSection() {
  const [selectedType, setSelectedType] = useState(projectTypes[1].id);
  const [complexity, setComplexity] = useState([50]);
  const [screens, setScreens] = useState([10]);
  const [integrations, setIntegrations] = useState([5]);
  const [timeline, setTimeline] = useState(timelines[1].id);
  const [showQuoteForm, setShowQuoteForm] = useState(false);

  const calculateEstimate = () => {
    const type = projectTypes.find(t => t.id === selectedType);
    const timelineMult = timelines.find(t => t.id === timeline)?.multiplier || 1;
    
    const basePrice = type?.basePrice || 6000;
    const complexityFactor = complexity[0] / 50;
    const screensFactor = screens[0] / 10;
    const integrationsFactor = integrations[0] / 5;
    
    const total = basePrice * complexityFactor * screensFactor * integrationsFactor * timelineMult;
    const min = Math.floor(total * 0.85);
    const max = Math.ceil(total * 1.15);
    
    return { min, max, time: timeline };
  };

  const estimate = calculateEstimate();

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
            Calcula tu presupuesto
          </h2>
          <p className="text-xl text-[#3F434C] max-w-2xl mx-auto">
            Obtén una estimación instantánea basada en tus necesidades
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calculator Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Type Selection */}
            <div>
              <label className="block text-lg font-semibold text-[#151618] mb-4">
                Tipo de proyecto
              </label>
              <div className="grid grid-cols-2 gap-4">
                {projectTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`p-6 rounded-xl border-2 transition-all ${
                        selectedType === type.id
                          ? "border-[#E24A32] bg-[#E24A32]/5 shadow-lg scale-105"
                          : "border-[#BAC1B9]/30 hover:border-[#E24A32]/50"
                      }`}
                    >
                      <Icon
                        className={`w-8 h-8 mx-auto mb-3 ${
                          selectedType === type.id ? "text-[#E24A32]" : "text-[#3F434C]"
                        }`}
                      />
                      <span
                        className={`font-semibold ${
                          selectedType === type.id ? "text-[#E24A32]" : "text-[#3F434C]"
                        }`}
                      >
                        {type.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Complexity Slider */}
            <div>
              <label className="block text-lg font-semibold text-[#151618] mb-4">
                Complejidad del proyecto
                <span className="text-[#E24A32] ml-2">
                  {complexity[0] < 30 ? "Simple" : complexity[0] < 70 ? "Media" : "Compleja"}
                </span>
              </label>
              <Slider.Root
                value={complexity}
                onValueChange={setComplexity}
                max={100}
                step={1}
                className="relative flex items-center select-none touch-none w-full h-5"
              >
                <Slider.Track className="bg-[#E4EEE3] relative grow rounded-full h-2">
                  <Slider.Range className="absolute bg-[#E24A32] rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb className="block w-6 h-6 bg-white border-2 border-[#E24A32] rounded-full shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-[#E24A32] focus:ring-offset-2" />
              </Slider.Root>
            </div>

            {/* Screens/Features Slider */}
            <div>
              <label className="block text-lg font-semibold text-[#151618] mb-4">
                Número de pantallas/funcionalidades
                <span className="text-[#E24A32] ml-2">{screens[0]}</span>
              </label>
              <Slider.Root
                value={screens}
                onValueChange={setScreens}
                max={50}
                step={1}
                min={1}
                className="relative flex items-center select-none touch-none w-full h-5"
              >
                <Slider.Track className="bg-[#E4EEE3] relative grow rounded-full h-2">
                  <Slider.Range className="absolute bg-[#E24A32] rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb className="block w-6 h-6 bg-white border-2 border-[#E24A32] rounded-full shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-[#E24A32] focus:ring-offset-2" />
              </Slider.Root>
            </div>

            {/* Integrations Slider */}
            <div>
              <label className="block text-lg font-semibold text-[#151618] mb-4">
                Integraciones necesarias
                <span className="text-[#E24A32] ml-2">{integrations[0]}</span>
              </label>
              <Slider.Root
                value={integrations}
                onValueChange={setIntegrations}
                max={20}
                step={1}
                min={0}
                className="relative flex items-center select-none touch-none w-full h-5"
              >
                <Slider.Track className="bg-[#E4EEE3] relative grow rounded-full h-2">
                  <Slider.Range className="absolute bg-[#E24A32] rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb className="block w-6 h-6 bg-white border-2 border-[#E24A32] rounded-full shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-[#E24A32] focus:ring-offset-2" />
              </Slider.Root>
            </div>

            {/* Timeline Selection */}
            <div>
              <label className="block text-lg font-semibold text-[#151618] mb-4">
                Timeline deseado
              </label>
              <div className="grid grid-cols-2 gap-3">
                {timelines.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTimeline(t.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      timeline === t.id
                        ? "border-[#E24A32] bg-[#E24A32]/5 font-semibold"
                        : "border-[#BAC1B9]/30 hover:border-[#E24A32]/50"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-1">
            <motion.div
              key={`${estimate.min}-${estimate.max}`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="sticky top-8 bg-gradient-to-br from-[#151618] to-[#3F434C] rounded-2xl p-8 text-white shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-6">Estimación</h3>

              <div className="mb-8">
                <p className="text-[#BAC1B9] text-sm mb-2">Rango de presupuesto</p>
                <p className="text-4xl font-bold text-[#E24A32] mb-1">
                  ${estimate.min.toLocaleString()} - ${estimate.max.toLocaleString()}
                </p>
                <p className="text-sm text-[#BAC1B9]">USD</p>
              </div>

              <div className="mb-8">
                <p className="text-[#BAC1B9] text-sm mb-2">Tiempo estimado</p>
                <p className="text-2xl font-bold">
                  {timeline === "asap"
                    ? "2-4 semanas"
                    : timeline === "1-3"
                    ? "1-3 meses"
                    : timeline === "3-6"
                    ? "3-6 meses"
                    : "A definir"}
                </p>
              </div>

              {/* Breakdown */}
              <div className="border-t border-white/20 pt-6 mb-8 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#BAC1B9]">Base del proyecto</span>
                  <span>40%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#BAC1B9]">Desarrollo</span>
                  <span>35%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#BAC1B9]">Testing y QA</span>
                  <span>15%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#BAC1B9]">Deploy y soporte</span>
                  <span>10%</span>
                </div>
              </div>

              <button
                onClick={() => setShowQuoteForm(true)}
                className="w-full bg-[#E24A32] text-white py-4 rounded-lg font-semibold hover:brightness-110 transition-all flex items-center justify-center gap-2 group"
              >
                Obtener cotización exacta
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-xs text-[#BAC1B9] text-center mt-4">
                Sin compromiso inicial • Respuesta en 24-48h
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
