import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import About from '@/pages/About/About'
import Home from '@/pages/Home/Home'

describe('Sobre mí', () => {
    it('no muestra porcentajes de nivel', () => {
        const { container } = render(<About />)

        expect(container.textContent).not.toContain('%')
        expect(screen.getByText('TypeScript')).toBeInTheDocument()
    })
})

describe('Inicio', () => {
    it('enlaza el CV y no anida botones dentro de enlaces', () => {
        const { container } = render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>,
        )

        const cv = screen.getByRole('link', { name: 'Descargar CV' })
        expect(cv.getAttribute('href')).toBe(`${import.meta.env.BASE_URL}CV-Wilson-Molina.pdf`)
        expect(cv).toHaveAttribute('download', 'Wilson_Molina_CV.pdf')
        expect(screen.getByRole('link', { name: 'Ver mi trabajo' })).toHaveAttribute('href', '/projects')
        expect(container.querySelector('a button')).toBeNull()
    })
})
