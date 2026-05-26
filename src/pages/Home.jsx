import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

import HeroSlider from '../components/HeroSlider'

const copy = {
  en: {
    metrics: [
      { value: '48+', label: 'Launched projects' },
      { value: '6 weeks', label: 'Average MVP timeline' },
      { value: '99%', label: 'Lighthouse target' },
    ],
    processEyebrow: 'Process',
    processTitle: 'From idea to polished product without unnecessary noise.',
    process: ['Discovery and strategy', 'UI system and prototype', 'React architecture', 'Motion and launch'],
    processText:
      'Every step is connected to business goals, visual quality, and the speed your product needs.',
    contactEyebrow: 'Project start',
    contactTitle: 'Ready to shape the next version of your website?',
    contactText:
      'Send a short note about the business, the page you need, or the result you want. We will turn it into a clear next step.',
    contactSteps: ['Share the goal', 'Pick the scope', 'Start the build'],
    contactButton: 'Email the studio',
  },
  ka: {
    metrics: [
      { value: '48+', label: 'გაშვებული პროექტი' },
      { value: '6 კვირა', label: 'საშუალო MVP ვადა' },
      { value: '99%', label: 'Lighthouse მიზანი' },
    ],
    processEyebrow: 'პროცესი',
    processTitle: 'იდეიდან გამართულ პროდუქტამდე, ზედმეტი ხმაურის გარეშე.',
    process: ['კვლევა და სტრატეგია', 'UI სისტემა და პროტოტიპი', 'React არქიტექტურა', 'ანიმაცია და გაშვება'],
    processText:
      'ყოველი ნაბიჯი ზუსტად არის დაკავშირებული ბიზნეს მიზანთან, ვიზუალურ ხარისხთან და სიჩქარესთან.',
    contactEyebrow: 'პროექტის დაწყება',
    contactTitle: 'მზად ხარ ვებგვერდის შემდეგი ვერსიის დასაწყებად?',
    contactText:
      'მოგვწერე მოკლედ ბიზნესზე, საჭირო გვერდზე ან შედეგზე, რომლის მიღწევაც გინდა. ამას მკაფიო შემდეგ ნაბიჯად გადავაქცევთ.',
    contactSteps: ['მიზნის გაზიარება', 'მასშტაბის შერჩევა', 'აწყობის დაწყება'],
    contactButton: 'მოგვწერე',
  },
}

function Home({ language }) {
  const content = copy[language]

  useGSAP(() => {
    const revealGroup = (trigger, targets, from, to = {}) => {
      gsap.fromTo(targets, from, {
        ...to,
        duration: to.duration ?? 0.75,
        ease: 'power3.out',
        stagger: to.stagger ?? 0.09,
        clearProps: 'transform,opacity,visibility,filter,clipPath',
        scrollTrigger: {
          trigger,
          start: 'top 82%',
          once: true,
        },
      })
    }

    revealGroup(
      '.home-metrics',
      '.home-metric-card',
      { y: 38, autoAlpha: 0, scale: 0.92, rotateX: -12, filter: 'blur(10px)' },
      { y: 0, autoAlpha: 1, scale: 1, rotateX: 0, filter: 'blur(0px)' },
    )

    gsap.utils.toArray('.home-section-reveal').forEach((section) => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      })

      timeline
        .fromTo(
          section.querySelectorAll('.home-copy-reveal > *'),
          { y: 30, autoAlpha: 0, filter: 'blur(10px)' },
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
          section.querySelectorAll('.home-card-reveal'),
          { y: 42, autoAlpha: 0, scale: 0.94, rotateX: -10 },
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
          '-=0.25',
        )
    })
  }, [language])

  return (
    <>
      <HeroSlider language={language} />

      <section className="home-metrics bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3">
          {content.metrics.map((metric) => (
            <div
              key={metric.label}
              className="home-metric-card rounded-lg border border-slate-200 bg-slate-50 p-6"
            >
              <strong className="block text-3xl font-semibold text-slate-950">{metric.value}</strong>
              <span className="mt-2 block text-sm text-slate-500">{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="process" className="home-section-reveal bg-slate-50 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="home-copy-reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
              {content.processEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
              {content.processTitle}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {content.process.map((item, index) => (
              <div key={item} className="home-card-reveal rounded-lg border border-slate-200 bg-white p-6">
                <span className="text-sm font-semibold text-cyan-700">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">{item}</h3>
                <p className="mt-3 leading-7 text-slate-600">{content.processText}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="home-section-reveal bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="home-copy-reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
              {content.contactEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
              {content.contactTitle}
            </h2>
            <p className="mt-5 leading-8 text-slate-600">{content.contactText}</p>
            <a
              href="mailto:hello@lumastudio.dev"
              className="mt-6 inline-flex rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-900"
            >
              {content.contactButton}
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {content.contactSteps.map((item, index) => (
              <div key={item} className="home-card-reveal rounded-lg border border-slate-200 bg-slate-50 p-6">
                <span className="text-sm font-semibold text-cyan-700">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
