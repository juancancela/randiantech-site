export interface ServiceItem {
  title: string;
  headline: string;
  description: string;
  takeaway: string;
  art: string;
  curriculum?: { title: string; description: string }[];
}
export interface ServiceSection {
  id: string;
  number: string;
  title: string;
  intro: string;
  description: string;
  interest: string;
  tone: string;
  items: ServiceItem[];
}
export const services: Record<"en" | "es", ServiceSection[]> = {
  en: [
    {
      id: "ai-training",
      number: "01",
      title: "Enterprise AI Training",
      intro: "Make AI a capability your whole company can use.",
      description:
        "Practical programs built around your people, your processes and the work in front of you. Leave with ways of working you can put into practice.",
      interest: "training",
      tone: "yellow",
      items: [
        {
          title: "AI Adoption Acceleration",
          headline: "From individual prompts to connected, capable teams.",
          description:
            "Help people work confidently with today’s agentic tools. Build practical workflows around your own tasks, with reusable expertise, relevant context and clear human oversight.",
          takeaway: "Connected agents · Reusable skills · Governed adoption",
          art: "adoption",
          curriculum: [
            {
              title: "Connected agents & MCP",
              description:
                "Connect approved tools and internal knowledge so research can lead to useful action.",
            },
            {
              title: "Reusable skills & playbooks",
              description:
                "Package instructions, examples and task steps into repeatable team capabilities.",
            },
            {
              title: "Context & agent memory",
              description:
                "Decide what agents should retrieve, remember and forget to keep ongoing work relevant.",
            },
            {
              title: "Computer use & human approvals",
              description:
                "Delegate browser and desktop tasks with clear checkpoints for sensitive actions.",
            },
          ],
        },
        {
          title: "AI Business Acceleration",
          headline: "Redesign the workflow, not just the prompt.",
          description:
            "Bring agentic automation to operations, sales and support. Learn to connect information, delegate multi-step tasks and evaluate whether the new workflow is actually better.",
          takeaway:
            "Agent workflows · Multimodal operations · Measured outcomes",
          art: "business",
          curriculum: [
            {
              title: "Event-driven workflows",
              description:
                "Turn incoming requests and scheduled checks into agent-assisted work with explicit handoffs.",
            },
            {
              title: "Multimodal document operations",
              description:
                "Combine PDFs, images and structured data to extract information and prepare decisions.",
            },
            {
              title: "Outcome evaluation",
              description:
                "Compare cycle time, rework and output quality against a baseline before expanding the pilot.",
            },
          ],
        },
        {
          title: "AI Software Acceleration",
          headline: "Engineer the system around the coding agent.",
          description:
            "Move from autocomplete to agent-assisted delivery. Work on your own repository, connecting context, tools, isolated execution and review into a workflow your team can trust.",
          takeaway: "Agent harnesses · Parallel delivery · Evals & traces",
          art: "software",
          curriculum: [
            {
              title: "Harness & context engineering",
              description:
                "Design tool access, project instructions and context compaction for work that spans sessions.",
            },
            {
              title: "Parallel coding & review agents",
              description:
                "Split bounded tasks into isolated worktrees, then verify changes through tests and human review.",
            },
            {
              title: "Agent evals & observability",
              description:
                "Trace tool calls, reproduce failures and add regression checks before scaling agent usage.",
            },
          ],
        },
        {
          title: "AI Strategy Acceleration",
          headline: "Back the right AI bets with evidence.",
          description:
            "Help leadership separate compelling demos from valuable operating changes. Compare adoption paths, define accountability and choose pilots with an explicit economic case.",
          takeaway: "Portfolio priorities · Agent governance · AI economics",
          art: "strategy",
          curriculum: [
            {
              title: "Agent opportunity portfolios",
              description:
                "Prioritize use cases by business value, available context and the level of autonomy they need.",
            },
            {
              title: "Build, buy & model routing",
              description:
                "Compare managed agents, custom harnesses and model choices across cost, latency and control.",
            },
            {
              title: "Governance & ROI experiments",
              description:
                "Set access boundaries, evaluation criteria and cost-per-outcome metrics before rollout.",
            },
          ],
        },
      ],
    },
    {
      id: "staff-augmentation",
      number: "02",
      title: "Staff Augmentation",
      intro: "The right people. Embedded in your work.",
      description:
        "Bring hands-on AI engineering and technical leadership into your team. Work together in overlapping time zones, with direct communication and shared ownership of delivery.",
      interest: "talent",
      tone: "lavender",
      items: [
        {
          title: "AI FullStack Engineer",
          headline: "From the interface to the agent behind it.",
          description:
            "An engineer who can connect product experience, backend systems and AI capabilities. Build full-stack features, integrate models and retrieval, and take the code through testing, deployment and iteration.",
          takeaway:
            "Full-stack delivery · LLM integration · Production quality",
          art: "fullstack",
        },
        {
          title: "AI Engineering Managers",
          headline: "Technical direction. A team that delivers.",
          description:
            "Engineering leaders who connect AI ambition to a realistic delivery plan. Set technical priorities, guide architecture, coach engineers and establish practices for evaluating quality, managing risk and keeping work moving.",
          takeaway: "Technical leadership · Team coaching · Delivery direction",
          art: "management",
        },
      ],
    },
    {
      id: "ai-development",
      number: "03",
      title: "AI Product Development",
      intro: "Build the AI your business can actually use.",
      description:
        "From integrating a first capability to changing how a process runs, we build around the people using it and the outcomes you need to achieve.",
      interest: "development",
      tone: "peach",
      items: [
        {
          title: "AI Product Integration",
          headline: "Put AI where your users need it.",
          description:
            "Bring useful AI features into your existing product. We connect models, data and tools to the user experience, with attention to context, access permissions, response quality and the realities of production.",
          takeaway: "Product integration · Evaluation · Rollout",
          art: "llm",
        },
        {
          title: "Custom Harnessing Strategies",
          headline: "Give your agents the right working environment.",
          description:
            "A capable model needs more than a prompt. We design the context, tools, memory, permissions and feedback loops around it so agents can carry out useful work with clear boundaries and measurable reliability.",
          takeaway: "Agent harnesses · Tool orchestration · Evaluation loops",
          art: "agents",
        },
        {
          title: "AI Business Transformation",
          headline: "Redesign the work. Then automate it.",
          description:
            "Rethink a business process from end to end. Connect knowledge, systems and people, define the human handoffs, and build a practical pilot before extending the workflow across the organization.",
          takeaway: "Process redesign · Connected workflows · Human oversight",
          art: "rag",
        },
        {
          title: "AI ROI Strategy",
          headline: "Know what makes the investment worthwhile.",
          description:
            "Make the economics visible before you scale. Establish a baseline, model implementation and operating costs, and measure changes in time, quality and business value so the next investment follows evidence.",
          takeaway: "Value baseline · Cost model · Impact measurement",
          art: "roi",
        },
      ],
    },
  ],
  es: [
    {
      id: "ai-training",
      number: "01",
      title: "Enterprise AI Training",
      intro: "Hacé de la IA una capacidad de toda tu empresa.",
      description:
        "Programas prácticos alrededor de tus personas, tus procesos y el trabajo que tienen por delante. Para llevarse formas de trabajar que se puedan aplicar.",
      interest: "training",
      tone: "yellow",
      items: [
        {
          title: "AI Adoption Acceleration",
          headline: "De prompts individuales a equipos conectados.",
          description:
            "Ayudá a las personas a trabajar con herramientas agénticas actuales. Diseñamos flujos sobre tareas propias, con conocimiento reutilizable, contexto relevante y supervisión humana clara.",
          takeaway:
            "Agentes conectados · Skills reutilizables · Adopción con criterio",
          art: "adoption",
          curriculum: [
            {
              title: "Agentes conectados y MCP",
              description:
                "Conectá herramientas autorizadas y conocimiento interno para pasar de investigar a actuar.",
            },
            {
              title: "Skills y playbooks reutilizables",
              description:
                "Convertí instrucciones, ejemplos y pasos de trabajo en capacidades repetibles para el equipo.",
            },
            {
              title: "Contexto y memoria de agentes",
              description:
                "Definí qué recuperar, recordar y olvidar para mantener relevante el trabajo continuo.",
            },
            {
              title: "Computer use y aprobación humana",
              description:
                "Delegá tareas de navegador y escritorio con puntos de revisión para acciones sensibles.",
            },
          ],
        },
        {
          title: "AI Business Acceleration",
          headline: "Rediseñá el flujo, no solamente el prompt.",
          description:
            "Llevá automatización con agentes a operaciones, ventas y soporte. Aprendé a conectar información, delegar tareas de varios pasos y evaluar si el proceso nuevo funciona mejor.",
          takeaway:
            "Flujos agénticos · Operaciones multimodales · Impacto medido",
          art: "business",
          curriculum: [
            {
              title: "Flujos activados por eventos",
              description:
                "Convertí pedidos entrantes y revisiones programadas en trabajo asistido por agentes, con traspasos claros.",
            },
            {
              title: "Operaciones documentales multimodales",
              description:
                "Combiná PDFs, imágenes y datos estructurados para extraer información y preparar decisiones.",
            },
            {
              title: "Evaluación de resultados",
              description:
                "Compará tiempos de ciclo, retrabajo y calidad contra una base antes de ampliar el piloto.",
            },
          ],
        },
        {
          title: "AI Software Acceleration",
          headline: "Diseñá el sistema alrededor del agente.",
          description:
            "Pasá del autocompletado a la entrega asistida por agentes. Trabajamos sobre tu repositorio, conectando contexto, herramientas, ejecución aislada y revisión en un flujo confiable.",
          takeaway:
            "Harnesses de agentes · Entrega en paralelo · Evals y trazas",
          art: "software",
          curriculum: [
            {
              title: "Harness y context engineering",
              description:
                "Diseñá acceso a herramientas, instrucciones de proyecto y compactación de contexto para tareas entre sesiones.",
            },
            {
              title: "Agentes de desarrollo y revisión en paralelo",
              description:
                "Separá tareas acotadas en worktrees aislados y verificá los cambios con tests y revisión humana.",
            },
            {
              title: "Evals y observabilidad de agentes",
              description:
                "Seguí llamadas a herramientas, reproducí fallas y agregá controles de regresión antes de escalar.",
            },
          ],
        },
        {
          title: "AI Strategy Acceleration",
          headline: "Elegí las apuestas en IA con evidencia.",
          description:
            "Ayudamos al liderazgo a distinguir una buena demo de un cambio operativo valioso. Comparamos caminos de adopción, definimos responsables y elegimos pilotos con una base económica clara.",
          takeaway:
            "Prioridades de inversión · Gobierno de agentes · Economía de IA",
          art: "strategy",
          curriculum: [
            {
              title: "Portafolio de oportunidades agénticas",
              description:
                "Priorizá casos por valor de negocio, contexto disponible y nivel de autonomía necesario.",
            },
            {
              title: "Build, buy y selección de modelos",
              description:
                "Compará agentes gestionados, harnesses propios y modelos según costo, latencia y control.",
            },
            {
              title: "Gobernanza y experimentos de ROI",
              description:
                "Definí permisos, criterios de evaluación y costo por resultado antes del despliegue.",
            },
          ],
        },
      ],
    },
    {
      id: "staff-augmentation",
      number: "02",
      title: "Staff Augmentation",
      intro: "Las personas indicadas, dentro de tu equipo.",
      description:
        "Sumá ingeniería de IA y liderazgo técnico que se involucran en tu trabajo. Horarios compatibles, comunicación directa y responsabilidad compartida sobre la entrega.",
      interest: "talent",
      tone: "lavender",
      items: [
        {
          title: "AI FullStack Engineer",
          headline: "De la interfaz al agente que la hace funcionar.",
          description:
            "Un perfil que conecta experiencia de producto, backend y capacidades de IA. Desarrollo full-stack, integración de modelos y recuperación de conocimiento, desde el código hasta las pruebas, el despliegue y la iteración.",
          takeaway:
            "Desarrollo full-stack · Integración de LLMs · Calidad productiva",
          art: "fullstack",
        },
        {
          title: "AI Engineering Managers",
          headline: "Dirección técnica. Un equipo que entrega.",
          description:
            "Líderes que conectan la ambición en IA con un plan de entrega realista. Priorización técnica, arquitectura y acompañamiento de ingenieros, con prácticas para evaluar calidad, gestionar riesgos y sostener el avance.",
          takeaway:
            "Liderazgo técnico · Coaching de equipos · Dirección de entrega",
          art: "management",
        },
      ],
    },
    {
      id: "ai-development",
      number: "03",
      title: "AI Product Development",
      intro: "Construí la IA que tu negocio puede usar.",
      description:
        "Desde integrar una primera capacidad hasta cambiar cómo funciona un proceso, diseñamos alrededor de quienes lo usan y los resultados que necesitás.",
      interest: "development",
      tone: "peach",
      items: [
        {
          title: "AI Product Integration",
          headline: "IA donde tus usuarios la necesitan.",
          description:
            "Sumamos capacidades útiles de IA a tu producto. Conectamos modelos, datos y herramientas con la experiencia del usuario, cuidando el contexto, los permisos, la calidad de las respuestas y la operación en producción.",
          takeaway: "Integración de producto · Evaluación · Puesta en marcha",
          art: "llm",
        },
        {
          title: "Custom Harnessing Strategies",
          headline: "El entorno adecuado para tus agentes.",
          description:
            "Un buen modelo necesita más que un prompt. Diseñamos su contexto, herramientas, memoria, permisos y ciclos de feedback para que los agentes hagan trabajo útil con límites claros y confiabilidad medible.",
          takeaway:
            "Harnesses de agentes · Orquestación · Ciclos de evaluación",
          art: "agents",
        },
        {
          title: "AI Business Transformation",
          headline: "Rediseñá el trabajo. Después, automatizalo.",
          description:
            "Repensamos un proceso de negocio de punta a punta. Conectamos conocimiento, sistemas y personas, definimos dónde interviene el equipo y construimos un piloto antes de extender el flujo a toda la organización.",
          takeaway:
            "Rediseño de procesos · Flujos conectados · Supervisión humana",
          art: "rag",
        },
        {
          title: "AI ROI Strategy",
          headline: "Entendé qué hace que la inversión valga.",
          description:
            "Hacé visibles los números antes de escalar. Definimos una base de comparación, modelamos costos de implementación y operación, y medimos cambios en tiempo, calidad y valor para decidir con evidencia.",
          takeaway:
            "Línea base de valor · Modelo de costos · Medición de impacto",
          art: "roi",
        },
      ],
    },
  ],
};
