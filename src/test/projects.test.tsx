import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Projects from '@/pages/Projects/Projects'
import { CITAS_URL, ORDENAYA_URL, PERFIL_URL, projects } from '@/data/projects'

describe('Proyectos', () => {
    it('muestra los cuatro proyectos en el orden esperado', () => {
        render(<Projects />)

        const titles = screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent)
        expect(titles).toEqual([
            'OrdenaYa — pedidos para restaurantes',
            'Sistema de gestión de citas',
            'Perfil accesible sin dependencias',
            'VentasBot',
        ])
    })

    it('usa las URLs de las constantes', () => {
        expect(projects.map(p => p.liveUrl)).toEqual([ORDENAYA_URL, CITAS_URL, PERFIL_URL, undefined])
    })

    it('abre cada demo y repositorio con https, en pestaña nueva y con rel seguro', () => {
        render(<Projects />)

        const expected = projects.flatMap(p => [p.liveUrl, p.repoUrl]).filter(Boolean)
        const links = screen.getAllByRole('link')
        expect(links.map(a => a.getAttribute('href'))).toEqual(expected)

        for (const link of links) {
            expect(link.getAttribute('href')).toMatch(/^https:\/\//)
            expect(link).toHaveAttribute('target', '_blank')
            expect(link).toHaveAttribute('rel', 'noopener noreferrer')
            expect(link).toHaveAccessibleName(/\(se abre en una pestaña nueva\)/)
            expect(within(link).queryByRole('button')).not.toBeInTheDocument()
        }
    })

    it('no menciona datos obsoletos', () => {
        const { container } = render(<Projects />)
        const everything = JSON.stringify(projects) + container.innerHTML

        for (const obsolete of ['test@test.com', 'SQLite', 'ordenaya-web.onrender.com']) {
            expect(everything).not.toContain(obsolete)
        }
    })

    it('indica que VentasBot tiene repositorio privado y no muestra enlaces', () => {
        render(<Projects />)

        const card = screen.getByRole('article', { name: 'VentasBot' })
        expect(within(card).getByText('Repositorio privado')).toBeInTheDocument()
        expect(within(card).getByText('En desarrollo')).toBeInTheDocument()
        expect(within(card).queryByRole('link')).not.toBeInTheDocument()
        expect(within(card).queryByRole('img')).not.toBeInTheDocument()
    })
})
