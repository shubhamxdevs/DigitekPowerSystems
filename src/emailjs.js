import { business } from '../config'

const { serviceId, templateId, publicKey } = business.emailjs

export const emailReady = [serviceId, templateId, publicKey].every(
  (value) => value?.trim() && !value.includes('XXXX'),
)

// The receiving Gmail address is fixed in the EmailJS template, never taken from a visitor.
export async function sendEnquiry(params) {
  if (!emailReady) throw new Error('Missing EmailJS configuration')

  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: params,
    }),
  })

  if (!response.ok || (await response.text()).trim() !== 'OK') {
    throw new Error('EmailJS did not confirm the request')
  }
}
