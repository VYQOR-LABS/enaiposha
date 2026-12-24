export type ContactFormData = {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

export function schoolNotificationTemplate(data: ContactFormData) {
  const name = escapeHtml(data.name)
  const email = escapeHtml(data.email)
  const phone = escapeHtml(data.phone || 'Not provided')
  const subject = escapeHtml(data.subject)
  const message = escapeHtml(data.message).replaceAll('\n', '<br />')

  return `<div style="margin:0;padding:32px;background:#f3f6f3;font-family:Arial,sans-serif;color:#17241c"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:auto;background:#fff;border-radius:8px;overflow:hidden"><tr><td style="padding:24px;background:#174c32;color:#fff"><strong>Enaiposha Girls Senior School</strong></td></tr><tr><td style="padding:28px"><p style="margin:0 0 8px;color:#53845f;font-size:12px;font-weight:bold;text-transform:uppercase">New website enquiry</p><h1 style="margin:0 0 20px;font-size:24px">${subject}</h1><table role="presentation" width="100%" cellspacing="0" cellpadding="8" style="border-collapse:collapse"><tr><td width="120" style="border-bottom:1px solid #e4e9e2;font-weight:bold">Name</td><td style="border-bottom:1px solid #e4e9e2">${name}</td></tr><tr><td style="border-bottom:1px solid #e4e9e2;font-weight:bold">Email</td><td style="border-bottom:1px solid #e4e9e2">${email}</td></tr><tr><td style="border-bottom:1px solid #e4e9e2;font-weight:bold">Phone</td><td style="border-bottom:1px solid #e4e9e2">${phone}</td></tr></table><h2 style="margin:24px 0 8px;font-size:16px">Message</h2><p style="line-height:1.7">${message}</p></td></tr></table></div>`
}

export function userConfirmationTemplate(data: ContactFormData) {
  const name = escapeHtml(data.name)
  const subject = escapeHtml(data.subject)

  return `<div style="margin:0;padding:32px;background:#f3f6f3;font-family:Arial,sans-serif;color:#17241c"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:auto;background:#fff;border-radius:8px;overflow:hidden"><tr><td style="padding:24px;background:#174c32;color:#fff"><strong>Enaiposha Girls Senior School</strong></td></tr><tr><td style="padding:28px"><p style="margin:0 0 8px;color:#53845f;font-size:12px;font-weight:bold;text-transform:uppercase">Message received</p><h1 style="margin:0 0 16px;font-size:24px">Thank you, ${name}</h1><p style="line-height:1.7">We received your enquiry about <strong>${subject}</strong>. A member of the school team will review your message and respond as soon as possible.</p><p style="margin-top:24px;color:#5f6b62;font-size:13px">Enaiposha Girls Senior School<br />Naivasha, Kenya</p></td></tr></table></div>`
}
