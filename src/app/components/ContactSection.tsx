import { useState, useEffect } from "react";
import {
  Upload,
  Check,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Globe,
  Smartphone,
  Cloud,
  HelpCircle,
  Lock,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Tipos de proyecto disponibles
const projectTypes = [
  {
    id: "web",
    icon: Globe,
    label: "Página Web",
    description: "Landing, e-commerce, plataforma",
  },
  {
    id: "movil",
    icon: Smartphone,
    label: "App Móvil",
    description: "iOS, Android o ambos",
  },
  {
    id: "ambos",
    icon: () => (
      <div className="flex -space-x-1">
        <Globe className="w-6 h-6" />
        <Smartphone className="w-5 h-5" />
      </div>
    ),
    label: "Web + Móvil",
    description: "Solución completa",
  },
  {
    id: "saas",
    icon: Cloud,
    label: "Plataforma SaaS",
    description: "Software como servicio",
  },
  {
    id: "otro",
    icon: HelpCircle,
    label: "Otro / No sé aún",
    description: "Te ayudamos a definirlo",
  },
];

interface FormData {
  projectType: string;
  description: string;
  files: File[];
  name: string;
  email: string;
  phone: string;
  company: string;
  acceptPolicy: boolean;
}

const initialFormData: FormData = {
  projectType: "",
  description: "",
  files: [],
  name: "",
  email: "",
  phone: "",
  company: "",
  acceptPolicy: false,
};

export function ContactSection() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  const totalSteps = 4;

  // Validaciones
  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const getFieldState = (
    field: keyof FormData,
    value: string | boolean
  ): "idle" | "valid" | "invalid" => {
    if (!touched[field]) return "idle";

    switch (field) {
      case "name":
        return value && (value as string).length >= 2 ? "valid" : "invalid";
      case "email":
        return validateEmail(value as string) ? "valid" : "invalid";
      case "description":
        return value && (value as string).length >= 10 ? "valid" : "invalid";
      case "projectType":
        return value ? "valid" : "invalid";
      default:
        return "idle";
    }
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 1:
        return !!formData.projectType;
      case 2:
        return formData.description.length >= 10;
      case 3:
        return (
          formData.name.length >= 2 && validateEmail(formData.email)
        );
      case 4:
        return formData.acceptPolicy;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (canProceed() && step < totalSteps) {
      setDirection(1);
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setDirection(-1);
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    if (canProceed()) {
      console.log("Form submitted:", formData);
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setTouched({});
    setStep(1);
    setSubmitted(false);
  };

  // Animaciones
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const inputBorderColor = (state: "idle" | "valid" | "invalid") => {
    switch (state) {
      case "valid":
        return "border-green-500 focus:border-green-500";
      case "invalid":
        return "border-red-500 focus:border-red-500";
      default:
        return "border-[#BAC1B9]/40 focus:border-[#E24A32]";
    }
  };

  // Success Screen
  if (submitted) {
    return (
      <section id="contacto" className="py-24 bg-white">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Check className="w-12 h-12 text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl lg:text-4xl font-bold text-[#151618] mb-4"
          >
            ¡Mensaje enviado!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-[#3F434C] mb-8"
          >
            Te contactamos en menos de 24 horas
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-[#E4EEE3] rounded-xl p-6 mb-8"
          >
            <p className="text-[#3F434C]">
              Enviamos un resumen a <strong>{formData.email}</strong>
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            onClick={resetForm}
            className="text-[#E24A32] font-semibold hover:underline"
          >
            Enviar otro mensaje
          </motion.button>
        </div>
      </section>
    );
  }

  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="max-w-[800px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#151618] mb-4">
            Empezá tu proyecto
          </h2>
          <p className="text-xl text-[#3F434C]">
            Te respondemos en menos de 24 horas
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-[#3F434C]">
              Paso {step} de {totalSteps}
            </span>
            <span className="text-sm text-[#BAC1B9]">
              {step === 1 && "Tipo de proyecto"}
              {step === 2 && "Tu idea"}
              {step === 3 && "Tus datos"}
              {step === 4 && "Confirmar"}
            </span>
          </div>
          <div className="h-2 bg-[#E4EEE3] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#E24A32] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>

          {/* Step indicators */}
          <div className="flex justify-between mt-3">
            {[1, 2, 3, 4].map((s) => (
              <motion.div
                key={s}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                  s < step
                    ? "bg-[#E24A32] text-white"
                    : s === step
                    ? "bg-[#E24A32] text-white"
                    : "bg-[#E4EEE3] text-[#BAC1B9]"
                }`}
                animate={
                  s === step
                    ? {
                        scale: [1, 1.1, 1],
                        transition: { duration: 0.3 },
                      }
                    : {}
                }
              >
                {s < step ? <Check className="w-4 h-4" /> : s}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white border border-[#E4EEE3] rounded-2xl p-8 shadow-sm min-h-[400px]">
          <AnimatePresence mode="wait" custom={direction}>
            {/* Step 1: Project Type */}
            {step === 1 && (
              <motion.div
                key="step1"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-[#151618] mb-2">
                  ¿Qué tipo de solución necesitás?
                </h3>
                <p className="text-[#3F434C] mb-8">
                  Seleccioná la opción que mejor describe tu proyecto
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projectTypes.map((type) => {
                    const Icon = type.icon;
                    const isSelected = formData.projectType === type.id;

                    return (
                      <motion.button
                        key={type.id}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, projectType: type.id })
                        }
                        className={`p-6 rounded-xl border-2 text-left transition-all ${
                          isSelected
                            ? "border-[#E24A32] bg-[#E4EEE3]"
                            : "border-[#E4EEE3] hover:border-[#E24A32]/50 hover:bg-[#E4EEE3]/30"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                            isSelected
                              ? "bg-[#E24A32] text-white"
                              : "bg-[#E4EEE3] text-[#3F434C]"
                          }`}
                        >
                          <Icon />
                        </div>
                        <h4 className="font-semibold text-[#151618] mb-1">
                          {type.label}
                        </h4>
                        <p className="text-sm text-[#BAC1B9]">
                          {type.description}
                        </p>

                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-3 right-3 w-6 h-6 bg-[#E24A32] rounded-full flex items-center justify-center"
                          >
                            <Check className="w-4 h-4 text-white" />
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 2: Description */}
            {step === 2 && (
              <motion.div
                key="step2"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-[#151618] mb-2">
                  Contanos sobre tu proyecto
                </h3>
                <p className="text-[#3F434C] mb-8">
                  Mientras más detalles, mejor podremos ayudarte
                </p>

                <div className="space-y-6">
                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-[#151618] mb-2">
                      Descripción del proyecto *
                    </label>
                    <div className="relative">
                      <textarea
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        onBlur={() =>
                          setTouched({ ...touched, description: true })
                        }
                        placeholder="Ej: Necesito una tienda online para vender productos de belleza. Quiero que tenga carrito de compras, pasarela de pagos y panel de administración..."
                        className={`w-full px-4 py-4 rounded-xl border-2 transition-all outline-none min-h-[150px] resize-none ${inputBorderColor(
                          getFieldState("description", formData.description)
                        )}`}
                      />
                      {getFieldState("description", formData.description) ===
                        "valid" && (
                        <Check className="absolute right-4 top-4 w-5 h-5 text-green-500" />
                      )}
                    </div>
                    <p className="text-sm text-[#BAC1B9] mt-2">
                      Mínimo 10 caracteres ({formData.description.length}/10)
                    </p>
                  </div>

                  {/* File Upload */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      const files = Array.from(e.dataTransfer.files);
                      setFormData({ ...formData, files });
                    }}
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                      isDragging
                        ? "border-[#E24A32] bg-[#E24A32]/5"
                        : "border-[#BAC1B9]/40 hover:border-[#E24A32]/50"
                    }`}
                  >
                    <Upload className="w-10 h-10 text-[#BAC1B9] mx-auto mb-3" />
                    <p className="text-[#3F434C] mb-1">
                      ¿Tenés referencias o ejemplos?
                    </p>
                    <p className="text-sm text-[#BAC1B9]">
                      Arrastrá archivos o{" "}
                      <label className="text-[#E24A32] cursor-pointer hover:underline">
                        hacé click
                        <input
                          type="file"
                          className="hidden"
                          multiple
                          onChange={(e) => {
                            const files = Array.from(e.target.files || []);
                            setFormData({ ...formData, files });
                          }}
                        />
                      </label>
                    </p>
                    {formData.files.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {formData.files.map((file, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 text-sm text-[#3F434C] bg-[#E4EEE3] rounded-lg px-3 py-2"
                          >
                            <Check className="w-4 h-4 text-green-500" />
                            {file.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Contact Info */}
            {step === 3 && (
              <motion.div
                key="step3"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-[#151618] mb-2">
                  ¿Cómo te contactamos?
                </h3>
                <p className="text-[#3F434C] mb-8">
                  Completá tus datos para que podamos responderte
                </p>

                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-[#151618] mb-2">
                      Nombre *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        onBlur={() => setTouched({ ...touched, name: true })}
                        placeholder="Tu nombre"
                        className={`w-full px-4 py-4 rounded-xl border-2 transition-all outline-none ${inputBorderColor(
                          getFieldState("name", formData.name)
                        )}`}
                      />
                      {getFieldState("name", formData.name) === "valid" && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        >
                          <Check className="w-5 h-5 text-green-500" />
                        </motion.div>
                      )}
                      {getFieldState("name", formData.name) === "invalid" && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1, x: [0, -5, 5, -5, 0] }}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        >
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-[#151618] mb-2">
                      Email *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        onBlur={() => setTouched({ ...touched, email: true })}
                        placeholder="tu@email.com"
                        className={`w-full px-4 py-4 rounded-xl border-2 transition-all outline-none ${inputBorderColor(
                          getFieldState("email", formData.email)
                        )}`}
                      />
                      {getFieldState("email", formData.email) === "valid" && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        >
                          <Check className="w-5 h-5 text-green-500" />
                        </motion.div>
                      )}
                      {getFieldState("email", formData.email) === "invalid" && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1, x: [0, -5, 5, -5, 0] }}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        >
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        </motion.div>
                      )}
                    </div>
                    {touched.email &&
                      !validateEmail(formData.email) &&
                      formData.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-2"
                        >
                          Ingresá un email válido (ej: nombre@empresa.com)
                        </motion.p>
                      )}
                  </div>

                  {/* Phone (optional) */}
                  <div>
                    <label className="block text-sm font-semibold text-[#151618] mb-2">
                      Teléfono{" "}
                      <span className="font-normal text-[#BAC1B9]">
                        (opcional)
                      </span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+54 11 1234-5678"
                      className="w-full px-4 py-4 rounded-xl border-2 border-[#BAC1B9]/40 focus:border-[#E24A32] transition-all outline-none"
                    />
                  </div>

                  {/* Company (optional) */}
                  <div>
                    <label className="block text-sm font-semibold text-[#151618] mb-2">
                      Empresa{" "}
                      <span className="font-normal text-[#BAC1B9]">
                        (opcional)
                      </span>
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Nombre de tu empresa"
                      className="w-full px-4 py-4 rounded-xl border-2 border-[#BAC1B9]/40 focus:border-[#E24A32] transition-all outline-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Summary & Confirm */}
            {step === 4 && (
              <motion.div
                key="step4"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-[#151618] mb-2">
                  ¡Último paso!
                </h3>
                <p className="text-[#3F434C] mb-8">
                  Revisá los datos antes de enviar
                </p>

                {/* Summary Card */}
                <div className="bg-[#E4EEE3]/50 rounded-xl p-6 mb-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-[#BAC1B9]">Tipo de proyecto</p>
                      <p className="font-semibold text-[#151618]">
                        {projectTypes.find((t) => t.id === formData.projectType)
                          ?.label || "-"}
                      </p>
                    </div>
                    <button
                      onClick={() => setStep(1)}
                      className="text-sm text-[#E24A32] hover:underline"
                    >
                      Editar
                    </button>
                  </div>

                  <div className="border-t border-[#BAC1B9]/20 pt-4">
                    <p className="text-sm text-[#BAC1B9]">Descripción</p>
                    <p className="text-[#151618] line-clamp-2">
                      {formData.description || "-"}
                    </p>
                  </div>

                  <div className="border-t border-[#BAC1B9]/20 pt-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-[#BAC1B9]">Nombre</p>
                      <p className="font-semibold text-[#151618]">
                        {formData.name || "-"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#BAC1B9]">Email</p>
                      <p className="font-semibold text-[#151618]">
                        {formData.email || "-"}
                      </p>
                    </div>
                  </div>

                  {(formData.phone || formData.company) && (
                    <div className="border-t border-[#BAC1B9]/20 pt-4 grid grid-cols-2 gap-4">
                      {formData.phone && (
                        <div>
                          <p className="text-sm text-[#BAC1B9]">Teléfono</p>
                          <p className="text-[#151618]">{formData.phone}</p>
                        </div>
                      )}
                      {formData.company && (
                        <div>
                          <p className="text-sm text-[#BAC1B9]">Empresa</p>
                          <p className="text-[#151618]">{formData.company}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Privacy Policy */}
                <label className="flex items-start gap-3 cursor-pointer group p-4 rounded-xl border-2 border-[#E4EEE3] hover:border-[#E24A32]/30 transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.acceptPolicy}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        acceptPolicy: e.target.checked,
                      })
                    }
                    className="mt-0.5 w-5 h-5 rounded border-2 border-[#BAC1B9] text-[#E24A32] focus:ring-[#E24A32] accent-[#E24A32]"
                  />
                  <span className="text-sm text-[#3F434C]">
                    Acepto la{" "}
                    <a href="#" className="text-[#E24A32] hover:underline">
                      política de privacidad
                    </a>{" "}
                    y autorizo el contacto por parte de Hixo Solutions
                  </span>
                </label>

                {/* Security Note */}
                <div className="flex items-center gap-2 mt-4 text-sm text-[#BAC1B9]">
                  <Lock className="w-4 h-4" />
                  <span>Tus datos están protegidos y no serán compartidos</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <motion.button
            type="button"
            onClick={prevStep}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              step === 1
                ? "opacity-0 pointer-events-none"
                : "text-[#3F434C] hover:bg-[#E4EEE3]"
            }`}
            whileHover={{ x: -3 }}
          >
            <ArrowLeft className="w-5 h-5" />
            Anterior
          </motion.button>

          {step < totalSteps ? (
            <motion.button
              type="button"
              onClick={nextStep}
              disabled={!canProceed()}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all ${
                canProceed()
                  ? "bg-[#E24A32] text-white hover:brightness-110"
                  : "bg-[#E4EEE3] text-[#BAC1B9] cursor-not-allowed"
              }`}
              whileHover={canProceed() ? { x: 3 } : {}}
              whileTap={canProceed() ? { scale: 0.98 } : {}}
            >
              Siguiente
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          ) : (
            <motion.button
              type="button"
              onClick={handleSubmit}
              disabled={!canProceed()}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all ${
                canProceed()
                  ? "bg-[#E24A32] text-white hover:brightness-110"
                  : "bg-[#E4EEE3] text-[#BAC1B9] cursor-not-allowed"
              }`}
              whileHover={canProceed() ? { scale: 1.02 } : {}}
              whileTap={canProceed() ? { scale: 0.98 } : {}}
              animate={
                canProceed()
                  ? {
                      boxShadow: [
                        "0 4px 20px rgba(226,74,50,0.3)",
                        "0 8px 30px rgba(226,74,50,0.4)",
                        "0 4px 20px rgba(226,74,50,0.3)",
                      ],
                    }
                  : {}
              }
              transition={
                canProceed()
                  ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  : {}
              }
            >
              <Sparkles className="w-5 h-5" />
              Enviar mensaje
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
