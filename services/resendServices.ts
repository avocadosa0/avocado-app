// services/resendService.ts
import { RESEND_API_KEY } from '@env'

export const sendEmail = async (to: string, subject: string, html: string) => {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Avocado <no-reply@avocado.mx>',
      to,
      subject,
      html,
    }),
  })
  return response.json()
}
