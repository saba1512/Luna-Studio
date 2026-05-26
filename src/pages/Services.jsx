import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Link } from 'react-router-dom'

const copy = {
  en: {
    eyebrow: 'Services',
    title: 'Modern websites that look sharp and work hard.',
    text: 'Choose a focused engagement or combine services into one complete build. Every package is designed around clarity, speed, and maintainable React code.',
    includedTitle: 'What every project includes',
    included: ['Responsive layouts', 'Clean component structure', 'Performance-minded build', 'Launch-ready polish'],
    services: [
      {
        title: 'Website Design',
        text: 'A clean visual direction, page structure, and UI system built around your brand and conversion goals.',
        items: ['Landing page direction', 'Responsive sections', 'Typography and color system'],
      },
      {
        title: 'React Development',
        text: 'Production-ready frontend implementation with React Router, Tailwind styling, and reusable components.',
        items: ['Component architecture', 'Page routing', 'Reusable UI patterns'],
      },
      {
        title: 'Motion and Polish',
        text: 'Subtle GSAP animations and micro-interactions that make the interface feel premium without getting noisy.',
        items: ['Fade and slide reveals', 'Interaction states', 'Final UI refinement'],
      },
    ],
    workflowEyebrow: 'Workflow',
    workflowTitle: 'A simple path from first brief to launch.',
    workflow: [
      { title: 'Brief', text: 'We define the goal, audience, pages, and visual direction.' },
      { title: 'Build', text: 'Design and React implementation move together so the site stays practical.' },
      { title: 'Refine', text: 'We polish spacing, motion, responsive behavior, and launch details.' },
    ],
    ctaTitle: 'Have a project in mind?',
    ctaText:
      'Send the goal, rough idea, or current website. We will shape it into a clear plan and a polished web experience.',
    ctaMetaTitle: 'Next step',
    ctaMetaText: 'Share a few notes and we will reply with a practical direction for your build.',
    cta: 'Contact us',
  },
  ka: {
    eyebrow: 'სერვისები',
    title: 'თანამედროვე ვებგვერდები, რომლებიც კარგად გამოიყურება და სწორად მუშაობს.',
    text: 'აირჩიე ცალკე მიმართულება ან გააერთიანე სერვისები სრულ ვებ პროექტად. თითოეული პაკეტი აგებულია სისუფთავეზე, სიჩქარეზე და გამართულ React კოდზე.',
    includedTitle: 'რას მოიცავს ყველა პროექტი',
    included: ['Responsive ლეიაუთები', 'სუფთა კომპონენტები', 'სიჩქარეზე ფიქრი', 'გაშვებისთვის მზად polish'],
    services: [
      {
        title: 'ვებგვერდის დიზაინი',
        text: 'მკაფიო ვიზუალური მიმართულება, გვერდის სტრუქტურა და UI სისტემა, რომელიც ბრენდსა და კონვერსიის მიზნებს ერგება.',
        items: ['Landing page მიმართულება', 'Responsive სექციები', 'ტიპოგრაფია და ფერები'],
      },
      {
        title: 'React დეველოპმენტი',
        text: 'Production-ready frontend React Router-ით, Tailwind სტილებით და ხელახლა გამოყენებადი კომპონენტებით.',
        items: ['კომპონენტების არქიტექტურა', 'გვერდების routing', 'Reusable UI pattern-ები'],
      },
      {
        title: 'მოძრაობა და polish',
        text: 'ნაზი GSAP ანიმაციები და მიკროინტერაქციები, რომლებიც ინტერფეისს პრემიუმ შეგრძნებას აძლევს ზედმეტი ხმაურის გარეშე.',
        items: ['Fade და slide reveal-ები', 'Interaction state-ები', 'საბოლოო UI დახვეწა'],
      },
    ],
    workflowEyebrow: 'სამუშაო გზა',
    workflowTitle: 'მარტივი გზა პირველი ბრიფიდან გაშვებამდე.',
    workflow: [
      { title: 'ბრიფი', text: 'ვაზუსტებთ მიზანს, აუდიტორიას, გვერდებს და ვიზუალურ მიმართულებას.' },
      { title: 'აწყობა', text: 'დიზაინი და React იმპლემენტაცია ერთად მიდის, რომ საიტი პრაქტიკული დარჩეს.' },
      { title: 'დახვეწა', text: 'ვამუშავებთ spacing-ს, მოძრაობას, responsive ქცევას და გაშვების დეტალებს.' },
    ],
    ctaTitle: 'გაქვს პროექტის იდეა?',
    ctaText:
      'გამოგვიგზავნე მიზანი, საწყისი იდეა ან არსებული ვებგვერდი. ერთად გადავაქცევთ მკაფიო გეგმად და დახვეწილ ვებ გამოცდილებად.',
    ctaMetaTitle: 'შემდეგი ნაბიჯი',
    ctaMetaText: 'მოგვწერე მოკლე აღწერა და დაგიბრუნებთ პრაქტიკულ მიმართულებას პროექტისთვის.',
    cta: 'დაგვიკავშირდი',
  },
}

function Services({ language }) {
  const content = copy[language]

  useGSAP(() => {
    gsap.utils.toArray('.service-section-reveal').forEach((section) => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })

      timeline
        .fromTo(
          section.querySelectorAll('.service-copy-reveal > *'),
          { y: 32, autoAlpha: 0, filter: 'blur(10px)' },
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
          section.querySelectorAll('.service-card-reveal'),
          { y: 44, autoAlpha: 0, scale: 0.93, rotateX: -10 },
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
    })
  }, [language])

  return (
    <main className="bg-slate-50 pt-32">
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="service-section-reveal grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="service-copy-reveal max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
              {content.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {content.title}
            </h1>
            <p className="mt-5 leading-8 text-slate-600">{content.text}</p>
          </div>

          <div className="service-card-reveal rounded-lg border border-white bg-white/75 p-6 shadow-xl shadow-slate-200/70 backdrop-blur">
            <h2 className="text-2xl font-semibold text-slate-950">{content.includedTitle}</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {content.included.map((item, index) => (
                <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <span className="text-sm font-semibold text-cyan-700">0{index + 1}</span>
                  <p className="mt-2 text-sm font-medium text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="service-section-reveal mt-8 grid gap-5 md:grid-cols-3">
          {content.services.map((service) => (
            <article
              key={service.title}
              className="service-card-reveal rounded-lg border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200"
            >
              <h2 className="text-xl font-semibold text-slate-950">{service.title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{service.text}</p>
              <div className="mt-6 border-t border-slate-200 pt-6">
                {service.items.map((item) => (
                  <p key={item} className="mt-3 text-sm font-medium text-slate-600">
                    {item}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="service-section-reveal service-card-reveal mt-12 rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="service-copy-reveal">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                {content.workflowEyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950">{content.workflowTitle}</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {content.workflow.map((item, index) => (
                <div key={item.title} className="service-card-reveal rounded-lg border border-slate-200 bg-slate-50 p-6">
                  <span className="text-sm font-semibold text-cyan-700">0{index + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          id="contact"
          className="service-section-reveal service-card-reveal mt-12 rounded-lg border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/70"
        >
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="service-copy-reveal">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                Luma Studio
              </p>
              <h2 className="mt-4 text-2xl font-semibold text-slate-950">{content.ctaTitle}</h2>
              <p className="mt-3 leading-7 text-slate-600">{content.ctaText}</p>
            </div>

            <div className="service-card-reveal rounded-lg border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-cyan-700">{content.ctaMetaTitle}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{content.ctaMetaText}</p>
              <div className="mt-6 border-t border-slate-200 pt-6">
                <Link
                  to="/contact"
                  className="inline-flex rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-900"
                >
                  {content.cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Services
