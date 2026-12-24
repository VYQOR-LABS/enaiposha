import 'dotenv/config'
import nodemailer from 'nodemailer'
import type { ContactFormData } from './emailTemplates'
import { schoolNotificationTemplate, userConfirmationTemplate } from './emailTemplates'

export async function sendContactEmails(formData: ContactFormData) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error('Email service is not configured. Please add SMTP settings.')
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })

  await transporter.verify()

  const schoolResult = await transporter.sendMail({
    from: `Enaiposha Girls Senior School <${process.env.SMTP_USER}>`,
    to: process.env.COMPANY_EMAIL || 'kimaniwilfred@gmail.com',
    replyTo: formData.email,
    subject: `New website enquiry: ${formData.subject}`,
    html: schoolNotificationTemplate(formData),
  })

  const userResult = await transporter.sendMail({
    from: `Enaiposha Girls Senior School <${process.env.SMTP_USER}>`,
    to: formData.email,
    subject: 'We received your message - Enaiposha Girls Senior School',
    html: userConfirmationTemplate(formData),
  })

  return { schoolResult, userResult }
}
