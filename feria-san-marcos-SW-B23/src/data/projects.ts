export type Accent = 'cyan' | 'amber'

export interface Project {
  slug: string
  name: string
  banner: string
  logo: string
  description: string
  tag: string
  accent: Accent
}

export const devProjects: Project[] = [
  {
    slug: 'puntualo',
    name: 'Puntúalo',
    banner: '/img/banner-puntualo.jpg',
    logo: '/img/logo-puntualo.png',
    description:
      'Plataforma web remasterizada para calificar profesores universitarios con datos impulsados por IA. Incluye diseño de interfaces en Figma, documentación técnica y estrategia de monetización.',
    tag: 'IA & WEB',
    accent: 'cyan',
  },
  {
    slug: 'arcast',
    name: 'Arcast',
    banner: '/img/banner-arcast.jpg',
    logo: '/img/logo-arcast.jpg',
    description:
      'Plataforma peruana de streaming multimedia de películas y series, potenciada por inteligencia artificial para ofrecer recomendaciones personalizadas según los gustos del usuario.',
    tag: 'IA & STREAMING',
    accent: 'cyan',
  },
  {
    slug: 'filmate',
    name: 'Filmate',
    banner: '/img/banner-filmate.png',
    logo: '/img/logo-filmate.png',
    description:
      'Plataforma cinematográfica integral que unifica cartelera comercial, venta digital de entradas y confitería, además de una red social para cinéfilos con motor de recomendación.',
    tag: 'REDES & ENTRETENIMIENTO',
    accent: 'cyan',
  },
  {
    slug: 'emprendas',
    name: 'Emprendas',
    banner: '/img/banner-emprendas.png',
    logo: '/img/logo-emprendas.png',
    description:
      'Aplicación de gestión para pequeños negocios: ventas, pedidos, cobros pendientes, clientes y entregas centralizados en un solo panel, en tiempo real y fácil de usar.',
    tag: 'GESTIÓN & NEGOCIOS',
    accent: 'cyan',
  },
  {
    slug: 'aulatech',
    name: 'AulaTech',
    banner: '/img/banner-aulatech.jpg',
    logo: '/img/logo-aulatech.jpg',
    description:
      'Plataforma de gestión escolar y aula virtual para colegios en el Perú. Unifica administradores, docentes, alumnos y padres con módulos de calificaciones, asistencia y pagos.',
    tag: 'EDTECH & GESTIÓN',
    accent: 'cyan',
  },
  {
    slug: 'patitas-sanas',
    name: 'Patitas Sanas',
    banner: '/img/banner-patitassanas.jpg',
    logo: '/img/logo-patitassanas.jpg',
    description:
      'Sistema de gestión para clínicas veterinarias: recepción, triaje, consultas, historial clínico, citas con recordatorios automáticos, flujo de caja y reportes por rol.',
    tag: 'GESTIÓN & SALUD',
    accent: 'cyan',
  },
  {
    slug: 'fresh-coffee',
    name: 'Fresh Coffee',
    banner: '/img/banner-freshcoffee.jpg',
    logo: '/img/logo-freshcoffee.jpg',
    description:
      'Sistema completo de gestión de restaurante con panel de administración, quiosco de autoservicio para pedidos y pantalla de cocina en tiempo real.',
    tag: 'GESTIÓN & RESTAURANTES',
    accent: 'cyan',
  },
]

export const uxProjects: Project[] = [
  {
    slug: 'movi',
    name: 'Movi',
    banner: '/img/banner-movi.jpg',
    logo: '/img/logo-movi.png',
    description:
      'Aplicación web universitaria para gestionar, programar y reservar clases o espacios académicos. Evaluada bajo las 10 heurísticas de Nielsen, criterios WCAG 2.2, Lighthouse y axe DevTools, con fuerte enfoque en usabilidad y accesibilidad.',
    tag: 'DISEÑO UX',
    accent: 'amber',
  },
  {
    slug: 'myku-gym',
    name: 'Myku Gym',
    banner: '/img/banner-mykugym.png',
    logo: '/img/logo-mykugym.png',
    description:
      'Conecta instructores y alumnos de fitness y baile en un solo flujo sin fricción: elegir horario, escoger espacio en el salón, pagar con Mercado Pago y confirmar por WhatsApp, todo en menos de un minuto y sin necesidad de crear una cuenta.',
    tag: 'DISEÑO UX',
    accent: 'amber',
  },
  {
    slug: 'jm-gym-go',
    name: 'JM.Gym Go',
    banner: '/img/banner-jmgymgo.jpg',
    logo: '/img/logo-jmgymgo.jpg',
    description:
      'Sistema web de reservas de clases deportivas, desarrollado a partir del caso de estudio de JM Gym. Moderniza la inscripción a clases para los clientes y entrega al personal administrativo herramientas para gestionar horarios, cupos e instructores de forma eficiente.',
    tag: 'DISEÑO UX',
    accent: 'amber',
  },
]
