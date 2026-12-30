import React, { useId } from 'react'
import { Project } from '@/types'
import ProjectImageCarousel from './ProjectImageCarousel'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
    project: Project
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    const titleId = useId()
    const { title, images = [], liveUrl, repoUrl } = project
    const hasImages = images.length > 0
    const heading = <h2 id={titleId} className={styles.title}>{title}</h2>

    return (
        <article className={styles.card} aria-labelledby={titleId}>
            {hasImages ? (
                <ProjectImageCarousel images={images} title={title} />
            ) : (
                <div className={styles.cover}>{heading}</div>
            )}

            <div className={styles.content}>
                <div className={styles.badges}>
                    {project.featured && <span className={styles.featuredBadge}>Destacado</span>}
                    <span className={styles.status}>{project.status}</span>
                </div>

                {hasImages && heading}

                <div className={styles.summary}>
                    <p className={styles.description}>{project.description}</p>
                    {project.demoNote && <p className={styles.demoNote}>{project.demoNote}</p>}
                </div>

                <ul className={styles.technologies} aria-label="Tecnologías">
                    {project.technologies.map(tech => (
                        <li key={tech} className={styles.tech}>{tech}</li>
                    ))}
                </ul>

                {liveUrl || repoUrl ? (
                    <div className={styles.links}>
                        {liveUrl && (
                            <a
                                href={liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.link}
                                aria-label={`Ver demo de ${title} (se abre en una pestaña nueva)`}
                            >
                                Ver demo
                            </a>
                        )}
                        {repoUrl && (
                            <a
                                href={repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${styles.link} ${styles.linkOutline}`}
                                aria-label={`Código de ${title} (se abre en una pestaña nueva)`}
                            >
                                Código
                            </a>
                        )}
                    </div>
                ) : (
                    <p className={styles.private}>Repositorio privado</p>
                )}
            </div>
        </article>
    )
}

export default ProjectCard
