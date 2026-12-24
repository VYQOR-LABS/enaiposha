import 'dotenv/config'
import express, { type Request, type Response } from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer as createViteServer } from 'vite'
import { sendContactEmails } from './actions/contact'

const app = express()
const port = Number(process.env.PORT || 5173)
const isProduction = process.env.NODE_ENV === 'production'
const __dirname = path.dirname(fileURLToPath(import.meta.url))

app.use(express.json({ limit: '20kb' }))

app.post('/api/contact', async (request: Request, response: Response) => {
  const { name, email, phone, subject, message } = request.body || {}

  if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
    response.status(400).json({ message: 'Please complete all required fields.' })
    return
  }

  try {
    await sendContactEmails({
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim(),
      subject: subject.trim(),
      message: message.trim(),
    })
    response.json({ success: true })
  } catch (error) {
    console.error('Contact email failed:', error)
    const messageText = error instanceof Error ? error.message : 'The email service could not send your message.'
    const status = messageText.includes('not configured') ? 503 : 502
    response.status(status).json({ message: status === 503 ? messageText : 'The email service could not send your message. Please try again.' })
  }
})

if (isProduction) {
  app.use(express.static(path.join(__dirname, 'dist')))
  app.use((_request: Request, response: Response) => response.sendFile(path.join(__dirname, 'dist', 'index.html')))
} else {
  const vite = await createViteServer({ root: __dirname, server: { middlewareMode: true }, appType: 'spa' })
  app.use(vite.middlewares)
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Enaiposha website running at http://localhost:${port}`)
})
