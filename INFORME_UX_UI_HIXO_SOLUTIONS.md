# INFORME UX/UI - HIXO SOLUTIONS
## Propuesta de Rediseño de Landing Page

**Preparado por:** Diseñador UX/UI Senior
**Fecha:** Febrero 2026
**Cliente:** Hixo Solutions - Software Factory Argentina
**Target:** PyMEs y Empresas en Argentina

---

## ÍNDICE

1. [Resumen Ejecutivo](#1-resumen-ejecutivo)
2. [Análisis de la Situación Actual](#2-análisis-de-la-situación-actual)
3. [Paleta de Colores y Brand Guidelines](#3-paleta-de-colores-y-brand-guidelines)
4. [Marco Teórico UX/UI](#4-marco-teórico-uxui)
5. [Propuestas por Sección](#5-propuestas-por-sección)
6. [Sistema de Animaciones](#6-sistema-de-animaciones)
7. [Implementación Técnica](#7-implementación-técnica)
8. [Conclusiones](#8-conclusiones)

---

## 1. RESUMEN EJECUTIVO

### Objetivo
Optimizar la landing page de Hixo Solutions para maximizar la conversión de visitantes en leads cualificados, aplicando principios de diseño UX/UI fundamentados en psicología cognitiva, leyes de Gestalt y heurísticas de usabilidad.

### Hallazgos Principales
- La estructura actual es sólida pero puede mejorar en jerarquía visual
- Los CTAs necesitan mayor contraste y urgencia
- El flujo de información puede optimizarse siguiendo el patrón F de lectura
- Las animaciones actuales son funcionales pero pueden potenciarse para guiar la atención

### ROI Esperado
- ↑ 25-40% en tasa de conversión de formulario
- ↓ 15-20% en tasa de rebote
- ↑ 30% en tiempo de permanencia

---

## 2. ANÁLISIS DE LA SITUACIÓN ACTUAL

### 2.1 Estructura de Secciones Existente

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER (Fijo)                                              │
├─────────────────────────────────────────────────────────────┤
│  HERO SECTION                                               │
│  "Software que escala contigo"                              │
├─────────────────────────────────────────────────────────────┤
│  TRUST BANNER (Métricas)                                    │
├─────────────────────────────────────────────────────────────┤
│  SERVICIOS (6 cards)                                        │
├─────────────────────────────────────────────────────────────┤
│  PROCESO (6 pasos timeline)                                 │
├─────────────────────────────────────────────────────────────┤
│  DIFERENCIADORES (4 items)                                  │
├─────────────────────────────────────────────────────────────┤
│  PORTFOLIO (Carrusel 4 proyectos)                           │
├─────────────────────────────────────────────────────────────┤
│  CALCULADORA                                                │
├─────────────────────────────────────────────────────────────┤
│  FAQ (Acordeón)                                             │
├─────────────────────────────────────────────────────────────┤
│  CONTACTO (Formulario)                                      │
├─────────────────────────────────────────────────────────────┤
│  FOOTER                                                     │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Puntos Fuertes Identificados
- ✅ Paleta de colores consistente y profesional
- ✅ Uso de Motion para animaciones fluidas
- ✅ Componentes accesibles (Radix UI)
- ✅ Calculadora interactiva como diferenciador
- ✅ Responsive design implementado

### 2.3 Oportunidades de Mejora
- ⚠️ Hero Section con demasiados elementos compitiendo
- ⚠️ CTAs no siguen patrón de urgencia progresiva
- ⚠️ Servicios con jerarquía visual plana
- ⚠️ Timeline de proceso puede ser más dinámico
- ⚠️ Portfolio carece de social proof específico
- ⚠️ Calculadora necesita mejor onboarding visual

---

## 3. PALETA DE COLORES Y BRAND GUIDELINES

### 3.1 Colores Actuales de Marca

| Color | Nombre | Código | Uso Principal |
|-------|--------|--------|---------------|
| 🔴 | Terracotta | `#E24A32` | Primario, CTAs, Acentos |
| ⚫ | Onyx | `#151618` | Texto principal, Fondos oscuros |
| 🔘 | Charcoal | `#3F434C` | Texto secundario |
| ⚪ | Ash | `#BAC1B9` | Bordes, Elementos sutiles |
| 🟢 | Honeydew | `#E4EEE3` | Fondos suaves, Badges |

### 3.2 Propuesta de Extensión de Paleta

Para mejorar la jerarquía visual y estados de interacción, propongo extender la paleta:

```
TERRACOTTA SCALE (Primario)
├── #F5B3A9  Terracotta 100 (Hover suave, backgrounds)
├── #ED7C6A  Terracotta 200 (Hover intermedio)
├── #E24A32  Terracotta 500 (Base - actual)
├── #C43D28  Terracotta 600 (Hover activo)
└── #9E311F  Terracotta 700 (Pressed state)

NEUTRAL SCALE (Grises)
├── #F8F9FA  Gray 50  (Fondos alternados)
├── #E9ECEF  Gray 100 (Bordes suaves)
├── #BAC1B9  Ash      (Actual)
├── #3F434C  Charcoal (Actual)
└── #151618  Onyx     (Actual)

SEMANTIC COLORS (Estados)
├── #22C55E  Success  (Validación, confirmación)
├── #EF4444  Error    (Errores, alertas)
├── #F59E0B  Warning  (Advertencias)
└── #3B82F6  Info     (Información)
```

### 3.3 Ratio de Contraste WCAG

| Combinación | Ratio | Cumple AA | Cumple AAA |
|-------------|-------|-----------|------------|
| Terracotta sobre Blanco | 4.8:1 | ✅ | ❌ |
| Onyx sobre Blanco | 18.1:1 | ✅ | ✅ |
| Blanco sobre Terracotta | 4.8:1 | ✅ | ❌ |
| Blanco sobre Onyx | 18.1:1 | ✅ | ✅ |

**Recomendación:** Para textos pequeños sobre Terracotta, usar blanco con font-weight: 600+ para garantizar legibilidad.

---

## 4. MARCO TEÓRICO UX/UI

### 4.1 LEYES DE GESTALT APLICABLES

#### 4.1.1 Ley de Proximidad
> "Los elementos cercanos se perciben como relacionados"

**Estado Actual:** Las cards de servicios tienen spacing uniforme.

**Propuesta:** Agrupar servicios en categorías visuales:
```
┌─────────────────────────────────────────────────────────┐
│  DESARROLLO           │  CONSULTORÍA & SOPORTE         │
│  ┌─────┐ ┌─────┐     │  ┌─────┐ ┌─────┐              │
│  │ Web │ │Móvil│     │  │Cons.│ │Sopor│              │
│  └─────┘ └─────┘     │  └─────┘ └─────┘              │
│  ┌─────┐ ┌─────┐     │                                │
│  │SaaS │ │ API │     │                                │
│  └─────┘ └─────┘     │                                │
└─────────────────────────────────────────────────────────┘
```

#### 4.1.2 Ley de Similitud
> "Elementos similares se perciben como grupo"

**Estado Actual:** Todas las cards de servicios tienen el mismo estilo.

**Propuesta:** Diferenciar servicios core (desarrollo) de servicios complementarios (consultoría) usando:
- Bordes más gruesos en servicios principales
- Iconos con fondo filled vs outlined
- Tamaño de card ligeramente mayor

#### 4.1.3 Ley de Cierre
> "El cerebro completa formas incompletas"

**Propuesta para Timeline de Proceso:**
```
    ①────②────③────④────⑤────⑥
    │    │    │    │    │    │
   [ ]  [ ]  [ ]  [ ]  [ ]  [ ]
```
Usar línea punteada que se "completa" con animación al hacer scroll, simbolizando el progreso del proyecto.

#### 4.1.4 Ley de Figura-Fondo
> "El cerebro separa elementos del fondo"

**Propuesta para Hero:**
- Aumentar contraste entre imagen dashboard y fondo
- Agregar sombra difusa (shadow-2xl) a elementos flotantes
- Usar blur en fondo para destacar contenido principal

#### 4.1.5 Ley de Continuidad
> "La vista sigue líneas y curvas naturalmente"

**Propuesta para Scroll Journey:**
```
                    Hero
                      │
              ┌───────▼───────┐
              │  Trust Banner │
              └───────┬───────┘
                      │
         ┌────────────┼────────────┐
         │            │            │
      Servicio    Servicio    Servicio
         │            │            │
         └────────────┼────────────┘
                      │
                      ▼
                   Proceso
```
Implementar una línea guía sutil que conecte secciones visualmente.

#### 4.1.6 Ley de Prägnanz (Simplicidad)
> "El cerebro prefiere formas simples y ordenadas"

**Propuesta:** Simplificar el Hero Section:
- Reducir elementos flotantes de 20 a 8
- Eliminar partículas que no aportan información
- Consolidar los 2 CTAs en una jerarquía más clara

### 4.2 HEURÍSTICAS DE NIELSEN

#### 4.2.1 Visibilidad del Estado del Sistema
**Problema:** El formulario no muestra progreso claro.

**Propuesta:**
```
┌──────────────────────────────────────────┐
│  PASO 1 de 3  ●──●──○                   │
│  ━━━━━━━━━━━━━━━━━░░░░░░░░░░░░░░░░░░░░  │
│                                          │
│  Información básica                      │
│  ┌──────────────────────────────────┐   │
│  │ Nombre *                          │   │
│  └──────────────────────────────────┘   │
└──────────────────────────────────────────┘
```

#### 4.2.2 Correspondencia entre Sistema y Mundo Real

**Propuesta para Calculadora:**
Usar metáforas visuales que PyMEs argentinas entiendan:
- Icono de "construcción" para desarrollo
- "Reloj" para timeline
- "Monedas" para presupuesto
- Mostrar precios en ARS y USD

#### 4.2.3 Control y Libertad del Usuario

**Propuesta:**
- Botón "Limpiar filtros" en calculadora
- "Volver atrás" en formulario multi-paso
- Guardado automático de progreso (localStorage)

#### 4.2.4 Consistencia y Estándares

**Propuesta de Sistema de Botones:**
```css
/* Botón Primario - Acción principal */
.btn-primary {
  background: #E24A32;
  color: white;
  padding: 16px 32px;
  border-radius: 8px;
  font-weight: 600;
}

/* Botón Secundario - Acción alternativa */
.btn-secondary {
  background: transparent;
  border: 2px solid #E24A32;
  color: #E24A32;
}

/* Botón Terciario - Enlaces */
.btn-tertiary {
  background: transparent;
  color: #E24A32;
  text-decoration: underline;
}
```

#### 4.2.5 Prevención de Errores

**Propuesta para Formulario:**
- Validación en tiempo real (no solo al enviar)
- Tooltips explicativos en campos complejos
- Confirmación antes de abandonar página con datos

#### 4.2.6 Reconocimiento sobre Recuerdo

**Propuesta:**
- Mostrar servicios seleccionados en calculadora como "chips"
- Breadcrumbs visuales en proceso de contacto
- Iconografía consistente en toda la landing

#### 4.2.7 Flexibilidad y Eficiencia de Uso

**Propuesta:**
- Shortcuts de teclado (Esc para cerrar modales)
- Scroll suave a secciones desde header
- Quick actions en mobile (tap to call, tap to WhatsApp)

#### 4.2.8 Diseño Estético y Minimalista

**Propuesta de Reducción:**
| Elemento | Actual | Propuesto |
|----------|--------|-----------|
| Partículas Hero | 20 | 6-8 |
| Servicios visibles | 6 | 4 + "Ver más" |
| Pasos proceso | 6 | 4 principales |
| FAQs iniciales | 8 | 4 + expandir |

#### 4.2.9 Ayuda a Reconocer y Recuperarse de Errores

**Propuesta:**
```
┌─────────────────────────────────────────┐
│ ❌ Email inválido                        │
│                                         │
│ Por favor ingresa un email válido       │
│ Ejemplo: tunombre@empresa.com           │
│                                         │
│ [Corregir]                              │
└─────────────────────────────────────────┘
```

#### 4.2.10 Ayuda y Documentación

**Propuesta:**
- Tooltips en campos del formulario
- Chat flotante con respuestas predefinidas
- Links a casos de éxito en servicios

### 4.3 LEYES UX ADICIONALES

#### 4.3.1 Ley de Fitts
> "El tiempo para alcanzar un objetivo depende de la distancia y tamaño"

**Propuesta CTAs:**
```
ACTUAL                    PROPUESTO
┌──────────────┐          ┌────────────────────────┐
│ Contactar    │    →     │    CONTACTAR AHORA     │
└──────────────┘          │    ✓ Respuesta 24h     │
     180px                └────────────────────────┘
                                   240px
```
- Aumentar tamaño de CTAs principales a mínimo 48px altura
- Área clickeable extendida con padding generoso

#### 4.3.2 Ley de Hick
> "El tiempo de decisión aumenta con el número de opciones"

**Propuesta Servicios:**
```
ACTUAL: 6 servicios simultáneos

PROPUESTO:
┌─────────────────────────────────────────────┐
│  ¿Qué necesitas desarrollar?                │
│                                             │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │   WEB   │  │  MÓVIL  │  │  AMBOS  │     │
│  └─────────┘  └─────────┘  └─────────┘     │
│                                             │
│  [Ver todos los servicios →]                │
└─────────────────────────────────────────────┘
```

#### 4.3.3 Ley de Jakob
> "Los usuarios prefieren que tu sitio funcione como otros que ya conocen"

**Propuesta:**
- Header fijo con logo izquierda, nav centro, CTA derecha ✅ (actual)
- Footer con 4 columnas estándar ✅ (actual)
- Formulario con labels arriba del campo ✅ (actual)

#### 4.3.4 Ley de Miller (7±2)
> "La memoria de trabajo retiene ~7 elementos"

**Propuesta:**
| Sección | Elementos Actuales | Propuesta |
|---------|-------------------|-----------|
| Servicios | 6 | 4 destacados + 2 secundarios |
| Proceso | 6 | 4 fases principales |
| Diferenciadores | 4 | ✅ Correcto |
| Portfolio | 4 | ✅ Correcto |
| FAQ | 8 | 5-6 principales |

#### 4.3.5 Ley de Parkinson
> "El trabajo se expande hasta llenar el tiempo disponible"

**Propuesta Formulario:**
- Dividir en pasos cortos (máx 3 campos por paso)
- Mostrar progreso visual
- Indicar tiempo estimado: "2 minutos para completar"

#### 4.3.6 Efecto Von Restorff (Aislamiento)
> "Los elementos que rompen el patrón son más memorables"

**Propuesta:**
```
SERVICIOS GRID
┌─────────┐ ┌─────────┐ ┌─────────┐
│  Web    │ │  Móvil  │ │  SaaS   │
└─────────┘ └─────────┘ └─────────┘

┌───────────────────────────────────────────┐
│  ★ SERVICIO DESTACADO                     │
│  Consultoría Tech - Evaluación gratuita   │
│  [Agendar llamada →]                      │
└───────────────────────────────────────────┘

┌─────────┐ ┌─────────┐
│  API    │ │ Soporte │
└─────────┘ └─────────┘
```

#### 4.3.7 Efecto Zeigarnik
> "Las tareas incompletas se recuerdan mejor"

**Propuesta:**
- Progress bar en formulario que queda "incompleta"
- Mensaje: "¡Solo te falta 1 paso!"
- Guardado de draft con reminder

---

## 5. PROPUESTAS POR SECCIÓN

### 5.1 HEADER

#### Estado Actual
- Logo + Nav + CTA "Contactar"
- Menú hamburguesa en mobile

#### Propuestas

**A) Sticky Header con Micro-CTA:**
```
┌──────────────────────────────────────────────────────────────┐
│  🔶 HIXO    Servicios  Proceso  Portfolio  FAQ    [Cotizar] │
└──────────────────────────────────────────────────────────────┘
                            ↓ scroll
┌──────────────────────────────────────────────────────────────┐
│  🔶 HIXO         [━━━━━░░░░░]  Leyendo: Servicios  [Cotizar]│
└──────────────────────────────────────────────────────────────┘
```
- Progress bar de scroll
- Indicador de sección actual
- CTA siempre visible

**B) Megamenu para Servicios:**
```
┌─────────────────────────────────────────────────────┐
│  Servicios ▼                                        │
├─────────────────────────────────────────────────────┤
│  DESARROLLO          CONSULTORÍA                    │
│  → Web               → Auditoría                    │
│  → Móvil             → Roadmap                      │
│  → SaaS              → Arquitectura                 │
│  → API                                              │
│                      SOPORTE                        │
│                      → Mantenimiento                │
│                      → 24/7                         │
└─────────────────────────────────────────────────────┘
```

**Animación Propuesta:**
```javascript
// Header shrink on scroll
const headerVariants = {
  top: { height: 80, backgroundColor: "rgba(255,255,255,0)" },
  scrolled: {
    height: 64,
    backgroundColor: "rgba(255,255,255,0.95)",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
  }
}
```

---

### 5.2 HERO SECTION

#### Estado Actual
- Título: "Software que escala contigo"
- 2 CTAs
- Imagen dashboard
- 20 partículas flotantes
- Elementos decorativos

#### Propuestas

**A) Hero Simplificado con Video Background:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│         SOFTWARE QUE                                            │
│         ESCALA CONTIGO                        [Video loop      │
│         ─────────────                          de dashboard     │
│         Desarrollamos soluciones               en acción]       │
│         digitales para PyMEs                                    │
│         argentinas que quieren                                  │
│         crecer sin límites.                                     │
│                                                                 │
│         [████ COMENZAR PROYECTO ████]                           │
│                                                                 │
│         ↓ Scroll para conocer más                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**B) Hero con Social Proof Integrado:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│     "El equipo de Hixo transformó                               │
│      nuestra operación en 3 meses"                              │
│                                                                 │
│      ★★★★★  — Juan Pérez, CEO de TechPyme                       │
│                                                                 │
│     ──────────────────────────────                              │
│                                                                 │
│     SOFTWARE QUE ESCALA CONTIGO                                 │
│                                                                 │
│     [COMENZAR AHORA]  [VER CASOS →]                             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Propuesta de Headline Alternativo (Test A/B):**

| Versión | Headline | Enfoque |
|---------|----------|---------|
| A (Actual) | "Software que escala contigo" | Escalabilidad |
| B | "Tu próximo software, sin complicaciones" | Simplicidad |
| C | "De idea a producto en 6 semanas" | Velocidad |
| D | "Software a medida para PyMEs argentinas" | Localización |

**Animación Propuesta:**
```javascript
// Staggered text reveal
const heroTextVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] // Custom easing
    }
  })
}

// Palabra destacada con typing effect
const highlightVariants = {
  hidden: { width: 0 },
  visible: {
    width: "100%",
    transition: { duration: 0.8, delay: 0.5 }
  }
}
```

---

### 5.3 TRUST BANNER

#### Estado Actual
- 4 métricas: 100% Satisfacción, 24-48h Respuesta, 50+ Proyectos, 5★ Rating
- Fondo degradado oscuro

#### Propuestas

**A) Animated Counter con Iconografía Mejorada:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│    🛡️               ⚡               👥               ⭐        │
│                                                                 │
│   100%             24h              50+              5.0        │
│   ─────            ───              ───              ───        │
│   Satisfacción     Respuesta        Proyectos        Rating     │
│   garantizada      promedio         entregados       clientes   │
│                                                                 │
│   [Ver testimonios →]                                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**B) Social Proof Dinámico:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   "Excelente trabajo"     +50 proyectos    24h respuesta        │
│    ★★★★★ - María L.       completados      garantizada          │
│                                                                 │
│   ──────────────────────────────────────────────────────────    │
│   Empresas que confían: [Logo1] [Logo2] [Logo3] [Logo4] [+12]   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Animación Propuesta:**
```javascript
// Contador animado
const CounterAnimation = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}{suffix}</span>;
};

// Uso: <CounterAnimation target={50} suffix="+" />
```

---

### 5.4 SERVICIOS SECTION

#### Estado Actual
- Grid 3x2 con 6 servicios iguales
- Cards expandibles con "Ver más"

#### Propuestas

**A) Servicios con Jerarquía Visual:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   NUESTROS SERVICIOS                                            │
│   ──────────────────                                            │
│                                                                 │
│   ┌───────────────────────────────────────────────────────┐     │
│   │  ★ DESARROLLO A MEDIDA                                │     │
│   │     Plataformas web, apps móviles y sistemas SaaS     │     │
│   │     [Explorar soluciones →]                           │     │
│   └───────────────────────────────────────────────────────┘     │
│                                                                 │
│   ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│   │    WEB      │ │   MÓVIL     │ │    SaaS     │               │
│   │   ────      │ │   ────      │ │    ────     │               │
│   │  React,     │ │  iOS,       │ │  Multi-     │               │
│   │  Next.js    │ │  Android    │ │  tenant     │               │
│   └─────────────┘ └─────────────┘ └─────────────┘               │
│                                                                 │
│   ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─     │
│                                                                 │
│   ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│   │    API      │ │ CONSULTORÍA │ │   SOPORTE   │               │
│   │   ────      │ │   ────      │ │    ────     │               │
│   │ Integraciones│ │  Roadmap    │ │   24/7      │               │
│   └─────────────┘ └─────────────┘ └─────────────┘               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**B) Servicios Interactivos (Tabs):**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   [ WEB ]  [ MÓVIL ]  [ SaaS ]  [ API ]  [ CONSUL ]  [ SOPORTE] │
│   ━━━━━━                                                        │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   DESARROLLO WEB PERSONALIZADO                          │   │
│   │   ────────────────────────────                          │   │
│   │                                                         │   │
│   │   Construimos plataformas web escalables que            │   │
│   │   crecen con tu negocio.                                │   │
│   │                                                         │   │
│   │   ✓ React & Next.js        ✓ SEO optimizado            │   │
│   │   ✓ 100% Responsive        ✓ Panel admin               │   │
│   │                                                         │   │
│   │   Desde $6,000 USD    [Ver casos de éxito →]            │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Animación Propuesta:**
```javascript
// Card hover con perspectiva 3D
const serviceCardVariants = {
  rest: {
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
  },
  hover: {
    scale: 1.03,
    rotateX: -5,
    rotateY: 5,
    boxShadow: "0 20px 40px rgba(226,74,50,0.15)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20
    }
  }
};

// Icono con pulse
const iconPulse = {
  rest: { scale: 1 },
  hover: {
    scale: [1, 1.2, 1],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      repeatDelay: 1
    }
  }
};
```

---

### 5.5 PROCESO SECTION

#### Estado Actual
- Timeline horizontal con 6 pasos
- Números en círculos terracotta
- Vertical en mobile

#### Propuestas

**A) Timeline Interactivo con Progreso:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   CÓMO TRABAJAMOS                                               │
│   ────────────────                                              │
│                                                                 │
│   ①━━━━━━━②━━━━━━━③━━━━━━━④                                     │
│   │       │       │       │                                     │
│   ▼       ▼       ▼       ▼                                     │
│                                                                 │
│   ┌───────┐                                                     │
│   │ PASO  │  CONSULTA INICIAL                                   │
│   │  01   │  ─────────────────                                  │
│   │       │  Entendemos tu negocio, objetivos                   │
│   │  🎯   │  y desafíos en una llamada de 30 min.              │
│   │       │                                                     │
│   │       │  → Resultado: Brief del proyecto                    │
│   │       │  → Duración: 1-2 días                               │
│   └───────┘                                                     │
│                                                                 │
│   [← Anterior]                              [Siguiente →]       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**B) Timeline con Estimación de Tiempo:**
```
        Semana 1        Semana 2-3       Semana 4-5       Semana 6
           │               │                │                │
    ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
    │  Consulta   │ │   Diseño    │ │ Desarrollo  │ │ Lanzamiento │
    │  + Brief    │ │  + Propuesta│ │  + Testing  │ │  + Soporte  │
    └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘
```

**Animación Propuesta:**
```javascript
// Línea de progreso que se dibuja
const lineVariants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: {
      duration: 2,
      ease: "easeInOut"
    }
  }
};

// Paso activo con glow
const stepVariants = {
  inactive: {
    scale: 1,
    boxShadow: "0 0 0 0 rgba(226,74,50,0)"
  },
  active: {
    scale: 1.1,
    boxShadow: [
      "0 0 0 0 rgba(226,74,50,0.4)",
      "0 0 0 20px rgba(226,74,50,0)",
    ],
    transition: {
      boxShadow: {
        duration: 1.5,
        repeat: Infinity
      }
    }
  }
};
```

---

### 5.6 DIFERENCIADORES SECTION

#### Estado Actual
- 4 items con layout alternado imagen/texto
- Badges descriptivos
- Imágenes Unsplash

#### Propuestas

**A) Cards con Hover Reveal:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   POR QUÉ ELEGIRNOS                                             │
│   ─────────────────                                             │
│                                                                 │
│   ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────┐│
│   │              │ │              │ │              │ │        ││
│   │   💬         │ │   💰         │ │   🎯         │ │   📅   ││
│   │              │ │              │ │              │ │        ││
│   │ COMUNICACIÓN │ │   PRECIOS    │ │  RESULTADOS  │ │FLEXIBI-││
│   │    CLARA     │ │TRANSPARENTES │ │   MEDIBLES   │ │  LIDAD ││
│   │              │ │              │ │              │ │        ││
│   │  Reuniones   │ │ Sin costos   │ │  KPIs desde  │ │ Cambios││
│   │  semanales   │ │   ocultos    │ │   día 1      │ │sin costo│
│   │              │ │              │ │              │ │        ││
│   └──────────────┘ └──────────────┘ └──────────────┘ └────────┘│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

                         ↓ HOVER

┌──────────────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │                                                              │ │
│ │   COMUNICACIÓN CLARA                                         │ │
│ │   ──────────────────                                         │ │
│ │                                                              │ │
│ │   • Reuniones semanales de avance                            │ │
│ │   • Canal directo Slack/WhatsApp                             │ │
│ │   • Updates de código en tiempo real                         │ │
│ │   • Demos cada 2 semanas                                     │ │
│ │                                                              │ │
│ │   "La comunicación con Hixo es impecable"                    │ │
│ │    — Cliente satisfecho                                      │ │
│ │                                                              │ │
│ └──────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

**B) Comparativa con Competencia:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   HIXO vs OTROS                                                 │
│   ─────────────                                                 │
│                                                                 │
│                        HIXO        Freelancer    Agencia Grande │
│   ──────────────────────────────────────────────────────────    │
│   Comunicación         ✓ Directa   ⚠️ Variable   ❌ Por capas   │
│   Precios              ✓ Fijos     ⚠️ Variables  ❌ +50%        │
│   Flexibilidad         ✓ Alta      ✓ Alta       ❌ Baja         │
│   Soporte post         ✓ Incluido  ❌ Extra      ⚠️ Extra       │
│   Equipo dedicado      ✓ Sí        ❌ Solo       ✓ Sí           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Animación Propuesta:**
```javascript
// Flip card 3D
const flipVariants = {
  front: {
    rotateY: 0,
    transition: { duration: 0.6 }
  },
  back: {
    rotateY: 180,
    transition: { duration: 0.6 }
  }
};

// Staggered badges
const badgeVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.1 }
  })
};
```

---

### 5.7 PORTFOLIO SECTION

#### Estado Actual
- Carrusel con 4 proyectos
- Imagen + descripción
- Tech stack badges

#### Propuestas

**A) Portfolio con Filtros:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   CASOS DE ÉXITO                                                │
│   ──────────────                                                │
│                                                                 │
│   [ Todos ] [ E-commerce ] [ Apps ] [ SaaS ] [ Dashboard ]      │
│    ━━━━━━                                                       │
│                                                                 │
│   ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐   │
│   │                 │ │                 │ │                 │   │
│   │   [Imagen]      │ │   [Imagen]      │ │   [Imagen]      │   │
│   │                 │ │                 │ │                 │   │
│   │   E-commerce    │ │   Reservas      │ │   Delivery      │   │
│   │   Local         │ │   Hotel         │ │   App           │   │
│   │                 │ │                 │ │                 │   │
│   │   +200% ventas  │ │   -85% no-shows │ │   30% ahorro    │   │
│   │                 │ │                 │ │                 │   │
│   │   [Ver caso →]  │ │   [Ver caso →]  │ │   [Ver caso →]  │   │
│   └─────────────────┘ └─────────────────┘ └─────────────────┘   │
│                                                                 │
│   [Ver todos los proyectos →]                                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**B) Portfolio con Testimonial Integrado:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   [========== Imagen del proyecto ==========]           │   │
│   │                                                         │   │
│   │   E-COMMERCE LOCAL                                      │   │
│   │   ────────────────                                      │   │
│   │   Industria: Retail                                     │   │
│   │                                                         │   │
│   │   "Pasamos de 0 a 1000+ productos online en            │   │
│   │    2 meses. El equipo de Hixo hizo posible              │   │
│   │    lo que parecía imposible."                           │   │
│   │                                                         │   │
│   │   [Foto] Juan García                                    │   │
│   │          CEO, TiendaLocal                               │   │
│   │                                                         │   │
│   │   RESULTADOS:                                           │   │
│   │   ┌────────┐ ┌────────┐ ┌────────┐                     │   │
│   │   │ +200%  │ │ 1000+  │ │  4.8★  │                     │   │
│   │   │ ventas │ │productos│ │ rating │                     │   │
│   │   └────────┘ └────────┘ └────────┘                     │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│         ○ ● ○ ○                    [← Prev] [Next →]            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Animación Propuesta:**
```javascript
// Slide con parallax
const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 }
    }
  },
  exit: (direction) => ({
    x: direction < 0 ? 1000 : -1000,
    opacity: 0
  })
};

// Image zoom on hover
const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.4 }
  }
};
```

---

### 5.8 CALCULADORA SECTION

#### Estado Actual
- Sliders para inputs
- Panel lateral con resultado
- Desglose de costos

#### Propuestas

**A) Calculadora Gamificada:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   CALCULA TU PROYECTO                                           │
│   ───────────────────                                           │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   PASO 1 de 4  ●━━●━━○━━○                               │   │
│   │   ━━━━━━━━━━━━━━━━━░░░░░░░░░░░░░░░░░░░░░                │   │
│   │                                                         │   │
│   │   ¿Qué tipo de proyecto necesitas?                      │   │
│   │                                                         │   │
│   │   ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐      │   │
│   │   │   📱    │ │   🌐    │ │   🛒    │ │   📊    │      │   │
│   │   │  App    │ │   Web   │ │E-commerce│ │  Admin  │      │   │
│   │   │ Móvil   │ │         │ │         │ │         │      │   │
│   │   │ $8k+   │ │  $6k+   │ │  $10k+  │ │  $7k+   │      │   │
│   │   └─────────┘ └─────────┘ └─────────┘ └─────────┘      │   │
│   │                  ✓                                      │   │
│   │                                                         │   │
│   │   [← Anterior]                        [Siguiente →]     │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │   TU ESTIMACIÓN                                         │   │
│   │   ━━━━━━━━━━━━━━                                        │   │
│   │                                                         │   │
│   │   $6,000 - $9,000 USD                                   │   │
│   │                                                         │   │
│   │   ⏱️ 6-8 semanas                                        │   │
│   │                                                         │   │
│   │   [Obtener cotización exacta]                           │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**B) Calculadora con Comparador:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   TU INVERSIÓN vs BENEFICIO                                     │
│   ─────────────────────────                                     │
│                                                                 │
│   Inversión:     $8,000 USD                                     │
│                                                                 │
│   Retorno estimado (año 1):                                     │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ ████████████████████████████░░░░░░░░░░░░░░░░░░ $24,000  │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ROI: 200%  │  Payback: 4 meses                                │
│                                                                 │
│   Basado en promedios de proyectos similares                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Animación Propuesta:**
```javascript
// Slider con feedback táctil
const sliderThumbVariants = {
  rest: { scale: 1 },
  drag: {
    scale: 1.2,
    boxShadow: "0 0 20px rgba(226,74,50,0.5)"
  }
};

// Número animado cuando cambia
const priceVariants = {
  initial: { opacity: 0, y: -20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 500 }
  }
};

// Progress bar del paso
const progressVariants = {
  initial: { width: "0%" },
  animate: (step) => ({
    width: `${(step / 4) * 100}%`,
    transition: { duration: 0.5, ease: "easeOut" }
  })
};
```

---

### 5.9 FAQ SECTION

#### Estado Actual
- Acordeón con 4 categorías
- 8 preguntas totales
- CTA WhatsApp al final

#### Propuestas

**A) FAQ con Búsqueda:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   PREGUNTAS FRECUENTES                                          │
│   ────────────────────                                          │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ 🔍  Buscar pregunta...                                  │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   [ Costos ] [ Tiempos ] [ Soporte ] [ Proceso ]                │
│    ━━━━━━                                                       │
│                                                                 │
│   ▼  ¿Cuánto cuesta desarrollar un proyecto?                    │
│   ─────────────────────────────────────────────────────────     │
│   Los proyectos comienzan desde $5,000 USD para MVPs            │
│   básicos. El costo final depende de la complejidad,            │
│   funcionalidades y timeline deseado.                           │
│                                                                 │
│   💡 Tip: Usa nuestra calculadora para una estimación           │
│      personalizada → [Ir a calculadora]                         │
│   ─────────────────────────────────────────────────────────     │
│                                                                 │
│   ▶  ¿Ofrecen planes de pago?                                   │
│   ▶  ¿Qué incluye el presupuesto?                               │
│                                                                 │
│   ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─       │
│                                                                 │
│   ¿No encontrás tu pregunta?                                    │
│   [Escribinos por WhatsApp →]                                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**B) FAQ con Votación:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ▼  ¿Cuánto cuesta desarrollar un proyecto?                    │
│   ─────────────────────────────────────────────────────────     │
│   Los proyectos comienzan desde $5,000 USD...                   │
│                                                                 │
│   ¿Te fue útil esta respuesta?                                  │
│   [👍 Sí (42)] [👎 No (3)]                                      │
│   ─────────────────────────────────────────────────────────     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Animación Propuesta:**
```javascript
// Expand/collapse suave
const accordionVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.3 },
      opacity: { duration: 0.2 }
    }
  },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.3 },
      opacity: { duration: 0.3, delay: 0.1 }
    }
  }
};

// Chevron rotation
const chevronVariants = {
  collapsed: { rotate: 0 },
  expanded: { rotate: 180 }
};

// Highlight en búsqueda
const highlightVariants = {
  initial: { backgroundColor: "transparent" },
  highlight: {
    backgroundColor: ["#E24A3233", "transparent"],
    transition: { duration: 1.5 }
  }
};
```

---

### 5.10 CONTACTO SECTION

#### Estado Actual
- Formulario con validación
- Sidebar con pasos siguientes
- Upload de archivos

#### Propuestas

**A) Formulario Multi-Step:**
```
PASO 1: Sobre vos
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   CONTACTANOS                                                   │
│   ───────────                                                   │
│                                                                 │
│   ●━━━○━━━○  Paso 1 de 3: Sobre vos                            │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   Nombre *                                              │   │
│   │   ┌───────────────────────────────────────────────┐     │   │
│   │   │ Tu nombre                                     │     │   │
│   │   └───────────────────────────────────────────────┘     │   │
│   │                                                         │   │
│   │   Email *                                               │   │
│   │   ┌───────────────────────────────────────────────┐     │   │
│   │   │ tu@email.com                                  │     │   │
│   │   └───────────────────────────────────────────────┘     │   │
│   │                                                         │   │
│   │   Tipo de empresa                                       │   │
│   │   ┌───────────────────────────────────────────────┐     │   │
│   │   │ Seleccionar...                              ▼ │     │   │
│   │   └───────────────────────────────────────────────┘     │   │
│   │                                                         │   │
│   │                                    [Siguiente →]        │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

PASO 2: Tu proyecto

┌─────────────────────────────────────────────────────────────────┐
│   ○━━━●━━━○  Paso 2 de 3: Tu proyecto                          │
│                                                                 │
│   Presupuesto estimado                                          │
│   $5k ━━━━━━━━━●━━━━━━━━━ $50k                                  │
│                $15,000                                          │
│                                                                 │
│   Contanos sobre tu proyecto *                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │ Describí brevemente qué necesitas...                    │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   [← Anterior]                            [Siguiente →]         │
└─────────────────────────────────────────────────────────────────┘

PASO 3: Confirmar
┌─────────────────────────────────────────────────────────────────┐
│   ○━━━○━━━●  Paso 3 de 3: Confirmar                            │
│                                                                 │
│   RESUMEN                                                       │
│   ───────                                                       │
│   Nombre: Juan Pérez                                            │
│   Email: juan@empresa.com                                       │
│   Tipo: PyME                                                    │
│   Presupuesto: ~$15,000                                         │
│   Proyecto: Desarrollo de e-commerce...                         │
│                                                                 │
│   ☑ Acepto la política de privacidad                           │
│                                                                 │
│   [← Anterior]              [████ ENVIAR MENSAJE ████]          │
│                                                                 │
│   🔒 Tus datos están protegidos                                 │
└─────────────────────────────────────────────────────────────────┘
```

**B) Formulario con Chat-Like UI:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   HABLEMOS DE TU PROYECTO                                       │
│   ───────────────────────                                       │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   🤖 Hola! Soy el asistente de Hixo.                    │   │
│   │      ¿Cómo te llamas?                                   │   │
│   │                                                         │   │
│   │                                    Juan Pérez 👤        │   │
│   │                                                         │   │
│   │   🤖 Mucho gusto Juan! ¿Cuál es tu email               │   │
│   │      para que podamos contactarte?                      │   │
│   │                                                         │   │
│   │                            juan@empresa.com 👤          │   │
│   │                                                         │   │
│   │   🤖 Perfecto! ¿Qué tipo de proyecto                   │   │
│   │      te gustaría desarrollar?                           │   │
│   │                                                         │   │
│   │   [ App Móvil ] [ Web ] [ E-commerce ] [ Otro ]         │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Escribí tu mensaje...                            [→]    │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Animación Propuesta:**
```javascript
// Step transition
const stepTransition = {
  initial: { x: 100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -100, opacity: 0 },
  transition: { duration: 0.3 }
};

// Success celebration
const successVariants = {
  initial: { scale: 0, rotate: -180 },
  animate: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 10
    }
  }
};

// Confetti on submit
const confettiConfig = {
  particleCount: 100,
  spread: 70,
  origin: { y: 0.6 },
  colors: ['#E24A32', '#E4EEE3', '#151618']
};
```

---

### 5.11 FOOTER

#### Estado Actual
- 4 columnas: Logo, Links, Contacto, Newsletter
- Fondo Onyx

#### Propuestas

**A) Footer con CTA Destacado:**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   ¿LISTO PARA EMPEZAR TU PROYECTO?                      │   │
│   │                                                         │   │
│   │   [████ AGENDAR LLAMADA GRATUITA ████]                  │   │
│   │                                                         │   │
│   │   Sin compromiso • 30 minutos • 100% gratuito           │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   🔶 HIXO           SERVICIOS         RECURSOS        CONTACTO  │
│   SOLUTIONS                                                     │
│                     Web               Blog            Email     │
│   Software que      Móvil             Casos           WhatsApp  │
│   escala contigo    SaaS              FAQ             LinkedIn  │
│                     API               Calculadora               │
│                     Consultoría                                 │
│                                                                 │
│   ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─   │
│                                                                 │
│   © 2026 Hixo Solutions    Términos    Privacidad    🛡️ HTTPS  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 6. SISTEMA DE ANIMACIONES

### 6.1 Principios de Motion Design

#### A) Timing y Easing

| Tipo | Duración | Easing | Uso |
|------|----------|--------|-----|
| Micro-interacción | 150-200ms | ease-out | Hover, focus |
| Transición UI | 200-300ms | ease-in-out | Tabs, toggles |
| Entrada elemento | 300-500ms | ease-out | Cards, sections |
| Animación compleja | 500-1000ms | custom spring | Hero, celebrations |

```javascript
// Easing personalizado para Hixo
const hixoEasing = {
  smooth: [0.25, 0.1, 0.25, 1.0],      // Transiciones suaves
  bounce: [0.68, -0.55, 0.265, 1.55],  // Efecto rebote
  sharp: [0.4, 0, 0.2, 1]              // Movimientos rápidos
};
```

#### B) Jerarquía de Animación

```
PRIORIDAD ALTA (siempre animar)
├── CTAs principales (botones de conversión)
├── Estados de hover importantes
├── Feedback de formularios
└── Transiciones de página

PRIORIDAD MEDIA (animar si no afecta performance)
├── Entrada de secciones (scroll-triggered)
├── Carruseles y sliders
├── Acordeones y expansiones
└── Tooltips y popovers

PRIORIDAD BAJA (opcional/decorativo)
├── Partículas de fondo
├── Iconos animados
├── Micro-decoraciones
└── Easter eggs
```

### 6.2 Animaciones por Trigger

#### A) On Load (Carga inicial)
```javascript
// Hero sequence
const heroSequence = {
  logo: { delay: 0, duration: 0.5 },
  headline: { delay: 0.2, duration: 0.6 },
  subheadline: { delay: 0.4, duration: 0.5 },
  cta: { delay: 0.6, duration: 0.4 },
  image: { delay: 0.3, duration: 0.8 }
};
```

#### B) On Scroll (Scroll-triggered)
```javascript
// Intersection Observer config
const scrollTrigger = {
  threshold: 0.2,        // 20% visible
  triggerOnce: true,     // Solo una vez
  rootMargin: "-50px"    // Offset
};

// Variantes comunes
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

const staggerChildren = {
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};
```

#### C) On Hover
```javascript
// Button hover
const buttonHover = {
  scale: 1.02,
  boxShadow: "0 10px 30px rgba(226,74,50,0.3)",
  transition: { duration: 0.2 }
};

// Card hover
const cardHover = {
  y: -8,
  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  transition: { type: "spring", stiffness: 300 }
};

// Link hover
const linkHover = {
  color: "#E24A32",
  x: 5,
  transition: { duration: 0.15 }
};
```

#### D) On Focus (Accesibilidad)
```javascript
// Focus ring animado
const focusRing = {
  boxShadow: [
    "0 0 0 0 rgba(226,74,50,0)",
    "0 0 0 4px rgba(226,74,50,0.3)"
  ],
  transition: { duration: 0.2 }
};
```

### 6.3 Animaciones Específicas por Sección

#### Hero Section
```javascript
// Partículas optimizadas (reducidas de 20 a 8)
const particleVariants = {
  animate: (i) => ({
    y: [0, -30, 0],
    opacity: [0.3, 0.6, 0.3],
    transition: {
      duration: 3 + i * 0.5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  })
};

// Texto con highlight
const highlightVariants = {
  hidden: {
    backgroundSize: "0% 100%"
  },
  visible: {
    backgroundSize: "100% 100%",
    transition: { duration: 0.8, delay: 0.5 }
  }
};
```

#### Trust Banner
```javascript
// Counter animación
const counterAnimation = (target) => ({
  initial: 0,
  animate: target,
  transition: { duration: 2, ease: "easeOut" }
});

// Icon pulse
const iconPulse = {
  animate: {
    scale: [1, 1.1, 1],
    transition: {
      duration: 2,
      repeat: Infinity
    }
  }
};
```

#### Servicios
```javascript
// Card entrance staggered
const cardStagger = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5
    }
  })
};

// Expand animation
const expandVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
    marginTop: 0
  },
  expanded: {
    height: "auto",
    opacity: 1,
    marginTop: 16,
    transition: {
      height: { duration: 0.3 },
      opacity: { duration: 0.2, delay: 0.1 }
    }
  }
};
```

#### Proceso Timeline
```javascript
// Línea que se dibuja
const timelineLineVariants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: {
      duration: 1.5,
      ease: "easeInOut"
    }
  }
};

// Números que aparecen
const stepNumberVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i) => ({
    scale: 1,
    opacity: 1,
    transition: {
      delay: 0.3 + i * 0.2,
      type: "spring",
      stiffness: 200
    }
  })
};
```

#### Calculadora
```javascript
// Slider thumb
const sliderThumb = {
  rest: { scale: 1 },
  active: {
    scale: 1.3,
    boxShadow: "0 0 20px rgba(226,74,50,0.5)"
  }
};

// Price update
const priceUpdate = {
  initial: { opacity: 0, y: -10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" }
  }
};
```

### 6.4 Reducción de Motion (Accesibilidad)

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

```javascript
// Hook para detectar preferencia
const usePrefersReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);

    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return prefersReducedMotion;
};
```

---

## 7. IMPLEMENTACIÓN TÉCNICA

### 7.1 Variables CSS Propuestas

```css
/* src/styles/theme.css - Extensión */

:root {
  /* Colores Base (existentes) */
  --hixo-terracotta: #E24A32;
  --hixo-onyx: #151618;
  --hixo-charcoal: #3F434C;
  --hixo-ash: #BAC1B9;
  --hixo-honeydew: #E4EEE3;

  /* Escala Terracotta (nuevo) */
  --hixo-terracotta-100: #F5B3A9;
  --hixo-terracotta-200: #ED7C6A;
  --hixo-terracotta-500: #E24A32;
  --hixo-terracotta-600: #C43D28;
  --hixo-terracotta-700: #9E311F;

  /* Escala Neutral (nuevo) */
  --hixo-gray-50: #F8F9FA;
  --hixo-gray-100: #E9ECEF;

  /* Semantic (nuevo) */
  --hixo-success: #22C55E;
  --hixo-error: #EF4444;
  --hixo-warning: #F59E0B;
  --hixo-info: #3B82F6;

  /* Spacing Scale */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;

  /* Animation Timing */
  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1.0);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);

  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.12);
  --shadow-xl: 0 16px 48px rgba(0,0,0,0.16);
  --shadow-terracotta: 0 8px 24px rgba(226,74,50,0.25);

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
}
```

### 7.2 Componentes Motion Reutilizables

```typescript
// src/components/motion/FadeInSection.tsx
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FadeInSectionProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const FadeInSection = ({
  children,
  delay = 0,
  direction = 'up'
}: FadeInSectionProps) => {
  const directionOffset = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directionOffset[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
};
```

```typescript
// src/components/motion/StaggerContainer.tsx
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
}

export const StaggerContainer = ({
  children,
  staggerDelay = 0.1
}: StaggerContainerProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: {
          transition: { staggerChildren: staggerDelay }
        }
      }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children }: { children: ReactNode }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
};
```

```typescript
// src/components/motion/AnimatedCounter.tsx
import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export const AnimatedCounter = ({
  target,
  suffix = '',
  prefix = '',
  duration = 2
}: AnimatedCounterProps) => {
  const spring = useSpring(0, {
    duration: duration * 1000,
    bounce: 0
  });

  const display = useTransform(spring, (value) =>
    `${prefix}${Math.floor(value)}${suffix}`
  );

  useEffect(() => {
    spring.set(target);
  }, [target, spring]);

  return <motion.span>{display}</motion.span>;
};
```

### 7.3 Hooks Personalizados

```typescript
// src/hooks/useScrollProgress.ts
import { useState, useEffect } from 'react';

export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'trust', 'services', 'process',
                      'differentiators', 'portfolio', 'calculator',
                      'faq', 'contact'];

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress((scrollTop / docHeight) * 100);

      // Detectar sección actual
      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setCurrentSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { progress, currentSection };
};
```

```typescript
// src/hooks/useInView.ts
import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  threshold?: number;
  triggerOnce?: boolean;
  rootMargin?: string;
}

export const useInView = (options: UseInViewOptions = {}) => {
  const { threshold = 0.2, triggerOnce = true, rootMargin = '0px' } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) observer.unobserve(element);
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, triggerOnce, rootMargin]);

  return { ref, isInView };
};
```

### 7.4 Tailwind Config Extendido

```javascript
// tailwind.config.js - Extensiones propuestas
module.exports = {
  theme: {
    extend: {
      colors: {
        hixo: {
          terracotta: {
            100: '#F5B3A9',
            200: '#ED7C6A',
            DEFAULT: '#E24A32',
            600: '#C43D28',
            700: '#9E311F',
          },
          onyx: '#151618',
          charcoal: '#3F434C',
          ash: '#BAC1B9',
          honeydew: '#E4EEE3',
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'pulse-soft': 'pulseSoft 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'draw-line': 'drawLine 1.5s ease-in-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        drawLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      boxShadow: {
        'hixo-sm': '0 2px 4px rgba(0,0,0,0.05)',
        'hixo-md': '0 4px 12px rgba(0,0,0,0.08)',
        'hixo-lg': '0 8px 24px rgba(0,0,0,0.12)',
        'hixo-xl': '0 16px 48px rgba(0,0,0,0.16)',
        'hixo-terracotta': '0 8px 24px rgba(226,74,50,0.25)',
        'hixo-terracotta-lg': '0 16px 48px rgba(226,74,50,0.3)',
      },
      transitionTimingFunction: {
        'hixo-smooth': 'cubic-bezier(0.25, 0.1, 0.25, 1.0)',
        'hixo-bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
};
```

---

## 8. CONCLUSIONES

### 8.1 Resumen de Cambios Prioritarios

| Prioridad | Sección | Cambio | Impacto Esperado |
|-----------|---------|--------|------------------|
| 🔴 Alta | Hero | Simplificar, mejorar headline | +15% engagement |
| 🔴 Alta | CTAs | Aumentar tamaño, agregar urgencia | +20% clicks |
| 🔴 Alta | Formulario | Multi-step con progreso | +25% completions |
| 🟡 Media | Servicios | Jerarquía visual, tabs | +10% comprensión |
| 🟡 Media | Trust Banner | Contadores animados | +15% credibilidad |
| 🟡 Media | Portfolio | Filtros + testimonios | +20% engagement |
| 🟢 Baja | Proceso | Timeline interactivo | Mejor UX |
| 🟢 Baja | FAQ | Búsqueda + votación | Mejor self-service |

### 8.2 Métricas a Monitorear

1. **Conversión Principal**
   - Tasa de envío de formulario
   - Clicks en CTAs principales
   - Tiempo hasta primera interacción

2. **Engagement**
   - Scroll depth
   - Tiempo en página
   - Interacciones con calculadora

3. **Performance**
   - Core Web Vitals (LCP, FID, CLS)
   - Time to Interactive
   - First Contentful Paint

### 8.3 Próximos Pasos Recomendados

1. **Fase 1 (Semana 1-2)**: Implementar cambios en Hero y CTAs
2. **Fase 2 (Semana 3-4)**: Formulario multi-step + animaciones
3. **Fase 3 (Semana 5-6)**: Servicios y Portfolio
4. **Fase 4 (Semana 7-8)**: FAQ, Proceso y refinamientos

### 8.4 A/B Testing Propuesto

| Test | Variante A | Variante B | Métrica |
|------|------------|------------|---------|
| Headline | Actual | "Tu próximo software, sin complicaciones" | CTR |
| CTA Color | Terracotta | Verde | Conversión |
| Form Style | Multi-step | Single page | Completion rate |
| Hero Image | Dashboard | Video | Engagement |

---

**Documento preparado para Hixo Solutions**
**Versión:** 1.0
**Última actualización:** Febrero 2026

---

*Este informe aplica principios de diseño respaldados por investigación en UX, incluyendo las Leyes de Gestalt, Heurísticas de Nielsen, y mejores prácticas de Motion Design para interfaces web modernas.*
