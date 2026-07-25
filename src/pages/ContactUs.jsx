// Contact homologada al estilo brutalista.
import { useState } from 'react'
import { usePageSetup } from '../lib/usePageSetup.js'
import { company, contact } from '../data/content.js'

export default function ContactUs() {
  usePageSetup('Contact — GCL Global')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const upd = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const submit = (e) => {
    e.preventDefault()
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Website enquiry')}&body=${body}`
  }

  return (
    <>
      <section className="ex-phero ex-wrap">
        <span className="ex-phero__index" data-ex-reveal>Contact</span>
        <h1 className="ex-phero__title" data-ex-title>Let's talk</h1>
        <p className="ex-phero__sub" data-ex-reveal>{contact.hero.text}</p>
      </section>

      {/* Formulario */}
      <section className="ex-block ex-wrap">
        <span className="ex-label" data-ex-reveal>(01) Request a quote</span>
        <p className="ex-block__lead" data-ex-line style={{ marginTop: '1.5rem' }}>
          Tell us about your project.
        </p>
        <form className="ex-form" onSubmit={submit} data-ex-reveal>
          <div className="ex-field">
            <label htmlFor="cf-name">Name</label>
            <input id="cf-name" name="name" value={form.name} onChange={upd} required />
          </div>
          <div className="ex-field">
            <label htmlFor="cf-email">Email</label>
            <input id="cf-email" name="email" type="email" value={form.email} onChange={upd} required />
          </div>
          <div className="ex-field ex-field--full">
            <label htmlFor="cf-msg">Message</label>
            <textarea id="cf-msg" name="message" rows={5} value={form.message} onChange={upd} required />
          </div>
          <div className="ex-field--full">
            <button type="submit" className="ex-btn ex-btn--primary">Send message</button>
          </div>
        </form>
      </section>

      {/* Datos */}
      <section className="ex-block ex-wrap">
        <span className="ex-label" data-ex-reveal>(02) Reach us</span>
        <div className="ex-contact__grid">
          {[
            { h: 'Located', lines: ['Orlando, Florida', 'San Diego, California'] },
            { h: 'Talk', lines: ['Skype: gcl-global.com', 'WhatsApp: gcl-global.com'] },
            { h: 'E-mail', lines: [company.email, 'gcruz@gcl-global.com'] },
            { h: 'Phone', lines: [company.phone] },
          ].map((c) => (
            <div className="ex-contact__card" key={c.h} data-ex-reveal>
              <span className="ex-contact__h">{c.h}</span>
              {c.lines.map((l) => <p key={l}>{l}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
