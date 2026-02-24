# INFORME UX/UI PRIORIZADO - HIXO SOLUTIONS

## Secciones Prioritarias

1. **Hero Section** - Primera impresión
2. **Trust Banner** - Credibilidad inmediata
3. **Servicios** - Qué ofrecemos
4. **Proceso** - Cómo trabajamos
5. **Portfolio** - Proyectos realizados
6. **Contacto Step-by-Step** - Conversión interactiva
7. **Footer**

> **Eliminado:** Calculadora de precios (no mostrar precios)

---

## 1. HERO SECTION

### Problema Actual
- Demasiados elementos compitiendo por atención (20 partículas)
- CTAs sin jerarquía clara
- Headline genérico

### Propuesta

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                                                                 │
│     SOFTWARE QUE                          ┌─────────────────┐   │
│     ESCALA ██████                         │                 │   │
│     CONTIGO                               │   [Dashboard    │   │
│     ─────────────                         │    Preview]     │   │
│                                           │                 │   │
│     Desarrollamos soluciones              │                 │   │
│     digitales para empresas               └─────────────────┘   │
│     que quieren crecer.                                         │
│                                                                 │
│     [████ EMPEZAR PROYECTO ████]                                │
│                                                                 │
│     ✓ +50 proyectos  ✓ 100% satisfacción  ✓ Respuesta 24h      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Cambios Específicos

| Elemento | Actual | Propuesto | Fundamento |
|----------|--------|-----------|------------|
| Partículas | 20 | 6-8 | Ley de Prägnanz (simplicidad) |
| CTAs | 2 botones | 1 principal | Ley de Hick (menos opciones = decisión más rápida) |
| Headline | "Software que escala contigo" | Mantener + highlight animado | Efecto Von Restorff |
| Métricas | En Trust Banner | Preview en Hero | Social proof inmediato |

### Animaciones Propuestas

```javascript
// 1. Texto que aparece palabra por palabra
const headlineVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 }
  }
};

// 2. Highlight en "contigo" con underline animado
const highlightVariants = {
  hidden: { width: "0%" },
  visible: {
    width: "100%",
    transition: { duration: 0.6, delay: 0.8 }
  }
};

// 3. CTA con pulse suave
const ctaVariants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.02, 1],
    boxShadow: [
      "0 4px 20px rgba(226,74,50,0.3)",
      "0 8px 30px rgba(226,74,50,0.4)",
      "0 4px 20px rgba(226,74,50,0.3)"
    ],
    transition: { duration: 2, repeat: Infinity }
  }
};

// 4. Imagen con float suave
const imageVariants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  }
};

// 5. Métricas con counter animado
const counterVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", delay: 1 }
  }
};
```

### Reducción de Elementos

```javascript
// ANTES: 20 partículas random
// DESPUÉS: 6 partículas estratégicas
const particles = [
  { x: "10%", y: "20%", size: 8, delay: 0 },
  { x: "85%", y: "15%", size: 6, delay: 0.5 },
  { x: "75%", y: "70%", size: 10, delay: 1 },
  { x: "20%", y: "80%", size: 5, delay: 1.5 },
  { x: "50%", y: "10%", size: 7, delay: 2 },
  { x: "90%", y: "50%", size: 8, delay: 2.5 },
];
```

---

## 2. TRUST BANNER

### Propuesta Simplificada

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   🛡️ 100%           ⚡ 24h            👥 50+           ⭐ 5.0    │
│   Satisfacción      Respuesta         Proyectos        Rating   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Animaciones

```javascript
// Contador que sube al entrar en viewport
const AnimatedCounter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// Entrada staggered de cada métrica
const metricVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 }
  })
};
```

---

## 3. SERVICIOS

### Propuesta: Cards con Hover Interactivo

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   NUESTROS SERVICIOS                                            │
│   ──────────────────                                            │
│                                                                 │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│   │     🌐      │  │     📱      │  │     ☁️      │            │
│   │             │  │             │  │             │            │
│   │  DESARROLLO │  │    APPS     │  │    SaaS     │            │
│   │     WEB     │  │   MÓVILES   │  │             │            │
│   │             │  │             │  │             │            │
│   │  React,     │  │  iOS,       │  │  Plataformas│            │
│   │  Next.js    │  │  Android    │  │  escalables │            │
│   └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                 │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│   │     🔌      │  │     💡      │  │     🎧      │            │
│   │             │  │             │  │             │            │
│   │    API &    │  │ CONSULTORÍA │  │   SOPORTE   │            │
│   │INTEGRACIONES│  │    TECH     │  │   CONTINUO  │            │
│   └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Animaciones

```javascript
// Card con efecto 3D en hover
const cardVariants = {
  rest: {
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  hover: {
    scale: 1.03,
    boxShadow: "0 20px 40px rgba(226,74,50,0.15)",
    transition: { duration: 0.3 }
  }
};

// Icono que hace bounce en hover
const iconVariants = {
  rest: { y: 0 },
  hover: {
    y: [-2, 2, -2],
    transition: { duration: 0.4 }
  }
};

// Entrada staggered
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};
```

---

## 4. PROCESO

### Propuesta: Timeline Interactivo

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   CÓMO TRABAJAMOS                                               │
│   ────────────────                                              │
│                                                                 │
│        ①━━━━━━━━②━━━━━━━━③━━━━━━━━④                             │
│                                                                 │
│   ┌─────────┐                                                   │
│   │  PASO   │  CONSULTA INICIAL                                 │
│   │   01    │  ─────────────────                                │
│   │         │                                                   │
│   │   🎯    │  Entendemos tu negocio y objetivos               │
│   │         │  en una llamada de 30 minutos.                    │
│   │         │                                                   │
│   │         │  → Resultado: Brief del proyecto                  │
│   └─────────┘                                                   │
│                                                                 │
│                              ● ○ ○ ○                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Animaciones

```javascript
// Línea que se dibuja progresivamente
const lineVariants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: { duration: 1.5, ease: "easeInOut" }
  }
};

// Número con glow pulsante cuando está activo
const stepVariants = {
  inactive: {
    scale: 1,
    boxShadow: "0 0 0 0 rgba(226,74,50,0)"
  },
  active: {
    scale: 1.1,
    boxShadow: [
      "0 0 0 0 rgba(226,74,50,0.4)",
      "0 0 0 15px rgba(226,74,50,0)"
    ],
    transition: { duration: 1.5, repeat: Infinity }
  }
};

// Contenido que hace slide
const contentVariants = {
  enter: { x: 50, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -50, opacity: 0 }
};
```

---

## 5. PORTFOLIO

### Propuesta: Grid de Proyectos (Sin Precios)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   PROYECTOS DESTACADOS                                          │
│   ────────────────────                                          │
│                                                                 │
│   [ Todos ] [ E-commerce ] [ Apps ] [ Plataformas ]             │
│    ━━━━━━                                                       │
│                                                                 │
│   ┌─────────────────┐  ┌─────────────────┐  ┌────────────────┐  │
│   │                 │  │                 │  │                │  │
│   │   [Imagen]      │  │   [Imagen]      │  │   [Imagen]     │  │
│   │                 │  │                 │  │                │  │
│   ├─────────────────┤  ├─────────────────┤  ├────────────────┤  │
│   │ E-COMMERCE      │  │ APP DELIVERY    │  │ DASHBOARD      │  │
│   │ LOCAL           │  │                 │  │ ANALÍTICO      │  │
│   │                 │  │                 │  │                │  │
│   │ Retail          │  │ Food & Beverage │  │ Marketing      │  │
│   │                 │  │                 │  │                │  │
│   │ ┌────┐ ┌────┐   │  │ ┌────┐ ┌────┐   │  │ ┌────┐ ┌────┐  │  │
│   │ │+200│ │1000│   │  │ │-85%│ │Real│   │  │ │-90%│ │ 5  │  │  │
│   │ │ %  │ │prod│   │  │ │ no │ │time│   │  │ │time│ │APIs│  │  │
│   │ └────┘ └────┘   │  │ └────┘ └────┘   │  │ └────┘ └────┘  │  │
│   │                 │  │                 │  │                │  │
│   │ [Ver caso →]    │  │ [Ver caso →]    │  │ [Ver caso →]   │  │
│   └─────────────────┘  └─────────────────┘  └────────────────┘  │
│                                                                 │
│   ┌─────────────────┐                                           │
│   │                 │                                           │
│   │   [Imagen]      │        ¿Querés ver más proyectos?         │
│   │                 │                                           │
│   │ SISTEMA         │        [████ CONTACTANOS ████]            │
│   │ RESERVAS        │                                           │
│   │                 │                                           │
│   └─────────────────┘                                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Estructura de Proyecto (Sin Precio)

```javascript
const proyectos = [
  {
    id: 1,
    titulo: "E-commerce Local",
    categoria: "E-commerce",
    industria: "Retail",
    imagen: "/projects/ecommerce.jpg",
    metricas: [
      { valor: "+200%", label: "ventas" },
      { valor: "1000+", label: "productos" }
    ],
    tecnologias: ["React", "Node.js", "PostgreSQL"],
    testimonial: {
      texto: "Transformaron nuestra operación",
      autor: "Juan García",
      cargo: "CEO"
    }
  },
  // ... más proyectos
];
```

### Animaciones

```javascript
// Filtro de categorías
const filterVariants = {
  inactive: {
    backgroundColor: "transparent",
    color: "#3F434C"
  },
  active: {
    backgroundColor: "#E24A32",
    color: "#FFFFFF",
    transition: { duration: 0.2 }
  }
};

// Card hover con imagen zoom
const projectCardVariants = {
  rest: { y: 0 },
  hover: {
    y: -8,
    transition: { duration: 0.3 }
  }
};

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.4 }
  }
};

// Métricas que hacen count up en hover
const metricVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.1,
    color: "#E24A32",
    transition: { duration: 0.2 }
  }
};
```

---

## 6. CONTACTO STEP-BY-STEP (INTERACTIVO)

### Flujo Propuesto

```
PASO 1: ¿Qué necesitás?
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   EMPEZÁ TU PROYECTO                                            │
│   ──────────────────                                            │
│                                                                 │
│   ●━━○━━○━━○  Paso 1 de 4                                       │
│                                                                 │
│   ¿Qué tipo de solución necesitás?                              │
│                                                                 │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│   │     🌐      │  │     📱      │  │     🌐📱    │            │
│   │             │  │             │  │             │            │
│   │   PÁGINA    │  │    APP      │  │   AMBOS     │            │
│   │    WEB      │  │   MÓVIL     │  │             │            │
│   │             │  │             │  │             │            │
│   └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                 │
│   ┌─────────────┐  ┌─────────────┐                              │
│   │     ☁️      │  │     🔧      │                              │
│   │             │  │             │                              │
│   │ PLATAFORMA  │  │   OTRO /    │                              │
│   │   SaaS      │  │  NO SÉ AÚN  │                              │
│   │             │  │             │                              │
│   └─────────────┘  └─────────────┘                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘


PASO 2: Contanos más
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ○━━●━━○━━○  Paso 2 de 4                                       │
│                                                                 │
│   Contanos sobre tu proyecto                                    │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │  Describí brevemente qué necesitás...                   │   │
│   │                                                         │   │
│   │                                                         │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ¿Tenés referencias o ejemplos? (opcional)                     │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  📎 Arrastrá archivos o hacé click para subir           │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   [← Anterior]                              [Siguiente →]       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘


PASO 3: Tus datos
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ○━━○━━●━━○  Paso 3 de 4                                       │
│                                                                 │
│   ¿Cómo te contactamos?                                         │
│                                                                 │
│   Nombre *                                                      │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Tu nombre                                           ✓   │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   Email *                                                       │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ tu@email.com                                        ✓   │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   Teléfono (opcional)                                           │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ +54 11 ...                                              │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   Empresa (opcional)                                            │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Nombre de tu empresa                                    │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   [← Anterior]                              [Siguiente →]       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘


PASO 4: Confirmar
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ○━━○━━○━━●  Paso 4 de 4                                       │
│                                                                 │
│   ¡Último paso!                                                 │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  RESUMEN                                                │   │
│   │  ───────                                                │   │
│   │                                                         │   │
│   │  Tipo: Página Web                                       │   │
│   │  Nombre: Juan Pérez                                     │   │
│   │  Email: juan@empresa.com                                │   │
│   │  Descripción: Necesito una landing page para...         │   │
│   │                                                         │   │
│   │  [Editar]                                               │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ☑ Acepto la política de privacidad                           │
│                                                                 │
│   [← Anterior]           [████ ENVIAR MENSAJE ████]             │
│                                                                 │
│   🔒 Tus datos están protegidos                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘


ÉXITO:
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                         ✓                                       │
│                                                                 │
│              ¡Mensaje enviado!                                  │
│                                                                 │
│         Te contactamos en menos de 24h                          │
│                                                                 │
│              [Volver al inicio]                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Estructura de Datos del Formulario

```typescript
interface ContactForm {
  // Paso 1
  tipoProyecto: 'web' | 'movil' | 'ambos' | 'saas' | 'otro';

  // Paso 2
  descripcion: string;
  archivos?: File[];

  // Paso 3
  nombre: string;
  email: string;
  telefono?: string;
  empresa?: string;

  // Paso 4
  aceptaPrivacidad: boolean;
}
```

### Animaciones del Formulario

```javascript
// Transición entre pasos
const stepTransition = {
  initial: { x: 50, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -50, opacity: 0 },
  transition: { duration: 0.3, ease: "easeInOut" }
};

// Progress bar
const progressVariants = {
  initial: { width: "0%" },
  animate: (step) => ({
    width: `${(step / 4) * 100}%`,
    transition: { duration: 0.4, ease: "easeOut" }
  })
};

// Opción seleccionada
const optionVariants = {
  unselected: {
    scale: 1,
    borderColor: "#BAC1B9",
    backgroundColor: "#FFFFFF"
  },
  selected: {
    scale: 1.02,
    borderColor: "#E24A32",
    backgroundColor: "#E4EEE3",
    transition: { duration: 0.2 }
  }
};

// Validación en tiempo real
const inputVariants = {
  idle: { borderColor: "#BAC1B9" },
  focus: { borderColor: "#E24A32" },
  valid: { borderColor: "#22C55E" },
  invalid: { borderColor: "#EF4444" }
};

// Checkmark animado
const checkmarkVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.3 }
  }
};

// Shake en error
const shakeVariants = {
  shake: {
    x: [-10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  }
};

// Éxito con confetti
const successVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 200, damping: 10 }
  }
};
```

### Validaciones Interactivas

```typescript
// Validación en tiempo real con feedback visual
const validations = {
  nombre: {
    required: true,
    minLength: 2,
    message: "Ingresá tu nombre"
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Email inválido"
  },
  descripcion: {
    required: true,
    minLength: 10,
    message: "Contanos un poco más sobre tu proyecto"
  }
};

// Estado del input con colores
const getInputState = (value, validation, touched) => {
  if (!touched) return 'idle';
  if (!value && validation.required) return 'invalid';
  if (validation.minLength && value.length < validation.minLength) return 'invalid';
  if (validation.pattern && !validation.pattern.test(value)) return 'invalid';
  return 'valid';
};
```

---

## 7. FOOTER

### Propuesta Simplificada

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   🔶 HIXO           SERVICIOS        EMPRESA         CONTACTO   │
│   SOLUTIONS                                                     │
│                     Web              Nosotros        Email      │
│   Software que      Móvil            Proceso         WhatsApp   │
│   impulsa tu        SaaS             Portfolio       LinkedIn   │
│   negocio           Consultoría                                 │
│                                                                 │
│   ─────────────────────────────────────────────────────────────│
│                                                                 │
│   © 2026 Hixo Solutions        Términos    Privacidad           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## RESUMEN DE PRIORIDADES

| # | Sección | Cambio Principal | Impacto |
|---|---------|------------------|---------|
| 1 | Hero | Simplificar, 1 CTA, animación headline | Alto |
| 2 | Trust | Contadores animados | Medio |
| 3 | Servicios | Cards hover 3D | Medio |
| 4 | Proceso | Timeline interactivo | Medio |
| 5 | Portfolio | Grid filtrable sin precios | Alto |
| 6 | Contacto | Step-by-step interactivo | **Muy Alto** |
| 7 | Footer | Simplificar | Bajo |

---

## COLORES A USAR

```css
--hixo-terracotta: #E24A32;  /* CTAs, highlights, activos */
--hixo-onyx: #151618;        /* Texto principal */
--hixo-charcoal: #3F434C;    /* Texto secundario */
--hixo-ash: #BAC1B9;         /* Bordes, inactivos */
--hixo-honeydew: #E4EEE3;    /* Fondos, seleccionados */
--success: #22C55E;          /* Validación OK */
--error: #EF4444;            /* Validación error */
```

---

## PRÓXIMO PASO

¿Por cuál sección querés que empiece la implementación?

1. **Hero Section** - Optimizar y agregar animaciones
2. **Contacto Step-by-Step** - Crear formulario interactivo
3. **Portfolio** - Restructurar sin precios
