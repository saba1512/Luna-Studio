import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

import heroVisual from '../assets/hero-studio.png'

const copy = {
  en: {
    eyebrow: 'Modern web studio',
    title: 'We build clean, fast, and persuasive web experiences.',
    text: 'We combine thoughtful design, React architecture, and subtle GSAP motion so your site feels polished today and easy to evolve tomorrow.',
    primary: 'Start a project',
    secondary: 'See process',
    alt: 'Modern web design workspace',
    highlights: ['UI systems', 'React development', 'GSAP motion', 'SEO-ready structure'],
    stats: [
      { value: '01', label: 'Research' },
      { value: '02', label: 'Design' },
      { value: '03', label: 'Launch' },
    ],
  },
  ka: {
    eyebrow: 'თანამედროვე ვებ სტუდია',
    title: 'ვქმნით ნათელ, სწრაფ და დამაჯერებელ ვებ გამოცდილებებს.',
    text: 'დიზაინს, React არქიტექტურას და ნაზ GSAP მოძრაობას ვაერთიანებთ ისე, რომ გვერდი პროფესიონალურად გამოიყურებოდეს და მარტივად ვითარდებოდეს.',
    primary: 'დაიწყე პროექტი',
    secondary: 'ნახე პროცესი',
    alt: 'თანამედროვე ვებ დიზაინის სამუშაო სივრცე',
    highlights: ['UI სისტემა', 'React დეველოპმენტი', 'GSAP მოძრაობა', 'SEO-ready სტრუქტურა'],
    stats: [
      { value: '01', label: 'კვლევა' },
      { value: '02', label: 'დიზაინი' },
      { value: '03', label: 'გაშვება' },
    ],
  },
}

function HeroSlider({ language }) {
  const content = copy[language]

  useGSAP(() => {
    const timeline = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: {
        trigger: '.hero-shell',
        start: 'top 78%',
        once: true,
      },
    })

    timeline
      .fromTo(
        '.hero-copy > *',
        { y: 34, autoAlpha: 0, filter: 'blur(10px)' },
        {
          y: 0,
          autoAlpha: 1,
          filter: 'blur(0px)',
          duration: 0.75,
          stagger: 0.08,
          clearProps: 'transform,opacity,visibility,filter',
        },
      )
      .fromTo(
        '.hero-image-card',
        { y: 42, autoAlpha: 0, scale: 0.94, rotate: -1.5, filter: 'blur(12px)' },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          rotate: 0,
          filter: 'blur(0px)',
          duration: 0.85,
          clearProps: 'transform,opacity,visibility,filter',
        },
        '-=0.45',
      )
      .fromTo(
        '.hero-chip',
        { y: 16, autoAlpha: 0, scale: 0.9 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          clearProps: 'transform,opacity,visibility',
        },
        '-=0.35',
      )
  }, [language])

  return (
    <section className="hero-shell relative overflow-hidden bg-slate-50 pt-32">
      <div className="mx-auto grid min-h-[560px] max-w-6xl items-center gap-12 px-4 pb-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="hero-copy max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
            {content.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            {content.text}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="rounded-md bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-cyan-900"
            >
              {content.primary}
            </a>
            <a
              href="#process"
              className="rounded-md border border-slate-300 bg-white/70 px-5 py-3 text-center text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-700 hover:text-cyan-800"
            >
              {content.secondary}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {content.highlights.map((item) => (
              <span
                key={item}
                className="hero-chip rounded-md border border-slate-200 bg-white/75 px-3 py-2 text-sm font-medium text-slate-600 shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-image-card relative">
          <div className="absolute -inset-3 rounded-lg border border-white/80 bg-white/60 shadow-2xl shadow-slate-200/80 backdrop-blur" />
          <img
            src={heroVisual}
            alt={content.alt}
            className="relative z-10 aspect-[4/3] w-full rounded-lg object-cover"
          />
          <div className="absolute bottom-5 left-5 right-5 z-20 grid grid-cols-3 overflow-hidden rounded-lg border border-white/70 bg-white/75 shadow-xl shadow-slate-900/10 backdrop-blur">
            {content.stats.map((stat) => (
              <div key={stat.label} className="border-r border-slate-200 p-4 last:border-r-0">
                <strong className="block text-sm font-semibold text-slate-950">{stat.value}</strong>
                <span className="mt-1 block text-xs font-medium text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSlider
