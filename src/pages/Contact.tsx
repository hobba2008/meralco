import { useState, type FormEvent } from 'react'
import { CheckCircle2, Mail, Linkedin } from 'lucide-react'
import PageHero from '../components/ui/PageHero'

const areasOfInterest = [
  'Strategy-to-Delivery Alignment Review',
  'Portfolio Prioritisation and Benefits Mapping',
  'Executive Governance for Strategic Initiatives',
  'Project Governance Framework',
  'PMO/P3O Advisory',
  'Executive Capability Programme',
  'Other',
]

const contactMethods = ['Email', 'Phone', 'Video call', 'In person']

interface FormData {
  name: string
  jobTitle: string
  organisation: string
  email: string
  phone: string
  country: string
  areaOfInterest: string
  challenge: string
  preferredContact: string
}

const initialForm: FormData = {
  name: '',
  jobTitle: '',
  organisation: '',
  email: '',
  phone: '',
  country: '',
  areaOfInterest: '',
  challenge: '',
  preferredContact: '',
}

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.organisation.trim()) newErrors.organisation = 'Organisation is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Please enter a valid email'
    if (!form.areaOfInterest) newErrors.areaOfInterest = 'Please select an area of interest'
    if (!form.challenge.trim()) newErrors.challenge = 'Please describe your challenge'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setForm(initialForm)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <>
      <PageHero
        label="Contact"
        title="Start a conversation"
        subtitle="Tell us about your organisation and the delivery challenge you're facing. We will listen carefully and be honest about how we can help."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="bg-cream-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-14 lg:gap-16">

            {/* Contact info column */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-navy-900 mb-4">Get in touch</h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                We are a specialist consultancy and we take initial conversations seriously. There is no sales pressure and no commitment required — we will listen to your challenge and give you an honest view on how we can help.
              </p>

              <div className="flex flex-col gap-4 mb-8">
                <a
                  href="mailto:hello@meralconsulting.com"
                  className="flex items-center gap-3 text-navy-700 hover:text-gold-600 text-sm font-medium transition-colors"
                >
                  <div className="w-9 h-9 bg-navy-100 flex items-center justify-center">
                    <Mail size={15} className="text-navy-700" />
                  </div>
                  hello@meralconsulting.com
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-navy-700 hover:text-gold-600 text-sm font-medium transition-colors"
                >
                  <div className="w-9 h-9 bg-navy-100 flex items-center justify-center">
                    <Linkedin size={15} className="text-navy-700" />
                  </div>
                  Connect on LinkedIn
                </a>
              </div>

              <div className="bg-navy-900 p-6">
                <p className="text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">Our commitment</p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  We respond to all enquiries within two business days. Initial conversations are confidential and without obligation.
                </p>
              </div>

              {/* What to expect */}
              <div className="mt-6 bg-white border-l-4 border-gold-500 p-6">
                <p className="text-navy-900 font-semibold text-sm mb-3">What happens next</p>
                <ol className="flex flex-col gap-2.5">
                  {[
                    'We review your enquiry carefully',
                    'We respond within two business days',
                    'We arrange a conversation to understand your situation',
                    'We provide an honest assessment of how we can help',
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-slate-600 text-xs leading-relaxed">
                      <span className="w-5 h-5 bg-navy-900 text-gold-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-white p-10 text-center shadow-sm">
                  <div className="w-14 h-14 bg-teal-50 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={28} className="text-teal-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-3">Thank you for getting in touch</h3>
                  <p className="text-slate-600 text-base leading-relaxed max-w-md mx-auto">
                    We have received your enquiry and will respond within two business days. We look forward to learning more about your organisation's delivery challenge.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-white shadow-sm"
                  aria-label="Contact form"
                >
                  <div className="p-8 sm:p-10">
                    <h3 className="text-xl font-bold text-navy-900 mb-6">Your details</h3>

                    <div className="grid sm:grid-cols-2 gap-5 mb-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                          Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={handleChange}
                          className={`w-full border px-4 py-3 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-colors ${
                            errors.name ? 'border-red-400 bg-red-50' : 'border-cream-300 bg-cream-50 focus:border-gold-400'
                          }`}
                          placeholder="Your full name"
                          aria-required="true"
                          aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        {errors.name && <p id="name-error" className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>

                      {/* Job title */}
                      <div>
                        <label htmlFor="jobTitle" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                          Job Title
                        </label>
                        <input
                          id="jobTitle"
                          name="jobTitle"
                          type="text"
                          autoComplete="organization-title"
                          value={form.jobTitle}
                          onChange={handleChange}
                          className="w-full border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-400 transition-colors"
                          placeholder="Your job title"
                        />
                      </div>

                      {/* Organisation */}
                      <div>
                        <label htmlFor="organisation" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                          Organisation <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="organisation"
                          name="organisation"
                          type="text"
                          autoComplete="organization"
                          value={form.organisation}
                          onChange={handleChange}
                          className={`w-full border px-4 py-3 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-colors ${
                            errors.organisation ? 'border-red-400 bg-red-50' : 'border-cream-300 bg-cream-50 focus:border-gold-400'
                          }`}
                          placeholder="Your organisation"
                          aria-required="true"
                          aria-describedby={errors.organisation ? 'org-error' : undefined}
                        />
                        {errors.organisation && <p id="org-error" className="text-red-500 text-xs mt-1">{errors.organisation}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange}
                          className={`w-full border px-4 py-3 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-colors ${
                            errors.email ? 'border-red-400 bg-red-50' : 'border-cream-300 bg-cream-50 focus:border-gold-400'
                          }`}
                          placeholder="your@email.com"
                          aria-required="true"
                          aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && <p id="email-error" className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={handleChange}
                          className="w-full border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-400 transition-colors"
                          placeholder="+44 or international format"
                        />
                      </div>

                      {/* Country */}
                      <div>
                        <label htmlFor="country" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                          Country
                        </label>
                        <input
                          id="country"
                          name="country"
                          type="text"
                          autoComplete="country-name"
                          value={form.country}
                          onChange={handleChange}
                          className="w-full border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-400 transition-colors"
                          placeholder="Country"
                        />
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-cream-300 my-6" />
                    <h3 className="text-xl font-bold text-navy-900 mb-6">Your challenge</h3>

                    {/* Area of interest */}
                    <div className="mb-5">
                      <label htmlFor="areaOfInterest" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                        Area of Interest <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="areaOfInterest"
                        name="areaOfInterest"
                        value={form.areaOfInterest}
                        onChange={handleChange}
                        className={`w-full border px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-colors appearance-none cursor-pointer ${
                          errors.areaOfInterest ? 'border-red-400 bg-red-50' : 'border-cream-300 bg-cream-50 focus:border-gold-400'
                        }`}
                        aria-required="true"
                        aria-describedby={errors.areaOfInterest ? 'interest-error' : undefined}
                      >
                        <option value="">Select an area of interest…</option>
                        {areasOfInterest.map(a => (
                          <option key={a} value={a}>{a}</option>
                        ))}
                      </select>
                      {errors.areaOfInterest && <p id="interest-error" className="text-red-500 text-xs mt-1">{errors.areaOfInterest}</p>}
                    </div>

                    {/* Challenge */}
                    <div className="mb-5">
                      <label htmlFor="challenge" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                        Brief description of your challenge <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="challenge"
                        name="challenge"
                        rows={5}
                        value={form.challenge}
                        onChange={handleChange}
                        className={`w-full border px-4 py-3 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-colors resize-none ${
                          errors.challenge ? 'border-red-400 bg-red-50' : 'border-cream-300 bg-cream-50 focus:border-gold-400'
                        }`}
                        placeholder="Describe the delivery, governance or capability challenge your organisation is facing. There's no need to be formal — we just want to understand the situation."
                        aria-required="true"
                        aria-describedby={errors.challenge ? 'challenge-error' : undefined}
                      />
                      {errors.challenge && <p id="challenge-error" className="text-red-500 text-xs mt-1">{errors.challenge}</p>}
                    </div>

                    {/* Preferred contact method */}
                    <div className="mb-8">
                      <fieldset>
                        <legend className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">
                          Preferred contact method
                        </legend>
                        <div className="flex flex-wrap gap-3">
                          {contactMethods.map(method => (
                            <label key={method} className="flex items-center gap-2 cursor-pointer group">
                              <input
                                type="radio"
                                name="preferredContact"
                                value={method}
                                checked={form.preferredContact === method}
                                onChange={handleChange}
                                className="w-4 h-4 text-gold-500 border-cream-300 focus:ring-gold-500/50"
                              />
                              <span className="text-sm text-slate-600 group-hover:text-navy-700 transition-colors">{method}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="btn-primary w-full sm:w-auto justify-center text-base px-10 py-4"
                    >
                      Send your enquiry
                    </button>

                    <p className="text-slate-400 text-xs mt-4">
                      Your information is handled in strict confidence and will not be shared with third parties.
                    </p>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
