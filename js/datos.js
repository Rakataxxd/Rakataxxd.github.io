// Datos del portafolio. Para agregar un proyecto o un integrante basta con
// sumar un objeto aqui: la pagina se arma sola a partir de estas listas.
// Cada texto visible va en { es, en }.

window.ESTUDIO = {
  nombre: "AstralCompany",
  lema: {
    es: "Estudio de software hecho en Guatemala.",
    en: "A software studio from Guatemala."
  },
  intro: {
    es: "Construimos productos completos: plataformas educativas, visión por computadora, juegos 3D, herramientas con IA y hardware. Del prototipo de hackatón al sistema que usa un colegio entero.",
    en: "We build complete products: education platforms, computer vision, 3D games, AI tools and hardware. From the hackathon prototype to the system a whole school runs on."
  },
  sitio: "https://rakataxxd.github.io/"
};

window.INTEGRANTES = [
  {
    id: "ricardo",
    nombre: "Ricardo Javier González Corado",
    corto: "Ricardo González",
    iniciales: "RG",
    rol: {
      es: "Desarrollador full-stack · IA, educación y juegos",
      en: "Full-stack developer · AI, education and games"
    },
    bio: {
      es: "Lleva proyectos de punta a punta: plataformas para colegios, visión por computadora con GPU, motores de juego 3D, juegos en Roblox y hardware con ESP32. La idea: que lo construido se pueda usar el mismo día.",
      en: "Takes projects end to end: school platforms, GPU computer vision, 3D game engines, Roblox games and ESP32 hardware. The goal: things people can use the same day."
    },
    enlaces: [
      { tipo: "github", href: "https://github.com/Rakataxxd", texto: "GitHub" }
    ]
  },
  {
    id: "angel",
    nombre: "Angel Siliezar",
    corto: "Angel Siliezar",
    iniciales: "AS",
    rol: {
      es: "Desarrollador full-stack · backend, visión y producto",
      en: "Full-stack developer · backend, vision and product"
    },
    bio: {
      es: "Formado en Fundación Kinal. Backend en Node.js y .NET, visión por computadora con Python y YOLO, y frontends en React. Scrum Master en proyectos de equipo y habitual de hackatones y buildathons.",
      en: "Trained at Fundación Kinal. Backend in Node.js and .NET, computer vision with Python and YOLO, and React frontends. Scrum Master on team projects and a regular at hackathons and buildathons."
    },
    enlaces: [
      { tipo: "web", href: "https://siliezar.studio", texto: "siliezar.studio" },
      { tipo: "github", href: "https://github.com/xsiliezxr", texto: "GitHub" },
      { tipo: "linkedin", href: "https://www.linkedin.com/in/angel-siliezar-ce/", texto: "LinkedIn" }
    ]
  }
];

window.CATEGORIAS = [
  { id: "ia", es: "IA y visión", en: "AI & vision" },
  { id: "edu", es: "Educación", en: "Education" },
  { id: "juegos", es: "Juegos y 3D", en: "Games & 3D" },
  { id: "hw", es: "Hardware", en: "Hardware" },
  { id: "sistemas", es: "Sistemas y backend", en: "Systems & backend" },
  { id: "hack", es: "Hackatones", en: "Hackathons" }
];

const PRIVADO = { es: "Repositorio privado", en: "Private repository" };

window.PROYECTOS = [
  // ───────────── Destacados ─────────────
  {
    id: "edkid",
    titulo: "EDKID",
    anio: 2026,
    destacado: true,
    img: "edkid",
    autores: ["ricardo"],
    cats: ["edu", "sistemas"],
    estado: { es: "En desarrollo", en: "In development" },
    resumen: {
      es: "Aula digital para colegios, con portal de familias y plataformas hermanas conectadas.",
      en: "A digital classroom for schools, with a family portal and connected sister platforms."
    },
    detalle: {
      es: "Plataforma tipo Moodle hecha a medida para colegios de Guatemala: cursos, tareas, entregas, calificaciones, asistencia, boleta, circulares con acuse y trámites firmados. Los padres ven a sus hijos y su cuenta corriente con pagos y mora. Varios colegios conviven en una sola instalación con cupos y códigos de acceso, y una cuenta creada en EDKID abre sola el acceso a las demás plataformas del ecosistema por SSO. El contenido puede alinearse a las competencias del CNB de Guatemala o quedar en modo general.",
      en: "A Moodle-style platform built for Guatemalan schools: courses, assignments, submissions, grades, attendance, report cards, circulars with read receipts and signed requests. Parents see their children and their account with payments and overdue balances. Many schools share one install with seat limits and access codes, and an account created in EDKID automatically unlocks the other platforms in the ecosystem through SSO. Content can be aligned to Guatemala's national curriculum (CNB) or run in general mode."
    },
    roles: { ricardo: { es: "Arquitectura y desarrollo completo", en: "Architecture and full development" } },
    tags: ["Go", "Gin", "MySQL", "Vue 3", "Vite", "SSO / JWT"],
    enlaces: [],
    nota: PRIVADO
  },
  {
    id: "forja",
    titulo: "FORJA",
    anio: 2026,
    destacado: true,
    img: "forja",
    autores: ["ricardo"],
    cats: ["juegos", "ia", "sistemas"],
    estado: { es: "En desarrollo", en: "In development" },
    resumen: {
      es: "Motor de juegos 3D multijugador donde la IA crea los juegos y se juegan en el navegador.",
      en: "A multiplayer 3D game engine where AI builds the games and people play them in the browser."
    },
    detalle: {
      es: "Núcleo en Rust con física Rapier y scripts en Luau con las convenciones de Roblox, servidor de partidas en Rust, plataforma en Go con SQLite y cliente web con three.js y WebAssembly. Un servidor MCP deja que Claude construya, pruebe y publique juegos completos; los jugadores entran como invitados desde cualquier navegador, también en el celular.",
      en: "A Rust core with Rapier physics and Luau scripting following Roblox conventions, a Rust match server, a Go + SQLite platform and a web client built with three.js and WebAssembly. An MCP server lets Claude build, test and publish complete games; players join as guests from any browser, phones included."
    },
    roles: { ricardo: { es: "Diseño del motor y desarrollo", en: "Engine design and development" } },
    tags: ["Rust", "Luau", "Rapier", "WebAssembly", "three.js", "Go", "MCP"],
    enlaces: [],
    nota: PRIVADO
  },
  {
    id: "seedview",
    titulo: "SeedView · Field Shift",
    anio: 2026,
    destacado: true,
    img: "seedview",
    autores: ["ricardo", "angel"],
    cats: ["hack", "ia", "juegos"],
    estado: { es: "NASA Space Apps 2026", en: "NASA Space Apps 2026" },
    resumen: {
      es: "Planificador de milpa con datos de la NASA, en un diorama 3D de tu propio terreno.",
      en: "A milpa planner powered by NASA data, shown as a 3D diorama of your own plot."
    },
    detalle: {
      es: "Proyecto del equipo para el NASA Space Apps Challenge 2026 (reto Field Shift). El agricultor del Corredor Seco manda la ubicación de su terreno y recibe un calendario de siembra y tres estrategias de rotación comparadas con rangos de riesgo, déficit de agua, rendimiento esperado y tendencia del suelo a cinco años. La app vuela hasta la parcela y la arma en 3D, avisa durante la temporada antes de canículas y lluvias fuertes, y funciona también por WhatsApp. Los extensionistas ven un mapa de riesgo de Guatemala.",
      en: "Our team's entry for the NASA Space Apps Challenge 2026 (Field Shift challenge). A farmer in Guatemala's Dry Corridor sends the location of their plot and gets a planting calendar and three rotation strategies compared by risk, water deficit, expected yield and a five-year soil trend. The app flies to the plot and builds it in 3D, warns during the season before dry spells and heavy rain, and also works over WhatsApp. Extension workers get a risk map of Guatemala."
    },
    roles: {
      ricardo: { es: "Desarrollo de la plataforma (Go y web 3D)", en: "Platform development (Go and 3D web)" },
      angel: { es: "Integrante del equipo", en: "Team member" }
    },
    tags: ["Vue 3", "three.js", "MapLibre", "GSAP", "Go", "NASA POWER"],
    enlaces: [{ tipo: "repo", href: "https://github.com/Astral910/ArasakaT" }]
  },
  {
    id: "steal-a-house",
    titulo: "Steal a House [HORROR]",
    anio: 2026,
    destacado: true,
    img: "steal-a-house",
    autores: ["ricardo"],
    cats: ["juegos"],
    estado: { es: "Juego de Roblox", en: "Roblox game" },
    resumen: {
      es: "Juego de terror para Roblox en cuatro capítulos con estética VHS.",
      en: "A four-chapter horror game for Roblox with a VHS look."
    },
    detalle: {
      es: "Cada capítulo pasa en una época y un lugar distintos, como una casa en la Navidad de 1979, un mercado nocturno de 1975 o un parque de diversiones de 2007, y tiene su propio estilo visual. Los niveles se prototipan primero en el navegador con three.js y luego la geometría se exporta a Roblox con Luau. Tiene sustos, minijuegos, versión en inglés y controles táctiles, y un motor propio de reels verticales con voz y música para promocionarlo.",
      en: "Each chapter happens in a different time and place, such as a house on Christmas 1979, a 1975 night market or a 2007 amusement park, each with its own visual style. Levels are prototyped in the browser with three.js and the geometry is then exported to Roblox with Luau. It has scares, minigames, an English version and touch controls, plus an in-house vertical reels engine with voice and music to promote it."
    },
    roles: { ricardo: { es: "Diseño, programación y arte", en: "Design, programming and art" } },
    tags: ["Roblox", "Luau", "three.js", "Blender", "Lune"],
    enlaces: []
  },
  {
    id: "nexo-ine",
    titulo: "Nexo INE",
    anio: 2026,
    destacado: true,
    img: "nexo-ine",
    autores: ["ricardo", "angel"],
    cats: ["hack", "sistemas"],
    estado: { es: "Datatón INE 2026", en: "INE Datathon 2026" },
    resumen: {
      es: "Plataforma de automatización estadística para el Instituto Nacional de Estadística.",
      en: "A statistics automation platform for Guatemala's National Statistics Institute."
    },
    detalle: {
      es: "Prototipo para el Datatón INE 2026 (categoría tecnológica y ciencia de datos). Reúne en un solo sistema los procesos que presentaron las direcciones del INE: precios de referencia, índices y crítica de precios, hoja de balance de alimentos, territorio y operativos de campo, y validación de bases de datos. Tiene una cara interna con un tablero por rol y otra abierta a la ciudadanía, sin cuenta, que muestra cuánto pagó el Estado por un producto y la ficha de cada municipio.",
      en: "A prototype for the INE Datathon 2026 (technology and data science category). It brings together the processes presented by the institute's departments: reference prices, price indexes and review, the food balance sheet, territory and field operations, and dataset validation. It has an internal side with a dashboard per role and a public side, no account needed, that shows what the government paid for a product and a profile of every municipality."
    },
    roles: {
      ricardo: { es: "Desarrollo full-stack, recolección de precios y app de campo", en: "Full-stack development, price collection and field app" },
      angel: { es: "Integrante del equipo", en: "Team member" }
    },
    tags: ["FastAPI", "SQLite", "Vite", "PWA", "Datos abiertos"],
    enlaces: [{ tipo: "repo", href: "https://github.com/Astral910/nexo-ine" }]
  },
  {
    id: "mathtrix",
    titulo: "Mathtrix",
    anio: 2026,
    destacado: true,
    img: "mathtrix",
    autores: ["ricardo"],
    cats: ["edu", "ia"],
    estado: { es: "Prototipo", en: "Prototype" },
    resumen: {
      es: "Videos de matemática hechos a la medida de cada alumno, generados con IA.",
      en: "Math videos tailored to each student, generated with AI."
    },
    detalle: {
      es: "El profesor arma el curso, sube su material y Mathtrix prepara el contenido de cada clase. Cada alumno genera su propio video: un gancho con sus gustos e ídolos, la explicación paso a paso y un reto final. La IA escribe el guion y dirige el arte en pixel, sympy comprueba la matemática y Remotion reproduce el video en el navegador sin renderizar archivos. La meta es subir el nivel de Guatemala en PISA.",
      en: "The teacher sets up the course, uploads their material and Mathtrix prepares each lesson. Every student generates their own video: a hook built on their interests and idols, a step-by-step explanation and a closing challenge. AI writes the script and directs the pixel art, sympy checks the math and Remotion plays the video in the browser without rendering files. The goal is to raise Guatemala's PISA results."
    },
    roles: { ricardo: { es: "Idea y desarrollo completo", en: "Concept and full development" } },
    tags: ["React", "Vite", "Express", "Remotion", "sympy", "Claude"],
    enlaces: [{ tipo: "repo", href: "https://github.com/Rakataxxd/mathtrix" }]
  },
  {
    id: "aura",
    titulo: "Escáner de Aura",
    tituloEn: "Aura Scanner",
    anio: 2026,
    destacado: true,
    img: "aura",
    autores: ["ricardo"],
    cats: ["ia", "juegos"],
    estado: { es: "En vivo", en: "Live" },
    resumen: {
      es: "Mide tu aura con la cámara y te da un clip listo para postear.",
      en: "Measures your aura with the camera and hands you a clip ready to post."
    },
    detalle: {
      es: "App web para la tendencia del aura farming. Detecta pose y gestos con MediaPipe dentro del navegador, sin subir video a ningún servidor; el HUD se dibuja en canvas para que el clip grabado lo lleve puesto. Tiene ranking diario, salas en vivo para seis personas y torneos para streamers por código, montados sobre Cloudflare Workers, D1, Durable Objects y R2.",
      en: "A web app for the aura-farming trend. It tracks pose and gestures with MediaPipe inside the browser, with no video uploaded anywhere; the HUD is drawn on canvas so the recorded clip carries it. It has a daily leaderboard, live rooms for six people and code-based tournaments for streamers, running on Cloudflare Workers, D1, Durable Objects and R2."
    },
    roles: { ricardo: { es: "Idea, desarrollo y despliegue", en: "Concept, development and deployment" } },
    tags: ["MediaPipe", "Vite", "Canvas", "Cloudflare Workers", "D1", "R2"],
    enlaces: [
      { tipo: "demo", href: "https://auratester.com" },
      { tipo: "repo", href: "https://github.com/Rakataxxd/aura-web" }
    ]
  },
  {
    id: "aisentinel",
    titulo: "AI Sentinel",
    anio: 2026,
    destacado: true,
    img: "aisentinel",
    autores: ["angel"],
    cats: ["ia", "sistemas"],
    estado: { es: "Equipo", en: "Team" },
    resumen: {
      es: "Asistencia y uniforme revisados por cámara, en tiempo real.",
      en: "Attendance and uniforms checked by camera, in real time."
    },
    detalle: {
      es: "Desarrolló casi todo el servicio de visión en Python: FastAPI, reconocimiento facial con ChromaDB y detección de prendas con YOLO. Dockerizó el servicio con soporte para GPU y amplió el backend Node.js con Socket.IO, cámaras, reportes Excel, rate limit y healthcheck. Como Scrum Master, integró entregas entre cuatro repositorios.",
      en: "Built most of the computer vision service in Python: FastAPI, face recognition with ChromaDB and clothing detection with YOLO. Dockerized the service with GPU support and extended the Node.js backend with Socket.IO, cameras, Excel reports, rate limiting and a healthcheck. As Scrum Master, integrated deliveries across four repositories."
    },
    roles: { angel: { es: "Scrum Master y desarrollador principal de visión", en: "Scrum Master and lead computer vision developer" } },
    tags: ["Python", "FastAPI", "YOLO", "ChromaDB", "Node.js", "Socket.IO", "Docker"],
    enlaces: [{ tipo: "org", href: "https://github.com/orgs/Grupo1-AISentinel/repositories" }]
  },
  {
    id: "ecobuild",
    titulo: "EcoBuild",
    anio: 2026,
    destacado: true,
    img: "ecobuild",
    autores: ["angel"],
    cats: ["hack", "sistemas"],
    estado: { es: "3.er lugar · Buildathon 2026", en: "3rd place · Buildathon 2026" },
    resumen: {
      es: "Comparar materiales de construcción sostenibles con datos reales de Guatemala.",
      en: "Compare sustainable construction materials using real Guatemalan data."
    },
    detalle: {
      es: "Construyó la primera versión de la app en React y TypeScript: catálogo, comparador, fichas, login, perfiles, licitaciones, proveedores, inversionistas y un mapa de proveedores cercanos. Recolectó precios y datos de proveedores guatemaltecos con Firecrawl y los convirtió en datos listos para la app con Python. El prototipo obtuvo el tercer lugar en la Buildathon de la Semana de la Construcción 2026.",
      en: "Built the first version of the app in React and TypeScript: catalog, comparison, material pages, login, profiles, bids, suppliers, investors and a nearby-suppliers map. Collected Guatemalan prices and supplier data with Firecrawl and turned them into app-ready data with Python. The prototype placed third at the 2026 Construction Week Buildathon."
    },
    roles: { angel: { es: "Desarrollador full-stack y responsable de datos", en: "Full-stack developer and data lead" } },
    tags: ["React", "TypeScript", "Python", "Firecrawl"],
    enlaces: [{ tipo: "demo", href: "https://ecobuild-gt.vercel.app" }],
    nota: PRIVADO
  },

  // ───────────── Más proyectos ─────────────
  {
    id: "ledkid",
    titulo: "Simulador LEDKID",
    tituloEn: "LEDKID Simulator",
    anio: 2026,
    img: "ledkid",
    autores: ["ricardo"],
    cats: ["edu", "hw", "juegos"],
    estado: { es: "Colaboración", en: "Collaboration" },
    resumen: {
      es: "Simulador de circuitos y robótica en el navegador para clases de colegio.",
      en: "A browser circuit and robotics simulator for school classes."
    },
    detalle: {
      es: "Protoboard, ESP32, pantallas OLED, sensores y actuadores que se arman y se programan en el navegador, con una academia por niveles, exámenes y notas por grupo para el profesor. Aporte: los modelos 3D de los componentes, la landing que abre la caja del kit en 3D al hacer scroll y la conexión de cuentas con EDKID.",
      en: "Breadboard, ESP32, OLED screens, sensors and actuators that students wire and program in the browser, with a level-based academy, exams and per-group grades for teachers. Contribution: the 3D component models, the landing page that opens the kit box in 3D on scroll, and the account bridge with EDKID."
    },
    roles: { ricardo: { es: "Modelos 3D, landing del kit e integración", en: "3D models, kit landing and integration" } },
    tags: ["Vue 3", "Go", "three.js", "ESP32"],
    enlaces: []
  },
  {
    id: "colmena",
    titulo: "Colmena",
    anio: 2026,
    img: "colmena",
    autores: ["ricardo"],
    cats: ["ia", "sistemas"],
    estado: { es: "En uso interno", en: "Used internally" },
    resumen: {
      es: "Centro de trabajo con IA para equipos: bitácora, máquinas y agentes.",
      en: "An AI work hub for teams: activity log, machines and agents."
    },
    detalle: {
      es: "Registra lo que cada persona hace con Claude Code a través de hooks y arma un resumen diario con IA. Conecta las computadoras del equipo para usar su GPU, levantar servidores o correr agentes sin pelear con SSH, y reparte tareas a agentes en un tablero con contratos de traspaso verificados.",
      en: "Logs what each person does with Claude Code through hooks and builds a daily AI summary. Connects the team's computers to borrow their GPU, start servers or run agents without fighting SSH, and hands tasks to agents on a board with verified handoff contracts."
    },
    roles: { ricardo: { es: "Diseño y desarrollo", en: "Design and development" } },
    tags: ["Go", "SQLite", "MCP", "Tailscale", "Claude Code"],
    enlaces: []
  },
  {
    id: "anpr",
    titulo: "Placas y velocidad",
    tituloEn: "Plates & speed",
    anio: 2026,
    img: "anpr",
    autores: ["ricardo"],
    cats: ["ia"],
    estado: { es: "Prototipo", en: "Prototype" },
    resumen: {
      es: "Lectura de placas de Guatemala y detección de exceso de velocidad en video.",
      en: "Guatemalan license plate reading and speeding detection on video."
    },
    detalle: {
      es: "YOLO11 detecta y sigue vehículos con ByteTrack, un segundo modelo encuentra la placa y EasyOCR la lee con un normalizador al formato guatemalteco. La velocidad sale de dos líneas calibradas con distancia real. Todo corre en GPU con CUDA y entrega un video anotado, recortes de placas y un CSV de eventos.",
      en: "YOLO11 detects and tracks vehicles with ByteTrack, a second model finds the plate and EasyOCR reads it with a normalizer for the Guatemalan format. Speed comes from two lines calibrated with real distance. Everything runs on GPU with CUDA and outputs an annotated video, plate crops and an events CSV."
    },
    roles: { ricardo: { es: "Desarrollo completo", en: "Full development" } },
    tags: ["Python", "YOLO11", "ByteTrack", "EasyOCR", "OpenCV", "CUDA"],
    enlaces: []
  },
  {
    id: "beat-academia",
    titulo: "Beat Academia",
    anio: 2026,
    img: "beat-academia",
    autores: ["ricardo"],
    cats: ["edu"],
    estado: { es: "Prototipo", en: "Prototype" },
    resumen: {
      es: "Aprender a producir beats en una réplica de FL Studio que corre en el navegador.",
      en: "Learn beat production in a browser replica of FL Studio."
    },
    detalle: {
      es: "Channel rack, piano roll, playlist y mixer con ventanas flotantes como en FL, sobre un motor de audio propio con efectos y estiramiento de tiempo y tono. Las lecciones revisan solas cada paso que hace el alumno, y hay práctica guiada de reggaetón, breakcore y emo.",
      en: "Channel rack, piano roll, playlist and mixer in floating windows like FL, on a custom audio engine with effects and time and pitch stretching. Lessons check every step the student makes on their own, with guided practice in reggaeton, breakcore and emo."
    },
    roles: { ricardo: { es: "Desarrollo completo", en: "Full development" } },
    tags: ["JavaScript", "Web Audio", "Web Workers", "Playwright"],
    enlaces: []
  },
  {
    id: "color-stack",
    titulo: "Color Stack",
    anio: 2026,
    img: "color-stack",
    autores: ["ricardo"],
    cats: ["juegos"],
    estado: { es: "Juego de Roblox", en: "Roblox game" },
    resumen: {
      es: "Duelo 1 contra 1 en Roblox: ordena los bloques por color antes que tu rival.",
      en: "A 1v1 Roblox duel: sort the blocks by color before your opponent."
    },
    detalle: {
      es: "Mesas por dificultad con apuesta, ELO, equipos, mascotas, tienda y pase de temporada. El lugar se genera por código con Lune y se prueba sin abrir Roblox Studio.",
      en: "Tables by difficulty with stakes, ELO, teams, pets, a shop and a season pass. The place is generated from code with Lune and tested without opening Roblox Studio."
    },
    roles: { ricardo: { es: "Desarrollo completo", en: "Full development" } },
    tags: ["Roblox", "Luau", "Lune"],
    enlaces: []
  },
  {
    id: "fabric-lab",
    titulo: "Fabric Lab",
    anio: 2026,
    img: "fabric-lab",
    autores: ["ricardo"],
    cats: ["juegos"],
    estado: { es: "Experimento", en: "Experiment" },
    resumen: {
      es: "Simulación de tela que se puede rasgar sobre modelos 3D de cuerpo completo.",
      en: "Tearable cloth simulation over full-body 3D models."
    },
    detalle: {
      es: "Prendas generadas desde los huesos del modelo y colisión genérica: la malla se voxeliza en un campo de distancia, así funciona igual con un maniquí, un avatar o un modelo VRM de anime. Fricción posicional y desgarro al jalar. Todo en un solo archivo HTML.",
      en: "Garments generated from the model's bones and generic collision: the mesh is voxelized into a distance field, so it works the same on a mannequin, an avatar or an anime VRM model. Positional friction and tearing when pulled. All in a single HTML file."
    },
    roles: { ricardo: { es: "Desarrollo completo", en: "Full development" } },
    tags: ["three.js", "three-vrm", "Física", "SDF"],
    enlaces: []
  },
  {
    id: "bache-gt",
    titulo: "Bache GT",
    anio: 2026,
    img: null,
    autores: ["ricardo"],
    cats: ["ia"],
    estado: { es: "Prototipo", en: "Prototype" },
    resumen: {
      es: "Detecta baches con la cámara del celular y los ubica en un mapa 3D.",
      en: "Detects potholes with a phone camera and places them on a 3D map."
    },
    detalle: {
      es: "PWA que corre el modelo de detección dentro del navegador con ONNX Runtime, estima el tamaño real del bache por homografía con el plano del suelo y lo marca en un mapa 3D con relieve. Diseñada sin llaves de API: MapLibre, OpenFreeMap y teselas de terreno abiertas.",
      en: "A PWA that runs the detection model in the browser with ONNX Runtime, estimates the pothole's real size through a ground-plane homography and pins it on a 3D terrain map. Built with no API keys: MapLibre, OpenFreeMap and open terrain tiles."
    },
    roles: { ricardo: { es: "Desarrollo completo", en: "Full development" } },
    tags: ["Vite", "ONNX Runtime Web", "MapLibre", "PWA"],
    enlaces: []
  },
  {
    id: "orador",
    titulo: "Orador",
    tituloEn: "Orador (public speaking)",
    anio: 2026,
    img: null,
    autores: ["ricardo"],
    cats: ["edu", "ia"],
    estado: { es: "Prototipo", en: "Prototype" },
    resumen: {
      es: "Entrenador para hablar en público con cámara y un público que reacciona.",
      en: "A public speaking coach with a camera and an audience that reacts."
    },
    detalle: {
      es: "Nueve modos de práctica, de improvisación a teleprompter que sigue tu voz. Mide palabras por minuto, muletillas, tono, pausas y postura con Web Speech, Web Audio y MediaPipe. Los «ehhh» se detectan por el sonido, porque el reconocimiento de voz los borra de la transcripción.",
      en: "Nine practice modes, from improv to a teleprompter that follows your voice. It measures words per minute, filler words, pitch, pauses and posture with Web Speech, Web Audio and MediaPipe. Hesitations like \"uhhh\" are detected from the sound itself, because speech recognition strips them from the transcript."
    },
    roles: { ricardo: { es: "Desarrollo completo", en: "Full development" } },
    tags: ["Web Speech", "Web Audio", "MediaPipe"],
    enlaces: []
  },
  {
    id: "led-counter",
    titulo: "Contador de LEDs",
    tituloEn: "LED counter",
    anio: 2026,
    img: null,
    autores: ["ricardo"],
    cats: ["hw", "ia"],
    estado: { es: "Funcionando", en: "Working" },
    resumen: {
      es: "Una ESP32-CAM que cuenta LEDs por color y manda el reporte por correo, sin computadora.",
      en: "An ESP32-CAM that counts LEDs by color and emails the report, no computer needed."
    },
    detalle: {
      es: "La placa sirve la app web, el video en vivo y el envío de correo por sí sola; se abre desde el celular en la misma red. La versión anterior contaba con OpenCV en la PC. Incluye el diagnóstico de un problema de alimentación que hundía el WiFi a 0,3 cuadros por segundo.",
      en: "The board serves the web app, the live stream and the email by itself; you open it from a phone on the same network. The earlier version counted with OpenCV on a PC. Includes tracking down a power issue that dragged WiFi down to 0.3 frames per second."
    },
    roles: { ricardo: { es: "Firmware y app", en: "Firmware and app" } },
    tags: ["ESP32-CAM", "C++", "OpenCV"],
    enlaces: []
  },
  {
    id: "robotica-gt",
    titulo: "Robótica GT",
    anio: 2026,
    img: null,
    autores: ["ricardo"],
    cats: ["edu", "hw"],
    estado: { es: "Código abierto", en: "Open source" },
    resumen: {
      es: "Editor de bloques para programar el ESP32, en escritorio.",
      en: "A block editor for programming the ESP32, on desktop."
    },
    detalle: {
      es: "App de escritorio con Electron, React y Google Blockly: el alumno arma el programa con bloques, se traduce a código de Arduino y se compila y sube a la placa por USB con arduino-cli, que el propio instalador descarga.",
      en: "A desktop app built with Electron, React and Google Blockly: students build the program with blocks, it is translated to Arduino code, then compiled and flashed over USB with arduino-cli, which the setup script downloads on its own."
    },
    roles: { ricardo: { es: "Desarrollo completo", en: "Full development" } },
    tags: ["Electron", "React", "Blockly", "arduino-cli", "ESP32"],
    enlaces: [{ tipo: "repo", href: "https://github.com/Rakataxxd/robotica-gt" }]
  },
  {
    id: "cotiradar",
    titulo: "CotiRadar",
    anio: 2025,
    img: "cotiradar",
    autores: ["ricardo", "angel"],
    cats: ["hack", "ia"],
    estado: { es: "Hack@LATAM 2025", en: "Hack@LATAM 2025" },
    resumen: {
      es: "Detectar sobreprecios en compras públicas de Latinoamérica.",
      en: "Detect overpricing in Latin American public procurement."
    },
    detalle: {
      es: "Compara cotizaciones con más de 15 mil contratos públicos de cinco países y usa IA y datos abiertos para mostrar posibles sobreprecios de forma clara para el ciudadano, con una red de contratos que deja ver relaciones entre empresas y entidades.",
      en: "Compares quotes against more than 15,000 public contracts from five countries and uses AI and open data to show possible overpricing clearly to citizens, with a contract network that reveals links between companies and agencies."
    },
    roles: {
      ricardo: { es: "Integrante del equipo", en: "Team member" },
      angel: { es: "Frontend de la landing", en: "Landing frontend" }
    },
    tags: ["Next.js", "FastAPI", "Supabase"],
    enlaces: [
      { tipo: "demo", href: "https://web-seven-zeta-97.vercel.app" },
      { tipo: "repo", href: "https://github.com/Rakataxxd/latam-corruption-radar" }
    ]
  },
  {
    id: "devprep-gt",
    titulo: "DevPrep GT",
    anio: 2025,
    img: null,
    autores: ["ricardo"],
    cats: ["hack", "edu", "ia"],
    estado: { es: "Hackathon Cursor GT 2025", en: "Cursor GT Hackathon 2025" },
    resumen: {
      es: "Preparación para entrevistas técnicas pensada para developers junior en Guatemala.",
      en: "Technical interview prep built for junior developers in Guatemala."
    },
    detalle: {
      es: "Subes tu CV y recibes una guía hecha para tu perfil: pitch, stack, proyectos y salario en quetzales. Practicas con un entrevistador de IA y entrenas al estilo Duolingo con vidas, estrellas y XP en seis áreas técnicas.",
      en: "Upload your CV and get a guide built for your profile: pitch, stack, projects and salary in quetzales. Practice with an AI interviewer and train Duolingo-style with lives, stars and XP across six technical areas."
    },
    roles: { ricardo: { es: "Desarrollo", en: "Development" } },
    tags: ["JavaScript", "Groq", "IA"],
    enlaces: [{ tipo: "repo", href: "https://github.com/Rakataxxd/devprep-gt" }]
  },
  {"id": "restaurantes", "titulo": "Gestión de Restaurantes", "img": "restaurantes", "autores": ["angel"], "cats": ["sistemas"], "estado": {"es": "Equipo", "en": "Team"}, "resumen": {"es": "Pedidos, reservas y administración de restaurantes en un solo sistema.", "en": "Orders, reservations, and restaurant operations in one system."}, "detalle": {"es": "Construyó el servicio de autenticación en C# .NET 8 por capas, con PostgreSQL, roles y JWT compartidos. También desarrolló buena parte de la API Node.js con MongoDB para platillos, eventos, empleados, promociones, comentarios y avisos por correo; además de la app de clientes y el login del panel administrativo. Documentó los endpoints para facilitar la integración del equipo.", "en": "Built the layered authentication service in C# .NET 8 with PostgreSQL, roles, and shared JWTs. Also developed much of the Node.js and MongoDB API for dishes, events, employees, promotions, comments, and email notices, plus the client app and admin-panel login. Documented the endpoints to make team integration easier."}, "roles": {"angel": {"es": "Desarrollador backend y frontend", "en": "Backend and frontend developer"}}, "tags": ["C#", ".NET 8", "PostgreSQL", "JWT", "Node.js", "Express", "MongoDB", "React"], "enlaces": [{"tipo": "demo", "href": "https://clientusergestionrestaurantes.web.app"}, {"tipo": "org", "href": "https://github.com/orgs/Grupo-1-Gestion-de-Restaurantes/repositories"}, {"tipo": "demo", "href": "https://client-gestionderestaurantes.web.app", "texto": {"es": "Demo panel admin", "en": "Admin panel demo"}}, {"tipo": "repo", "href": "https://github.com/Grupo-1-Gestion-de-Restaurantes/GestionDeRestaurantes", "texto": {"es": "API de dominio", "en": "Domain API"}}]},
  {"id": "qtalk", "titulo": "Q-Talk", "img": null, "autores": ["angel"], "cats": ["hack", "ia", "edu"], "estado": {"es": "Hackatón", "en": "Hackathon"}, "resumen": {"es": "Practicar inglés hablando por voz con un tutor de IA.", "en": "Practice English through voice conversations with an AI tutor."}, "detalle": {"es": "Diseñó y construyó el frontend en React para la landing, el test de nivel, los cursos, el perfil y los reportes de llamada. Integró Gemini Live mediante WebSocket, incluyendo captura y reproducción de audio en el navegador y el estado de la conversación.", "en": "Designed and built the React frontend for the landing page, placement test, courses, profile, and call reports. Integrated Gemini Live through WebSocket, including browser audio capture and playback and conversation state management."}, "roles": {"angel": {"es": "UI/UX, frontend e integración de voz", "en": "UI/UX, frontend, and voice integration"}}, "tags": ["React", "Vite", "Tailwind", "Zustand", "Three.js", "WebSocket", "Gemini Live", "Supabase"], "enlaces": [{"tipo": "demo", "href": "https://hackaton-hacktech.vercel.app"}, {"tipo": "repo", "href": "https://github.com/Narizaico-code/hackaton-hacktech"}]},
  {"id": "shootai", "titulo": "Shoot AI", "img": null, "autores": ["angel"], "cats": ["hack", "ia"], "estado": {"es": "Buildathon", "en": "Buildathon"}, "resumen": {"es": "De un brief de moda a outfits reales listos para una sesión.", "en": "Turn a fashion brief into real outfits ready for a photo shoot."}, "detalle": {"es": "Construyó el backend en Express con Supabase para empresas, clientes, proyectos y catálogo de prendas. Implementó la extracción de requisitos con un LLM, análisis de imágenes con OpenAI y emparejamiento por paleta de color. También integró Firecrawl, Cloudinary, lectura de PDF, proxy, CORS y despliegue.", "en": "Built the Express and Supabase backend for companies, clients, projects, and a clothing catalog. Implemented requirement extraction with an LLM, image analysis with OpenAI, and color-palette matching. Also integrated Firecrawl, Cloudinary, PDF reading, proxying, CORS, and deployment."}, "roles": {"angel": {"es": "Backend y despliegue", "en": "Backend and deployment"}}, "tags": ["Node.js", "Express", "Supabase", "OpenAI", "Firecrawl", "Cloudinary", "React", "Netlify"], "enlaces": [{"tipo": "demo", "href": "https://shoot-ai.netlify.app"}, {"tipo": "repo", "href": "https://github.com/xsiliezxr/server-shootai", "texto": {"es": "Backend", "en": "Backend"}}, {"tipo": "repo", "href": "https://github.com/Bargueta-2024358/front-shootAI-provisional", "texto": {"es": "Frontend del equipo", "en": "Team frontend"}}]},
  {"id": "bancario", "titulo": "Sistema Bancario", "img": "bancario", "autores": ["angel"], "cats": ["sistemas"], "estado": {"es": "Equipo", "en": "Team"}, "resumen": {"es": "Cuentas, transacciones y pagos en web y móvil.", "en": "Accounts, transactions, and payments on web and mobile."}, "detalle": {"es": "Armó la base del servicio de autenticación en C# .NET 8 por capas y con Docker. Desarrolló el CRUD de transacciones, sus validaciones y la cuenta inicial del banco; también implementó el login y la verificación de correo en web y el flujo de pagos en React Native con Expo.", "en": "Built the foundation of the layered C# .NET 8 authentication service with Docker. Developed the transaction CRUD, its validations, and the bank opening account; I also implemented web login and email verification and the payment flow in React Native with Expo."}, "roles": {"angel": {"es": "Desarrollador backend y frontend", "en": "Backend and frontend developer"}}, "tags": ["C#", ".NET 8", "PostgreSQL", "Node.js", "Express", "MongoDB", "React", "React Native"], "enlaces": [{"tipo": "org", "href": "https://github.com/Grupo-1-Sistema-Bancario"}]},
  {"id": "inven-tech", "titulo": "InvenTech", "img": null, "autores": ["angel"], "cats": ["sistemas"], "estado": {"es": "Prueba técnica", "en": "Technical assessment"}, "resumen": {"es": "Inventario, alertas de stock y reportes exportables.", "en": "Inventory, stock alerts, and exportable reports."}, "detalle": {"es": "Diseñó las pantallas de autenticación y dashboard en React. Implementó la exportación de reportes a PDF y Excel, la edición del perfil e integración de entregas mediante pull requests y documentación.", "en": "Designed the authentication and dashboard screens in React. Implemented PDF and Excel report exports, profile editing, sprint integration through pull requests, and project documentation."}, "roles": {"angel": {"es": "Frontend e integración", "en": "Frontend and integration"}}, "tags": ["React", "Node.js", "Express", "PostgreSQL", "MongoDB", "JWT"], "enlaces": [{"tipo": "repo", "href": "https://github.com/ProgrammerSosa/Prueba-Tecnica-Grupo1"}]},
  {"id": "your-voice", "titulo": "Your Voice", "img": null, "autores": ["angel"], "cats": ["sistemas"], "estado": {"es": "Proyecto propio", "en": "Personal project"}, "resumen": {"es": "Backend seguro para una red de opiniones.", "en": "Secure backend for an opinion platform."}, "detalle": {"es": "Construyó el servicio de autenticación en C# .NET 8 con verificación en dos pasos, autorización por token y cambio de contraseña. También desarrolló el servicio de publicaciones en Node.js con categorías, publicaciones y comentarios validados.", "en": "Built the C# .NET 8 authentication service with two-step verification, token authorization, and password changes. Also developed the Node.js publishing service with validated categories, posts, and comments."}, "roles": {"angel": {"es": "Autor único", "en": "Sole developer"}}, "tags": ["C#", ".NET 8", "PostgreSQL", "JWT", "Node.js", "Express", "MongoDB"], "enlaces": [{"tipo": "repo", "href": "https://github.com/xsiliezxr/server-auth-yourvoice", "texto": {"es": "Servicio de autenticación", "en": "Authentication service"}}, {"tipo": "repo", "href": "https://github.com/xsiliezxr/server-user-yourvoice", "texto": {"es": "Servicio de publicaciones", "en": "Publishing service"}}]},
  {"id": "rastro", "titulo": "RASTRO", "img": null, "autores": ["angel"], "cats": ["hack", "juegos"], "estado": {"es": "Hackatón", "en": "Hackathon"}, "resumen": {"es": "Retos de fotografía en el mapa para explorar la ciudad.", "en": "Map-based photo challenges for exploring the city."}, "detalle": {"es": "Armó la estructura inicial del frontend y diseñó la landing con una escena de ciudad en 3D y animaciones al hacer scroll. El proyecto propone validar fotos con IA y competir en un ranking en tiempo real.", "en": "Built the initial frontend structure and designed the landing page with a 3D city scene and scroll animations. The project proposes AI-validated photos and a real-time ranking."}, "roles": {"angel": {"es": "Frontend de la landing", "en": "Landing frontend"}}, "tags": ["React", "Vite", "Three.js", "Convex", "Firebase"], "enlaces": [{"tipo": "demo", "href": "https://hakaton-cf0f7.web.app"}], "nota": {"es": "Repositorio no publicado", "en": "Repository not published"}},
  {"id": "veka", "titulo": "Veka", "img": null, "autores": ["angel"], "cats": ["edu", "sistemas"], "estado": {"es": "Prototipo", "en": "Prototype"}, "resumen": {"es": "Todas las becas para guatemaltecos en un solo lugar.", "en": "Scholarships for Guatemalans in one place."}, "detalle": {"es": "Construyó el prototipo completo como monorepo con API, web y base de datos. Implementó el buscador, las fichas de becas, el seguimiento con checklist y el calendario para organizar fechas importantes.", "en": "Built the complete prototype as a monorepo with an API, web app, and database. Implemented search, scholarship pages, checklist tracking, and a calendar for important dates."}, "roles": {"angel": {"es": "Autor", "en": "Sole developer"}}, "tags": ["Node.js", "Prisma", "PostgreSQL", "Docker", "Gemini"], "enlaces": [{"tipo": "demo", "href": "https://vekaprototipe.vercel.app"}], "nota": {"es": "Repositorio privado", "en": "Private repository"}},
  {"id": "siliezar-studio", "titulo": "siliezar.studio", "img": null, "autores": ["angel"], "cats": ["ia", "juegos"], "estado": {"es": "Proyecto propio", "en": "Personal project"}, "resumen": {"es": "Portafolio personal con escena 3D y un asistente que responde sobre su trabajo.", "en": "Personal portfolio with a 3D scene and an assistant that answers questions about the work."}, "detalle": {"es": "Diseñó y construyó su portafolio personal en React con una escena 3D, animaciones y navegación por recorrido. Implementó Sili, un chat que responde con la información publicada del portafolio, además del despliegue y medidas de seguridad.", "en": "Designed and built a personal portfolio in React with a 3D scene, animations, and journey-based navigation. Implemented Sili, a chat assistant that answers from the portfolio content, along with deployment and security measures."}, "roles": {"angel": {"es": "Autor", "en": "Sole developer"}}, "tags": ["React", "Vite", "Three.js", "GSAP", "Node.js", "Vercel"], "enlaces": [{"tipo": "demo", "href": "https://siliezar.studio"}, {"tipo": "repo", "href": "https://github.com/xsiliezxr/xsiliezxr_portfolio"}]},
  {"id": "coperex", "titulo": "Coperex Interfer", "img": null, "autores": ["angel"], "cats": ["sistemas"], "estado": {"es": "Proyecto propio", "en": "Personal project"}, "resumen": {"es": "Backend para gestionar empresas y reportes de una feria.", "en": "Backend for managing companies and fair reports."}, "detalle": {"es": "Implementó el login, el módulo de empresas y los reportes. Organizó el proyecto como monorepo con pnpm workspaces y documentó la instalación y la estructura del sistema.", "en": "Implemented login, the companies module, and reports. Organized the project as a monorepo with pnpm workspaces and documented installation and system structure."}, "roles": {"angel": {"es": "Autor único", "en": "Sole developer"}}, "tags": ["Node.js", "Express", "PostgreSQL", "MongoDB", "Docker", "pnpm"], "enlaces": [{"tipo": "repo", "href": "https://github.com/xsiliezxr/coperex-interfer"}]},
  {"id": "ar-java", "titulo": "AR Java", "img": null, "autores": ["angel"], "cats": ["ia", "juegos"], "estado": {"es": "Proyecto propio", "en": "Personal project"}, "resumen": {"es": "Realidad aumentada de escritorio con marcadores ArUco.", "en": "Desktop augmented reality with ArUco markers."}, "detalle": {"es": "Implementó la calibración de cámara con un tablero de ajedrez y la guardó en JSON. Diseñó un servicio de cámara con procesos intercambiables y manejo seguro de hilos en JavaFX, y convirtió los datos detectados en modelos 3D visibles en pantalla.", "en": "Implemented camera calibration with a chessboard and stored it in JSON. Designed a camera service with interchangeable processes and safe JavaFX thread handling, then converted detected data into visible 3D models."}, "roles": {"angel": {"es": "Autor único", "en": "Sole developer"}}, "tags": ["Java", "JavaFX", "OpenCV", "ArUco", "jMonkeyEngine"], "enlaces": [{"tipo": "repo", "href": "https://github.com/xsiliezxr/AR_Java"}]},
  {"id": "takito", "titulo": "TaKito", "img": null, "autores": ["angel"], "cats": ["sistemas"], "estado": {"es": "Académico", "en": "Academic"}, "resumen": {"es": "Web de restaurante desarrollada con SCRUM por un equipo de más de 10 personas.", "en": "Restaurant website developed with SCRUM by a team of more than 10 people."}, "detalle": {"es": "Integró las ramas de diez compañeros y resolvió conflictos de fusión. Desarrolló la vista principal, las transiciones entre vistas y el CRUD de reseñas, además del script de base de datos.", "en": "Integrated branches from ten teammates and resolved merge conflicts. Developed the main view, transitions between views, and the review CRUD, along with the database script."}, "roles": {"angel": {"es": "Integrador y desarrollador", "en": "Repository integrator and developer"}}, "tags": ["Java", "JSP", "MySQL", "SCRUM"], "enlaces": [{"tipo": "repo", "href": "https://github.com/asiliezar-2024342/TaKito"}]},
  {"id": "jarvisforge", "titulo": "JARVIS", "img": null, "autores": ["angel"], "cats": ["ia", "sistemas"], "estado": {"es": "Proyecto propio", "en": "Personal project"}, "resumen": {"es": "Asistente personal conectado a WhatsApp.", "en": "Personal assistant connected to WhatsApp."}, "detalle": {"es": "Armó la arquitectura en contenedores con Docker, seguridad y DNS. Integró WhatsApp mediante Evolution API y las primeras llamadas a Google, y documentó la arquitectura y el avance en una bitácora técnica.", "en": "Built the container architecture with Docker, security, and DNS. Integrated WhatsApp through Evolution API and the first Google API calls, then documented the architecture and progress in a technical log."}, "roles": {"angel": {"es": "Autor", "en": "Sole developer"}}, "tags": ["Python", "Docker", "Evolution API", "WhatsApp"], "enlaces": [{"tipo": "repo", "href": "https://github.com/xsiliezxr/JarvisForge"}]},
  {"id": "bio-links", "titulo": "Bio Links", "img": null, "autores": ["angel"], "cats": ["sistemas"], "estado": {"es": "Proyecto propio", "en": "Personal project"}, "resumen": {"es": "Página de enlaces personalizable y lista para desplegar.", "en": "A customizable link page ready to deploy."}, "detalle": {"es": "Construyó una base modular que se configura mediante variables de entorno. Implementó el diseño responsive y enlaces que pueden abrir la aplicación nativa en el celular.", "en": "Built a modular base configured through environment variables. Implemented responsive design and links that can open native mobile applications."}, "roles": {"angel": {"es": "Autor único", "en": "Sole developer"}}, "tags": ["React", "Vite", "Tailwind", "GSAP"], "enlaces": [{"tipo": "repo", "href": "https://github.com/xsiliezxr/bio-links"}]}
];
