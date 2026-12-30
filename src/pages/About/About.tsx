import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { courses, education, jobs, languages, skillGroups, Study } from '@/data/about'
import styles from './About.module.css'

const StudyList: React.FC<{ title: string; items: Study[] }> = ({ title, items }) => (
    <div className={styles.education}>
        <h2 className={styles.subtitle}>{title}</h2>

        <div className={styles.timeline}>
            {items.map(item => (
                <div key={item.title} className={styles.timelineItem}>
                    <div className={styles.timelineHeader}>
                        <h3>{item.title}</h3>
                        <span className={styles.timelineDate}>{item.period}</span>
                    </div>
                    <p className={styles.institution}>{item.institution}</p>
                </div>
            ))}
        </div>
    </div>
)

const About: React.FC = () => {
    return (
        <div className="container">
            <section className={styles.about}>
                <h1 className={styles.title}>Sobre Mí</h1>

                <div className={styles.content}>
                    <div className={styles.bio}>
                        <p className={styles.bioText}>
                            Combino el desarrollo de software con la gestión administrativa y el análisis de datos.
                            Me importa que el código sea <strong className={styles.highlight}>limpio, seguro y probado</strong>,
                            y que la tecnología resuelva problemas reales del negocio.
                        </p>

                        <div className={styles.workPhilosophy}>
                            <h2 className={styles.subtitle}>Mi Filosofía de Trabajo</h2>
                            <ul className={styles.philosophyList}>
                                <li><CheckCircle2 size={18} className={styles.checkIcon} /> Código limpio y legible como prioridad.</li>
                                <li><CheckCircle2 size={18} className={styles.checkIcon} /> Control de versiones con Git y buenas prácticas.</li>
                                <li><CheckCircle2 size={18} className={styles.checkIcon} /> Enfoque en seguridad desde el frontend.</li>
                                <li><CheckCircle2 size={18} className={styles.checkIcon} /> Aprendizaje continuo y adaptabilidad.</li>
                                <li><CheckCircle2 size={18} className={styles.checkIcon} /> Pruebas y calidad de código.</li>
                            </ul>
                        </div>
                    </div>

                    <div className={styles.skills}>
                        <h2 className={styles.subtitle}>Habilidades Técnicas</h2>

                        {skillGroups.map(group => (
                            <div key={group.title} className={styles.skillCategory}>
                                <h3 className={styles.categoryTitle}>{group.title}</h3>
                                <ul className={styles.tagList}>
                                    {group.skills.map(skill => (
                                        <li key={skill} className={styles.tag}>{skill}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.experience}>
                    <h2 className={styles.subtitle}>Experiencia Laboral</h2>

                    <div className={styles.timeline}>
                        {jobs.map(job => (
                            <div key={job.position} className={styles.timelineItem}>
                                <div className={styles.timelineHeader}>
                                    <h3>{job.position}</h3>
                                    <span className={styles.timelineDate}>{job.period}</span>
                                </div>
                                <p className={styles.timelinePosition}>{job.company}</p>
                                <ul className={styles.timelineList}>
                                    {job.achievements.map(achievement => (
                                        <li key={achievement}>{achievement}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <StudyList title="Educación" items={education} />
                <StudyList title="Cursos" items={courses} />

                <div className={styles.education}>
                    <h2 className={styles.subtitle}>Idiomas</h2>
                    <ul className={styles.tagList}>
                        {languages.map(language => (
                            <li key={language} className={styles.tag}>{language}</li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    )
}

export default About
