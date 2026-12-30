import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Navbar from '@/components/layout/Navbar'
import { ThemeProvider } from '@/context/ThemeContext'

describe('Menú móvil', () => {
    it('cambia aria-label y aria-expanded al abrir y cerrar', async () => {
        const user = userEvent.setup()
        render(
            <MemoryRouter>
                <ThemeProvider>
                    <Navbar />
                </ThemeProvider>
            </MemoryRouter>,
        )

        const button = screen.getByRole('button', { name: 'Abrir menú' })
        expect(button).toHaveAttribute('aria-expanded', 'false')
        const menu = document.getElementById(button.getAttribute('aria-controls')!)
        expect(menu).toContainElement(screen.getByRole('link', { name: 'Proyectos' }))

        await user.click(button)
        expect(button).toHaveAccessibleName('Cerrar menú')
        expect(button).toHaveAttribute('aria-expanded', 'true')

        await user.keyboard('{Escape}')
        expect(button).toHaveAccessibleName('Abrir menú')
        expect(button).toHaveAttribute('aria-expanded', 'false')
    })
})
