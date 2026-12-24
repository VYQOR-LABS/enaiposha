import { FormEvent, useState } from 'react'

export default function Footer() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [formMessage, setFormMessage] = useState('')

  const submitContactForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormStatus('sending')
    setFormMessage('')
    const form = event.currentTarget

    try {
      const formData = new FormData(form)
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(formData.entries())) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Your message could not be sent.')
      setFormStatus('success')
      setFormMessage('Thank you. Your message has been sent and a copy has been sent to your email.')
      form.reset()
    } catch (error) {
      setFormStatus('error')
      setFormMessage(error instanceof Error ? error.message : 'Your message could not be sent.')
    }
  }

  return (
    <footer className="bg-[#0c2e1e] text-[#e3eee6]" id="contact">
      <div className="border-b border-[#e4e9e2] bg-white py-[clamp(3.2rem,6vw,5rem)]">
        <div className="mx-auto grid w-[92%] max-w-[1160px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="max-w-[560px]">
            <div className="text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#53845f]">Connect With Us</div>
            <h2 className="my-4 text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[1.05] tracking-[-0.025em] text-[#174c32]">Welcome to the Enaiposha community.</h2>
            <p className="max-w-[520px] text-[#5f6b62]">Do you have a question about admissions, learning pathways or school life? Send us a message and our team will respond as soon as possible.</p>
            <div className="mt-8 grid gap-4 border-t border-[#dfe6df] pt-6 sm:grid-cols-2"><div><span className="block text-[0.72rem] uppercase tracking-[0.12em] text-[#53845f]">Location</span><p className="mt-1 font-semibold text-[#243a2c]">Naivasha, Kenya</p></div><div><span className="block text-[0.72rem] uppercase tracking-[0.12em] text-[#53845f]">Email</span><p className="mt-1 font-semibold text-[#243a2c]">kimaniwilfred@gmail.com</p></div></div>
          </div>

          <form onSubmit={submitContactForm} className="rounded-lg border border-[#dfe6df] bg-white p-5 text-[#17241c] shadow-[0_18px_50px_#09211618] sm:p-7">
            <div className="mb-5"><h3 className="text-[1.35rem] font-bold text-[#174c32]">Send us a message</h3><p className="mt-1 text-[0.88rem] text-[#5f6b62]">Complete the form and we will get back to you.</p></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-[0.82rem] font-bold text-[#243a2c]">Full name<input name="name" required autoComplete="name" className="mt-1.5 w-full rounded-md border border-[#d6dfd6] px-3 py-2.5 font-normal outline-none transition focus:border-[#2f7049] focus:ring-2 focus:ring-[#2f7049]/15" placeholder="Your full name" /></label>
              <label className="text-[0.82rem] font-bold text-[#243a2c]">Email address<input name="email" type="email" required autoComplete="email" className="mt-1.5 w-full rounded-md border border-[#d6dfd6] px-3 py-2.5 font-normal outline-none transition focus:border-[#2f7049] focus:ring-2 focus:ring-[#2f7049]/15" placeholder="you@example.com" /></label>
              <label className="text-[0.82rem] font-bold text-[#243a2c]">Phone number<input name="phone" type="tel" autoComplete="tel" className="mt-1.5 w-full rounded-md border border-[#d6dfd6] px-3 py-2.5 font-normal outline-none transition focus:border-[#2f7049] focus:ring-2 focus:ring-[#2f7049]/15" placeholder="+254" /></label>
              <label className="text-[0.82rem] font-bold text-[#243a2c]">Subject<select name="subject" required className="mt-1.5 w-full rounded-md border border-[#d6dfd6] bg-white px-3 py-2.5 font-normal outline-none transition focus:border-[#2f7049] focus:ring-2 focus:ring-[#2f7049]/15"><option value="">Choose a subject</option><option value="Admissions">Admissions</option><option value="Academic programmes">Academic programmes</option><option value="School visit">School visit</option><option value="General enquiry">General enquiry</option></select></label>
            </div>
            <label className="mt-4 block text-[0.82rem] font-bold text-[#243a2c]">Message<textarea name="message" required rows={5} className="mt-1.5 w-full resize-y rounded-md border border-[#d6dfd6] px-3 py-2.5 font-normal outline-none transition focus:border-[#2f7049] focus:ring-2 focus:ring-[#2f7049]/15" placeholder="How can we help?" /></label>
            {formMessage && <p className={`mt-4 rounded-md px-3 py-2 text-[0.84rem] ${formStatus === 'success' ? 'bg-[#edf5ef] text-[#174c32]' : 'bg-red-50 text-red-700'}`} role="status">{formMessage}</p>}
            <button type="submit" disabled={formStatus === 'sending'} className="mt-5 w-full rounded-md bg-[#e8c96a] px-5 py-3 font-[750] text-[#193d28] shadow-[0_8px_20px_#b8a04b26] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-[0_12px_24px_#b8a04b35] disabled:cursor-not-allowed disabled:opacity-60">{formStatus === 'sending' ? 'Sending...' : 'Send Message'}</button>
          </form>
        </div>
      </div>

      <div className="mx-auto grid w-[92%] max-w-[1160px] grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div><div className="mb-4 flex items-center gap-3"><img className="h-14 w-14 rounded-full bg-white object-contain" src="/assets/logo.webp" alt="Enaiposha Girls Senior School logo" /><div><strong className="block text-[0.92rem] leading-tight">ENAIPOSHA GIRLS</strong><span className="mt-1 block text-[0.68rem] tracking-[0.12em] text-[#c7d9cb]">SENIOR SCHOOL</span></div></div><p className="max-w-[280px] text-[0.88rem] leading-6 text-[#bdcfc2]">Empowering girls through faith, quality education and responsible leadership.</p></div>
        <div><h3 className="mb-4 text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-[#e8c96a]">Explore</h3><nav className="flex flex-col gap-2 text-[0.88rem] text-[#d4e2d7]"><a className="no-underline hover:text-white" href="#about">About Us</a><a className="no-underline hover:text-white" href="#academics">Our Approach</a><a className="no-underline hover:text-white" href="#values">Core Values</a><a className="no-underline hover:text-white" href="#gallery">School Gallery</a></nav></div>
        <div><h3 className="mb-4 text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-[#e8c96a]">Our Promise</h3><p className="text-[0.88rem] leading-6 text-[#bdcfc2]">A safe, supportive learning community that develops confidence, character and lifelong purpose.</p></div>
        <div><h3 className="mb-4 text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-[#e8c96a]">Contact</h3><div className="space-y-2 text-[0.88rem] text-[#bdcfc2]"><p><span className="block text-[0.72rem] uppercase tracking-wide text-[#89a893]">Location</span>Naivasha, Kenya</p><p><span className="block text-[0.72rem] uppercase tracking-wide text-[#89a893]">Telephone</span>To be added</p><p><span className="block text-[0.72rem] uppercase tracking-wide text-[#89a893]">Email</span>kimaniwilfred@gmail.com</p></div></div>
      </div>

      <div className="border-t border-white/10"><div className="mx-auto flex w-[92%] max-w-[1160px] flex-col gap-2 py-5 text-[0.78rem] text-[#aebfb2] sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Enaiposha Girls Senior School. All rights reserved.</p><p>Empowering girls. Inspiring excellence.</p></div></div>
    </footer>
  )
}
