import { Project } from '@/types'

// Sistema de Citas
import citasLogin from '@/assets/images/loggin.png'
import citasDashboard from '@/assets/images/dashboard.png'
import citasCalendar from '@/assets/images/appointments-cita.png'
import citasDocuments from '@/assets/images/appointments-document.png'
import citasPatients from '@/assets/images/patiens.png'

// OrdenaYa
import ordenaLogin from '@/assets/images/login-ordenaya.png'
import ordenaAdmin from '@/assets/images/dashboard-admin-ordenaya.png'
import ordenaMesero from '@/assets/images/dashboard-mesero-ordenaya.png'
import ordenaCocina from '@/assets/images/dashboard-cocina-ordenaya.png'
import ordenaCajero from '@/assets/images/dashboard-cajero-ordenaya.png'
import ordenaReporte from '@/assets/images/dashboard-cajero-reporte-ordenaya.png'
import ordenaMenu from '@/assets/images/menu-ordenaya.png'

export const ORDENAYA_URL = 'https://ordenaya-web-8h9o.onrender.com'
export const CITAS_URL = 'https://REEMPLAZAR-CITAS.onrender.com'
export const PERFIL_URL = 'https://wilmo9808.github.io/prueba-tecnica-perfil/'

export const projects: Project[] = [
    {
        id: 'ordenaya',
        title: 'OrdenaYa — pedidos para restaurantes',
        description: 'Pedidos en tiempo real con roles de mesero, cocina, caja y superadministrador; WebSockets, menú público con QR, cobro con efectivo, tarjeta, Nequi/Daviplata y transferencia, tickets imprimibles, reporte diario en Excel y app instalable (PWA).',
        demoNote: 'Pulsa Mesero, Cocina o Caja en «Probar demo». Abre Mesero en el celular y Cocina en el computador para ver el tiempo real. La primera carga puede tardar un minuto (servidor gratuito).',
        technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Socket.io', 'Prisma', 'PostgreSQL (Neon)', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'PWA'],
        images: [ordenaLogin, ordenaAdmin, ordenaMesero, ordenaCocina, ordenaCajero, ordenaReporte, ordenaMenu],
        liveUrl: ORDENAYA_URL,
        repoUrl: 'https://github.com/wilmo9808/restaurant-app',
        featured: true,
        status: 'En vivo',
    },
    {
        id: 'sistema-citas',
        title: 'Sistema de gestión de citas',
        description: 'Citas médicas con historial de pacientes, gestión documental, estadísticas en el panel y seguridad por usuario (cada profesional ve solo sus datos, con Row Level Security).',
        demoNote: 'Pulsa «Probar demo» o crea tu propia cuenta.',
        technologies: ['React', 'TypeScript', 'Context API', 'React Hook Form', 'Yup', 'Neon (PostgreSQL, Neon Auth, Data API)', 'Vitest'],
        images: [citasLogin, citasDashboard, citasCalendar, citasDocuments, citasPatients],
        liveUrl: CITAS_URL,
        repoUrl: 'https://github.com/wilmo9808/sistema-citas',
        featured: false,
        status: 'En vivo',
    },
    {
        id: 'perfil-accesible',
        title: 'Perfil accesible sin dependencias',
        description: 'Un solo HTML con tema claro/oscuro accesible, filtros en vivo y colores de acento con contraste AA, validado con 37 pruebas en Playwright.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Accesibilidad', 'Playwright'],
        liveUrl: PERFIL_URL,
        repoUrl: 'https://github.com/wilmo9808/prueba-tecnica-perfil',
        featured: false,
        status: 'En vivo',
    },
    {
        id: 'ventasbot',
        title: 'VentasBot',
        description: 'Gestión de ventas y clientes en PHP con arquitectura MVC propia y estructura modular multiempresa (tipo SaaS).',
        technologies: ['PHP', 'MySQL', 'MVC'],
        featured: false,
        status: 'En desarrollo',
    },
]
