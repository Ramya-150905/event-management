import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { contactInfo } from '../data/content'
import { createValidator, emailPattern } from '../utils/validation'

const validateContact = createValidator([
  { name: 'name', label: 'Name', required: true },
  {
    name: 'phone',
    label: 'Phone number',
    required: true,
    pattern: {
      value: /^[0-9]{10}$/,
      message: 'Enter a valid 10-digit phone number',
    },
  },
  {
    name: 'email',
    label: 'Email',
    required: true,
    pattern: {
      value: emailPattern,
      message: 'Enter a valid email address',
    },
  },
  { name: 'location', label: 'Event location', required: true },
])

function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const newErrors = validateContact(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length) {
      setStatus('')
      return
    }

    setStatus('Thanks! Our producer will call you within 24 hours.')
    setForm({ name: '', phone: '', email: '', location: '' })
  }

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-6 py-16">
      <SectionHeading label="Contact Us" eyebrow="Book With Confidence" />
      <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
        
        {/* UPDATED: Event Design Background */}
        <div
          className="rounded-[3rem] border border-white/10 p-8"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(0,0,0,0.300), rgba(0,0,0,0.300)), url(https://images.unsplash.com/photo-1543951876-dc8133c326d4?q=80&w=1500&auto=format&fit=crop)', 
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          
          <div className="glass-panel bg-black/10 p-0 shadow-none">
            <p className="text-3xl font-semibold">Contact Us</p>
            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              {[
                { label: 'Name', name: 'name', type: 'text' },
                { label: 'Phone No', name: 'phone', type: 'tel' },
                { label: 'Email', name: 'email', type: 'email' },
                { label: 'Location', name: 'location', type: 'text' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="text-sm font-medium text-white/80">
                    {field.label}
                  </label>
                  <input
                    className="pill-field mt-2"
                    type={field.type}
                    value={form[field.name]}
                    onChange={(event) =>
                      handleChange(field.name, event.target.value)
                    }
                  />
                  {errors[field.name] && (
                    <p className="mt-1 text-xs text-red-300">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
              <button type="submit" className="primary-btn w-full">
                Book
              </button>
              {status && (
                <p className="text-center text-sm text-emerald-300">{status}</p>
              )}
            </form>
          </div>
        </div>

        {/* Right Side (unchanged) */}
        <div className="rounded-[3rem] border border-white/5 bg-white/5 p-10 space-y-6">
          <p className="text-lg text-white/80">
            We respond within 24 hours with a curated plan. Share your event
            vision and our producers will lock the venue, partners, and budget.
          </p>
          <div className="space-y-4 text-sm text-white/80">
            <p>
              <span className="font-semibold text-white">Phone:</span>{' '}
              {contactInfo.phone}
            </p>
            <p>
              <span className="font-semibold text-white">Email:</span>{' '}
              {contactInfo.email}
            </p>
            <p>
              <span className="font-semibold text-white">Website:</span>{' '}
              {contactInfo.web}
            </p>
            <p>
              <span className="font-semibold text-white">Address:</span>{' '}
              {contactInfo.address}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            {contactInfo.perks.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm font-semibold"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact









