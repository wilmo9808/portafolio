import React from 'react'
import { ROUTES } from '@/constants/routes'
import Button from '@/components/ui/Button'
import styles from './Home.module.css'
import profilePic from '@/assets/images/profile.jpeg'

const Home: React.FC = () => {
    return (
        <div className="container">
            <section className={styles.hero}>
                <div className={styles.profileSection}>
                    <img src={profilePic} alt="Foto de Wilson Molina" className={styles.profileLarge} />
                </div>
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        Hola, soy <span className={styles.highlight}>Wilson Javier</span>
                    </h1>
                    <h2 className={styles.subtitle}>
                        Desarrollador Web Junior · Analista de Datos (Power BI)
                    </h2>
                    <p className={styles.description}>
                        Tecnólogo en Análisis y Desarrollo de Software (SENA) y Administrador Financiero
                        (Universidad del Tolima). Desarrollo aplicaciones web con React, TypeScript, Node.js y PHP,
                        y convierto datos operativos en reportes e indicadores con Power BI. Sumo 8 años de
                        experiencia administrativa y de facturación en el sector salud.
                    </p>
                    <div className={styles.actions}>
                        <Button to={ROUTES.PROJECTS} variant="primary" size="lg">Ver mi trabajo</Button>
                        <Button to={ROUTES.ABOUT} variant="secondary" size="lg">Conoce mi enfoque</Button>
                        <Button
                            href={`${import.meta.env.BASE_URL}CV-Wilson-Molina.pdf`}
                            download="Wilson_Molina_CV.pdf"
                            variant="secondary"
                            size="lg"
                        >
                            Descargar CV
                        </Button>
                    </div>
                    <p className={styles.location}>
                        Chaparral, Tolima · Disponible para trabajo remoto, híbrido o presencial
                    </p>
                </div>

                <ul className={styles.techGrid} aria-label="Tecnologías principales">
                    {['React', 'TypeScript', 'JavaScript', 'Node.js', 'PHP', 'SQL', 'Power BI', 'Git'].map((tech) => (
                        <li key={tech} className={styles.techItem}>
                            {tech}
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}

export default Home