# PROMPT MASTER: REDISEÑO PREMIUM SCAN MEDIC (NEXT.JS + TAILWIND + THREE.JS)

> **Instrucciones de uso:** Copia todo el contenido del recuadro a continuación y pégalo directamente en **Cursor (Composer / Agent Mode)**, **v0.dev**, o **Bolt.new**.

***

```markdown
# ROLE AND OBJECTIVE
You are a Senior Principal UI/UX Designer and Lead Frontend Architect specializing in high-end medical technology websites. Your task is to build a modern, high-converting, and visually stunning landing page for **Scan Medic** (a premier diagnostic and medical imaging center).

---

# DESIGN SYSTEM & BRANDING DIRECTION

### Color Palette (Strict Adherence)
- **Pure Background:** `#FFFFFF` (Clean, sterile white)
- **Soft Canvas / Ice Blue:** `#F8FAFB` (Subtle modern background fill)
- **Electric Cyan / Accent:** `#0284C7` (Primary Accent) / `#38BDF8` (Hover / Glowing effects)
- **Deep Cobalt / Dark Navy:** `#0F172A` (Primary Typography & Dark Contrast elements)
- **Mint Green / Status Success:** `#059669` / `#10B981` (High-trust accents, operational badges)

### Geometric & Border Rules (STRICT CRITICAL REQUIREMENT)
- **NO hyper-rounded borders:** Do NOT use `rounded-3xl`, `rounded-2xl`, or `rounded-full` on cards, containers, buttons, or Bento grid items.
- **Sharp & Minimalist Aesthetics:** Use strictly `rounded-none`, `rounded-sm`, or `rounded-md`.
- **Borders:** Utilize thin, razor-sharp 1px borders (`border border-slate-200` or `border-slate-800/50` in dark contexts).
- **Shadows:** Minimalist, soft, high-precision ambient shadows (`shadow-sm`, `shadow-md` with backdrop blur).

### Assets & Images Handling
- All local static images **MUST** be referenced directly from the public assets folder: `/images/...`
- Example tag syntax: `<img src="/images/hero-scanner.jpg" alt="..." className="..." />`

---

# CORE INTERACTIVE COMPONENT: 3D ANATOMICAL BODY VISOR (THREE.JS / REACT THREE FIBER)

Build a fully interactive, responsive, high-performance 3D Human Body Visor using **Three.js** (or `@react-three/fiber` / `@react-three/drei`).

### Visor Requirements:
1. **Interactive Canvas:** Renders a sleek 3D anatomical silhouette or wireframe mannequin with subtle glowing mesh shaders.
2. **Camera Controls & Focus:** Smooth camera transitions (`orbit controls` / lerp camera panning) that focus automatically on specific body regions when selected from the UI list.
3. **Pulsing Hotspots:** Interactive 3D light nodes on key organs/zones (Head/Brain, Chest/Heart, Spine, Abdomen, Joints).
4. **Layout Context:** Positioned in a high-impact 3-column interactive layout in the landing page (Left: Category Selector, Center: 3D Canvas, Right: Deep-dive Study Details & Booking Trigger).

---

# DETAILED SECTION STRUCTURE & EXACT CONTENT INTEGRATION

### 1. Navigation Bar (Sticky Sharp Glassmorphism)
- **Logo:** Scan Medic (Cobalt text with Electric Cyan scanner dot).
- **Nav Links:** Servicios | Visor 3D | Diagnóstico | Por Qué Elegirnos | Preguntas Frecuentes.
- **CTA Button:** `Reserva tu Cita` (Sharp `rounded-sm`, Cyan gradient hover, high priority).

### 2. Hero Section (Centered with Scanner Beam Animation)
- **Badge:** `Tecnología Médica de Alta Precisión • Resonancia & Tomografía` (Mint green dot badge).
- **Main Heading:** "Diagnósticos Médicos de Alta Fidelidad en Tiempo Record"
- **Subheading:** "Tecnología de escaneo multicorte de última generación con la menor dosis de radiación y entrega de resultados digitales en menos de 24 horas."
- **Visual FX:** Laser beam horizontal / vertical scanline animation gliding over the background canvas.
- **CTA Group:** `Agendar Estudio Ahora` (Primary) & `Explorar Visor Anatómico` (Secondary Outlined).

### 3. Interactive 3D Anatomical Scanner (3-Column Layout)
- **Column 1 (Categories):**
  - Resonancia Magnética (MRI)
  - Tomografía Computarizada (TAC)
  - Ecografía Doppler
  - Rayos X Digitales
  - Densitometría Ósea
- **Column 2 (Center Canvas):** 3D Interactive Canvas with Three.js.
- **Column 3 (Study Details & Instant List):**
  - Displays dynamic info for the selected body region/technique.
  - Complete list of included studies: *Resonancia de Cerebro, Columna Lumbosacra, Articulaciones, Angiotomografía Coronaria, TACC Tórax Alta Resolución, Ecografía Mamaria y Partes Blandas*.
  - Action button: `Solicitar Cotización de Estudio`.

### 4. Why Choose Us? (Sharp Bento Grid Layout)
- Construct a 4-card **Sharp Bento Grid** with `border border-slate-200` and `rounded-md`:
  1. **Card 1 (Large - High Tech):** "Resonadores de Campo Alto 3.0T" - Mínimo ruido, máxima nitidez diagnóstica.
  2. **Card 2:** "Resultados en 24 Horas" - Portal digital para médicos y pacientes con acceso DICOM en línea.
  3. **Card 3:** "Baja Dosis de Radiación" - Protocolos Pediatric & Adult Smart Shield.
  4. **Card 4:** "Atención Preferencial & Cómoda" - Espacios diseñados para pacientes con claustrofobia o ansiedad.

### 5. FAQ Section (Sharp Accordion)
- Accordion component with clean 1px borders and smooth height transition.
- Questions:
  - ¿Cómo debo prepararme para una Resonancia Magnética o Tomografía?
  - ¿En cuánto tiempo entregan los resultados e imágenes?
  - ¿Tienen convenio con aseguradoras médicas?
  - ¿Es necesario contar con una orden médica previa?

### 6. Footer (Minimalist High-Trust Dark Cobalt)
- Dark background `#0F172A`.
- Links, Legal, Sedes, Horarios de Atención, Registro Sanitario, and Emergency Contact Line.

---

# INSTRUCCIONES PASO A PASO PARA EJECUTAR ESTE PROMPT

### Opción A: Ejecución en Cursor IDE (Recomendado)
1. Abre tu proyecto Next.js en **Cursor**.
2. Presiona `Ctrl + I` o `Cmd + I` (o abre la barra de **Composer** en modo *Agent*).
3. Asegúrate de tener instalados paquetes clave o pide a Cursor que los instale:
   `npm install three @react-three/fiber @react-three/drei lucide-react framer-motion tailwindcss`
4. Pega todo el contenido de este prompt en el chat de Cursor y presiona **Enter**.
5. Revisa los componentes generados e verifica que las imágenes estén dentro de la carpeta `/public/images/`.

### Opción B: Ejecución en v0.dev o Bolt.new
1. Ingresa a [v0.dev](https://v0.dev) o [Bolt.new](https://bolt.new).
2. Pega el prompt directamente en el cuadro de entrada principal.
3. Permite que la herramienta genere el árbol de archivos y prueba la interacción del visor 3D directamente en la vista previa del navegador.
```