/**
 * Datos institucionales, académicos y de vida estudiantil del CETPRO "San José Obrero".
 * Basado en el Plan Anual de Trabajo (PAT) oficial de la institución.
 * Puedes editar fácilmente las especialidades, preguntas frecuentes o actividades aquí.
 */

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Misión y Visión', href: '#mision-vision' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Actividades', href: '#actividades' },
  { label: 'Contáctanos', href: '#contacto' },
];

export const STATS_DATA = [
  {
    id: 'trayectoria',
    prefix: '+',
    value: 36,
    suffix: ' años',
    label: 'De trayectoria educativa',
    detail: 'Creado por R.D.R. Nº 0679-1989 y convertido a CETPRO por R.D.R. Nº 7809-2014',
    icon: 'Award',
  },
  {
    id: 'estudiantes',
    prefix: '',
    value: 165,
    suffix: '+',
    label: 'Estudiantes activos',
    detail: 'Jóvenes y adultos desarrollando competencias técnicas en Ica',
    icon: 'Users',
  },
  {
    id: 'docentes',
    prefix: '',
    value: 5,
    suffix: '',
    label: 'Docentes especializados',
    detail: 'En constante capacitación pedagógica, tecnológica y pasantías regionales',
    icon: 'GraduationCap',
  },
  {
    id: 'practico',
    prefix: '',
    value: 100,
    suffix: '%',
    label: 'Enfoque práctico y emprendedor',
    detail: 'Aulas-taller y experiencias formativas en situaciones reales de trabajo',
    icon: 'Wrench',
  },
];

export const MISSION_VISION = {
  mission:
    'Somos una institución educativa de formación técnica e inclusiva que atiende a jóvenes y adultos, con un servicio de calidad, bajo un enfoque por competencias emprendedoras para su inserción en el mercado laboral, capaz de preservar las condiciones ambientales sostenibles y contribuir al desarrollo local, regional y nacional.',
  vision:
    'Al 2027 ser una institución de excelencia educativa líderes en la región basada en valores, formando estudiantes competentes, emprendedores que prevén riesgos y se inserten al sector productivo bajo un enfoque ambiental.',
};

export const VALUES_DATA = [
  {
    id: 'responsabilidad',
    title: 'Responsabilidad',
    description:
      'Actitud positiva y comprometida, asumiendo el cumplimiento de nuestras funciones y proyectos formativos con dedicación y excelencia.',
    icon: 'CheckCircle2',
    accent: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'empatia',
    title: 'Empatía',
    description:
      'Comprendemos la realidad y el sentir de cada integrante, promoviendo un trato humano, cálido y solidario dentro y fuera de nuestra comunidad.',
    icon: 'HeartHandshake',
    accent: 'from-amber-500 to-orange-600',
  },
  {
    id: 'respeto',
    title: 'Respeto',
    description:
      'Aceptamos y valoramos la diversidad, dignidad y cualidades de nuestros semejantes con ética, convivencia saludable y pleno respeto.',
    icon: 'ShieldCheck',
    accent: 'from-sky-600 to-blue-800',
  },
  {
    id: 'perseverancia',
    title: 'Perseverancia',
    description:
      'Fomentamos la constancia, disciplina y superación continua para culminar con éxito las metas académicas y emprendimientos trazados.',
    icon: 'TrendingUp',
    accent: 'from-indigo-600 to-blue-900',
  },
  {
    id: 'solidaridad',
    title: 'Solidaridad',
    description:
      'Impulsamos la unión, el compañerismo, las campañas de proyección social y el trabajo en equipo sin distinción alguna.',
    icon: 'Sparkles',
    accent: 'from-amber-600 to-yellow-600',
  },
];

/**
 * Especialidades / Programas de Estudio (editables).
 * Cada especialidad indica duración modular, horas referenciales, módulos y certificación MINEDU.
 */
export const SPECIALTIES_DATA = [
  {
    id: 'estetica-personal',
    title: 'Estética Personal y Peluquería',
    category: 'Servicios Personales',
    duration: '2 Módulos Formativos (Anual / Semestral)',
    hours: '512 h por módulo',
    certification: 'Certificación Modular Oficial a nombre del MINEDU',
    image: '/images/esp-estetica.jpg',
    icon: 'Scissors',
    badge: 'Alta demanda laboral',
    description:
      'Domina técnicas modernas de corte de cabello, colorimetría, peinados, barbería, tratamiento capilar y gestión de tu propio salón o spa.',
    modules: [
      'Corte de cabello, barbería y estilismo',
      'Colorimetría, ondulaciones y tratamientos capilares',
    ],
  },
  {
    id: 'confeccion-textil',
    title: 'Confección Textil e Industria del Vestido',
    category: 'Textil y Confección',
    duration: '2 Módulos Formativos (Anual / Semestral)',
    hours: '512 h por módulo',
    certification: 'Certificación Modular Oficial a nombre del MINEDU',
    image:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80',
    icon: 'Shirt',
    badge: 'Emprendimiento productivo',
    description:
      'Aprende patronaje industrial, manejo de máquinas rectas y remalladoras, confección de prendas deportivas, casuales y acabados de exportación.',
    modules: [
      'Trazado de patrones y operatividad de máquinas',
      'Confección de prendas de vestir y control de calidad',
    ],
  },
  {
    id: 'computacion-informatica',
    title: 'Computación e Informática Aplicada',
    category: 'Tecnologías Digitales',
    duration: '2 Módulos Formativos (Anual / Semestral)',
    hours: '512 h por módulo',
    certification: 'Certificación Modular Oficial a nombre del MINEDU',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
    icon: 'Monitor',
    badge: 'Competencias digitales',
    description:
      'Desarrolla habilidades en ofimática empresarial, diseño gráfico publicitario, herramientas digitales para negocios y soporte informático básico.',
    modules: [
      'Ofimática profesional y gestión de datos digitales',
      'Diseño gráfico digital y herramientas para negocios',
    ],
  },
  {
    id: 'gastronomia-pasteleria',
    title: 'Hostelería, Panadería y Pastelería',
    category: 'Gastronomía y Alimentación',
    duration: '2 Módulos Formativos (Anual / Semestral)',
    hours: '512 h por módulo',
    certification: 'Certificación Modular Oficial a nombre del MINEDU',
    image:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
    icon: 'ChefHat',
    badge: 'Rápida inserción',
    description:
      'Fórmate en elaboración de productos de panificación, pastelería fina, repostería comercial, cocina regional y buenas prácticas de manipulación.',
    modules: [
      'Panadería comercial, masas y pastelería regional',
      'Repostería fina, decoración y costos gastronómicos',
    ],
  },
  {
    id: 'manualidades-artesanias',
    title: 'Manualidades y Proyectos Productivos',
    category: 'Arte y Producción',
    duration: '2 Módulos Formativos (Semestral)',
    hours: '512 h por módulo',
    certification: 'Certificación Modular Oficial a nombre del MINEDU',
    image:
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80',
    icon: 'Palette',
    badge: 'Creatividad y negocio',
    description:
      'Crea artículos decorativos, textiles utilitarios, cotillón para eventos y líneas de regalos personalizados orientados a ferias y ventas directas.',
    modules: [
      'Diseño de artículos decorativos y utilitarios',
      'Acabados creativos, empaque y comercialización',
    ],
  },
  {
    id: 'gestion-emprendedora',
    title: 'Gestión de Pequeños Negocios y Ventas',
    category: 'Administración y Comercio',
    duration: 'Módulos Formativos Semestrales',
    hours: '512 h por módulo',
    certification: 'Certificación Modular Oficial a nombre del MINEDU',
    image: '/images/feria-proyectos.jpg',
    icon: 'Briefcase',
    badge: 'Visión empresarial',
    description:
      'Potencia tu emprendimiento con atención al cliente, costos y presupuestos, marketing digital, formalización de negocios y gestión comercial.',
    modules: [
      'Atención al cliente, caja y técnicas de ventas',
      'Plan de negocios, costos y marketing emprendedor',
    ],
  },
];

export const INSTITUTIONAL_BENEFITS = [
  {
    id: 'ferias',
    title: 'Ferias de Proyectos y Semana Técnica',
    period: 'Julio y Setiembre',
    description:
      'Exposición abierta de productos, innovaciones y servicios creados en nuestras aulas-taller durante la Semana Técnica y jornadas productivas.',
    icon: 'Rocket',
  },
  {
    id: 'emprendimiento',
    title: 'Días del Emprendimiento I y II',
    period: 'I y II Semestre',
    description:
      'Espacios vivenciales donde nuestras y nuestros estudiantes validan sus ideas de negocio, comercializan su producción y fortalecen su liderazgo.',
    icon: 'Store',
  },
  {
    id: 'proyeccion-social',
    title: 'Campañas de Proyección Social y Salud',
    period: 'Mayo a Noviembre',
    description:
      'Servicio solidario a la comunidad de Subtanjalla e Ica mediante campañas gratuitas de corte de cabello y jornadas preventivas de salud.',
    icon: 'Heart',
  },
  {
    id: 'alianzas',
    title: 'Alianzas Estratégicas para Prácticas Reales',
    period: 'Convenios Activos',
    description:
      'Articulación con empresas, talleres e instituciones aliadas para realizar Experiencias Formativas en Situaciones Reales de Trabajo (EFSRT).',
    icon: 'Handshake',
  },
  {
    id: 'certificacion',
    title: 'Certificación Modular Oficial MINEDU',
    period: '1,024 Horas Anuales',
    description:
      'Al aprobar cada módulo formativo y tus prácticas, obtienes certificación oficial con valor para el empleo dependiente o tu negocio propio.',
    icon: 'BadgeCheck',
  },
  {
    id: 'inclusion',
    title: 'Espacio Inclusivo de Cuidado Infantil',
    period: '★ Plus Único en Ica',
    description:
      'A diferencia de otros CETPRO, ofrecemos un ambiente seguro y gratuito para el cuidado de hijos menores de 5 años de nuestras estudiantes mientras se capacitan.',
    icon: 'Baby',
    featured: true,
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Elige tu especialidad',
    description:
      'Revisa nuestros programas técnicos modulares y recibe orientación personalizada sobre horarios, módulos y perfil ocupacional.',
    icon: 'Compass',
  },
  {
    step: '02',
    title: 'Presenta tus requisitos',
    description:
      'Acércate a nuestra sede en La Angostura (Subtanjalla) con copia simple de tu DNI y llena tu ficha de matrícula oportuna.',
    icon: 'FileCheck2',
  },
  {
    step: '03',
    title: 'Inicia tus clases prácticas',
    description:
      'Intégrate a nuestras aulas-taller desde el primer día con aprendizaje 100% práctico, acompañamiento docente y proyectos reales.',
    icon: 'Sparkles',
  },
];

export const FAQ_DATA = [
  {
    id: 'faq-certificacion',
    question: '¿Qué tipo de certificación obtengo al culminar un módulo?',
    answer:
      'Al culminar satisfactoriamente las capacidades técnicas del módulo formativo y tus Experiencias Formativas en Situaciones Reales de Trabajo (prácticas), recibes un Certificado Modular Oficial emitido a nombre del Ministerio de Educación (MINEDU), registrado bajo nuestro Código Modular 1671239.',
  },
  {
    id: 'faq-requisitos',
    question: '¿Cuáles son los requisitos de edad y estudios previos para matricularme?',
    answer:
      'Atendemos a jóvenes (a partir de los 14 años con autorización de su apoderado) y adultos sin límite de edad. Para los módulos formativos del ciclo auxiliar técnico no es indispensable haber concluido la educación secundaria; solo necesitas copia de tu DNI y ganas de superación.',
  },
  {
    id: 'faq-costos',
    question: '¿Cuál es el costo de matrícula y mensualidad?',
    answer:
      'Somos una institución educativa pública de gestión estatal perteneciente a la DRE Ica / UGEL Ica. La enseñanza es gratuita; únicamente se coordina un aporte mínimo institucional de mantenimiento por periodo académico para el cuidado de equipos y talleres, y cada estudiante gestiona sus propios insumos de práctica.',
  },
  {
    id: 'faq-horarios',
    question: '¿En qué horarios y periodos se desarrollan las clases?',
    answer:
      'Nuestro año académico se organiza en dos semestres formativos (Marzo a Julio y Agosto a Diciembre), sumando 176 días lectivos y más de 1,024 horas efectivas de formación práctica de lunes a viernes. Contamos con horarios flexibles pensados para jóvenes, madres de familia y trabajadores.',
  },
  {
    id: 'faq-cuidado-infantil',
    question: '¿Cuentan con facilidades para madres estudiantes con hijos pequeños?',
    answer:
      '¡Sí! Como parte de nuestro sello de institución acogedora e inclusiva, contamos con un espacio implementado y seguro para la atención y cuidado de niños y niñas menores de 5 años, hijos de nuestras estudiantes, facilitando su permanencia y culminación académica.',
  },
];

export const CONTACT_SUBJECTS = [
  { value: 'Informes de matrícula', label: 'Informes de matrícula y vacantes' },
  { value: 'Especialidades', label: 'Consulta sobre Especialidades y Horarios' },
  { value: 'Convenios', label: 'Alianzas estratégicas y Convenios empresariales' },
  { value: 'Certificación', label: 'Trámites y Certificación Modular' },
  { value: 'Otro', label: 'Otro asunto institucional' },
];
