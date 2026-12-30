import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Contact from '@/pages/Contact/Contact'
import { sendEmail } from '@/services/emailService'

vi.mock('@/services/emailService', () => ({ sendEmail: vi.fn() }))

const fillForm = async () => {
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Nombre'), 'Ana')
    await user.type(screen.getByLabelText('Email'), 'ana@ejemplo.com')
    await user.type(screen.getByLabelText('Mensaje'), 'Hola, quiero hablar contigo')
    await user.click(screen.getByRole('button', { name: 'Enviar Mensaje' }))
}

describe('Contacto', () => {
    const alertSpy = vi.fn()

    beforeEach(() => {
        vi.stubGlobal('alert', alertSpy)
        vi.mocked(sendEmail).mockReset()
        alertSpy.mockReset()
    })

    afterEach(() => vi.unstubAllGlobals())

    it('muestra los errores de validación y no envía', async () => {
        render(<Contact />)
        await userEvent.click(screen.getByRole('button', { name: 'Enviar Mensaje' }))

        expect(screen.getByText('El nombre es requerido')).toBeInTheDocument()
        expect(screen.getByText('El email es requerido')).toBeInTheDocument()
        expect(screen.getByText('El mensaje es requerido')).toBeInTheDocument()
        expect(screen.getByLabelText('Nombre')).toHaveAttribute('aria-invalid', 'true')
        expect(sendEmail).not.toHaveBeenCalled()
    })

    it('muestra el error de envío en la página, sin alert', async () => {
        vi.mocked(sendEmail).mockResolvedValue(false)
        render(<Contact />)
        await fillForm()

        expect(await screen.findByRole('alert')).toHaveTextContent('Error al enviar el mensaje')
        expect(screen.getByLabelText('Mensaje')).toHaveValue('Hola, quiero hablar contigo')
        expect(alertSpy).not.toHaveBeenCalled()
    })

    it('deshabilita el botón mientras envía y confirma el éxito', async () => {
        let finish: (ok: boolean) => void = () => {}
        vi.mocked(sendEmail).mockReturnValue(new Promise(resolve => { finish = resolve }))
        render(<Contact />)
        await fillForm()

        expect(screen.getByRole('button', { name: 'Enviando...' })).toBeDisabled()
        finish(true)
        expect(await screen.findByRole('status')).toHaveTextContent('¡Mensaje enviado con éxito!')
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })
})
