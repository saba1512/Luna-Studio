import { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const initialForm = {
  name: '',
  email: '',
  service: '',
  message: '',
}

const copy = {
  en: {
    eyebrow: 'Contact',
    title: 'Tell us what you want to build.',
    text: 'Fill out the form and we will get back with a clear next step. This demo form confirms the submission instantly.',
    infoTitle: 'Project notes',
    info: ['Typical reply: within one business day', 'Best for: websites, landing pages, React builds', 'Location: Tbilisi, Georgia'],
    labels: {
      name: 'Name',
      email: 'Email',
      service: 'Service',
      message: 'Message',
    },
    placeholders: {
      name: 'Your name',
      email: 'you@example.com',
      service: 'Choose a service',
      message: 'Tell us about the goal, timeline, and pages you need.',
    },
    options: ['Website design', 'React development', 'Motion and polish', 'Full website build'],
    submit: 'Send message',
    successTitle: 'Message sent successfully.',
    successText: 'Thanks. We received your request and will reply soon.',
  },
  ka: {
    eyebrow: 'კონტაქტი',
    title: 'მოგვიყევი, რის აწყობა გინდა.',
    text: 'შეავსე ფორმა და დაგიბრუნდებით მკაფიო შემდეგი ნაბიჯით. ეს demo ფორმა გაგზავნას მაშინვე ადასტურებს.',
    infoTitle: 'პროექტის დეტალები',
    info: ['პასუხი: ჩვეულებრივ ერთ სამუშაო დღეში', 'საუკეთესოა: ვებგვერდები, landing page-ები, React პროექტები', 'ლოკაცია: თბილისი, საქართველო'],
    labels: {
      name: 'სახელი',
      email: 'ელფოსტა',
      service: 'სერვისი',
      message: 'შეტყობინება',
    },
    placeholders: {
      name: 'შენი სახელი',
      email: 'you@example.com',
      service: 'აირჩიე სერვისი',
      message: 'მოგვწერე მიზანი, ვადა და საჭირო გვერდები.',
    },
    options: ['ვებ დიზაინი', 'React დეველოპმენტი', 'მოძრაობა და polish', 'სრული ვებგვერდი'],
    submit: 'გაგზავნა',
    successTitle: 'შეტყობინება წარმატებით გაიგზავნა.',
    successText: 'მადლობა. მივიღეთ შენი მოთხოვნა და მალე დაგიკავშირდებით.',
  },
}

function Contact({ language }) {
  const content = copy[language]
  const [form, setForm] = useState(initialForm)
  const [isSent, setIsSent] = useState(false)

  useGSAP(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.contact-section-reveal',
        start: 'top 80%',
        once: true,
      },
    })

    timeline
      .fromTo(
        '.contact-copy-reveal > *',
        { y: 34, autoAlpha: 0, filter: 'blur(10px)' },
        {
          y: 0,
          autoAlpha: 1,
          filter: 'blur(0px)',
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility,filter',
        },
      )
      .fromTo(
        '.contact-card-reveal',
        { y: 44, autoAlpha: 0, scale: 0.94, rotateX: -10 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          rotateX: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
        '-=0.22',
      )
  }, [language])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSent(true)
    setForm(initialForm)
  }

  return (
    <main className="bg-slate-50 pt-32">
      {isSent && (
        <div className="success-toast rounded-lg border border-cyan-100 bg-cyan-50 p-4 shadow-xl shadow-slate-200/70">
          <h2 className="text-lg font-semibold text-slate-950">{content.successTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{content.successText}</p>
        </div>
      )}

      <section className="contact-section-reveal mx-auto grid max-w-6xl gap-10 px-4 pb-20 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="contact-copy-reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
            {content.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-5 leading-8 text-slate-600">{content.text}</p>

          <div className="contact-card-reveal mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">{content.infoTitle}</h2>
            <div className="mt-4 grid gap-3">
              {content.info.map((item) => (
                <p key={item} className="text-sm leading-6 text-slate-600">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-card-reveal rounded-lg border border-white bg-white/75 p-8 shadow-xl shadow-slate-200/70 backdrop-blur">
          {isSent && (
            <div className="contact-success rounded-lg border border-cyan-100 bg-cyan-50 p-4">
              <h2 className="text-lg font-semibold text-slate-950">{content.successTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{content.successText}</p>
            </div>
          )}

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              {content.labels.name}
              <input
                required
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder={content.placeholders.name}
                className="w-full rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              {content.labels.email}
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder={content.placeholders.email}
                className="w-full rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              {content.labels.service}
              <select
                required
                name="service"
                value={form.service}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
              >
                <option value="">{content.placeholders.service}</option>
                {content.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              {content.labels.message}
              <textarea
                required
                rows="5"
                name="message"
                value={form.message}
                onChange={updateField}
                placeholder={content.placeholders.message}
                className="w-full rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
              />
            </label>

            <button
              type="submit"
              className="inline-flex rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-900"
            >
              {content.submit}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Contact
