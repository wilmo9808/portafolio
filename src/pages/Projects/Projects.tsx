import React from 'react'
import ProjectCard from '@/components/ui/ProjectCard'
import { projects } from '@/data/projects'
import styles from './Projects.module.css'

const Projects: React.FC = () => (
    <div className="container">
        <section className={styles.projects}>
            <h1 className={styles.title}>Mis Proyectos</h1>
            <div className={styles.projectGrid}>
                {projects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    </div>
)

export default Projects
