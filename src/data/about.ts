export interface SkillGroup {
    title: string
    skills: string[]
}

export interface Job {
    position: string
    company: string
    period: string
    achievements: string[]
}

export interface Study {
    title: string
    institution: string
    period: string
}

export const skillGroups: SkillGroup[] = [
    {
        title: 'Desarrollo',
        skills: ['JavaScript (ES6+)', 'TypeScript', 'React', 'HTML5', 'CSS3', 'Node.js', 'Express', 'PHP', 'Laravel', 'Java', 'Python', 'APIs REST', 'Socket.io', 'Prisma'],
    },
    {
        title: 'Bases de datos',
        skills: ['PostgreSQL', 'MySQL/SQL', 'Neon'],
    },
    {
        title: 'Datos y gestión',
        skills: ['Power BI', 'Excel avanzado (tablas dinámicas, BUSCARV)', 'KPI', 'facturación en salud (RIPS, glosas, Hosvital)'],
    },
    {
        title: 'Herramientas y prácticas',
        skills: ['Git/GitHub', 'Vitest', 'Playwright', 'Render', 'Scrum', 'WordPress', 'IA generativa aplicada al desarrollo'],
    },
    {
        title: 'Infraestructura',
        skills: ['redes', 'Windows/Linux/macOS', 'soporte técnico y mesa de ayuda'],
    },
]

export const jobs: Job[] = [
    {
        position: 'Mentor Pago por Resultados (Productividad)',
        company: 'Consorcio CIP Bogotá AD',
        period: 'ago 2026 – oct 2026',
        achievements: [
            'Asesoré a 30 empresas en productividad.',
            'Mejoré el archivo de Excel de recepción de datos de una empresa (campos, autorrellenado, valor por producto, fechas de ingreso y retiro) y lo conecté a Power BI para ver qué clientes y cantidades se movían más cada mes.',
        ],
    },
    {
        position: 'Desarrollador de Software',
        company: 'Survey Colombia',
        period: 'jun 2025 – jul 2026',
        achievements: [
            'Desarrollé páginas web y software de escritorio.',
            'Pasantía (etapa productiva SENA) y luego contrato de prestación de servicios.',
        ],
    },
    {
        position: 'Jefe de Oficina, servicio de Radiología',
        company: 'Salud Tolima S.A.S.',
        period: 'ene 2022 – feb 2026',
        achievements: [
            'Coordiné un equipo de 5 personas y la programación de turnos.',
            'Facturé alrededor de 1.500 facturas al mes a las EPS en Hosvital; manejé RIPS, glosas y devoluciones.',
            'Construí indicadores en Power BI para la gerencia; uno de ellos anticipó que el presupuesto de un contrato se agotaría a mitad del plazo y permitió adicionarlo a tiempo, sin detener la operación.',
        ],
    },
    {
        position: 'Auxiliar de Oficina',
        company: 'Salud Tolima S.A.S.',
        period: '2018 – 2021',
        achievements: ['Labores administrativas, análisis de datos, atención a usuarios y soporte técnico básico.'],
    },
]

export const education: Study[] = [
    { title: 'Tecnólogo en Análisis y Desarrollo de Software', institution: 'SENA', period: '2024 – 2026' },
    { title: 'Técnico Profesional en Servicios de Seguridad Informática', institution: 'TecMD, Politécnico Minuto de Dios', period: '2024 – 2025' },
    { title: 'Administrador Financiero', institution: 'Universidad del Tolima', period: '2017 – 2022' },
    { title: 'Técnico en Sistemas', institution: 'SENA', period: '2014 – 2015' },
]

export const courses: Study[] = [
    { title: 'Generación de Códigos de Software con IA', institution: 'SENA', period: '2026' },
    { title: 'Herramientas de IA en la Productividad', institution: 'SENA', period: '2026' },
    { title: 'English Does Work 1 y 2', institution: 'SENA', period: '2026' },
    { title: 'Power BI', institution: 'MinTIC', period: '2026' },
    { title: 'Domina la IA con Gemini', institution: 'Santander', period: '2026' },
]

export const languages = ['Español nativo', 'Inglés B1']
