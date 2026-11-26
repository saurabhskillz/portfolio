import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-3xl font-bold text-white">Get in Touch</h2>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {/* Contact Info */}
        <div className="space-y-6 text-gray-300">
          <div className="flex items-center gap-3">
            <Mail className="text-cyan-400" /> you@email.com
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-cyan-400" /> +91-XXXXXXXXXX
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-cyan-400" /> Kolkata, India
          </div>
          <p className="mt-4">
            I’m always open to discussing data projects, collaborations, or job opportunities.
          </p>
        </div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-xl border border-gray-700 bg-[#1e293b] p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-400">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-gray-600 bg-[#0f172a] px-4 py-2 text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-400">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-gray-600 bg-[#0f172a] px-4 py-2 text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-400">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-gray-600 bg-[#0f172a] px-4 py-2 text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="self-start rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-white shadow transition hover:bg-cyan-600 disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="text-green-400">Message sent successfully!</p>
          )}
          {status === 'error' && (
            <p className="text-red-400">Oops! Something went wrong. Please try again.</p>
          )}
        </motion.form>
      </div>
    </section>
  )
}