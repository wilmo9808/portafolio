import emailjs from '@emailjs/browser'
import { ContactForm } from '@/types'

/** Envía el mensaje del formulario con EmailJS. Devuelve `false` si el envío falla. */
export const sendEmail = async (data: ContactForm): Promise<boolean> => {
    try {
        emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)

        const templateParams = {
            from_name: data.name,
            from_email: data.email,
            message: data.message,
            to_name: 'Wilson',
            reply_to: data.email,
        }

        await emailjs.send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            templateParams
        )

        return true
    } catch {
        return false
    }
}
