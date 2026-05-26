import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const copy = {
  en: {
    eyebrow: 'About us',
    title: 'We create web experiences where aesthetics and function work together.',
    text: 'Luma Studio brings together design, frontend engineering, and product thinking. Our goal is simple, fast, and visually reliable websites that guide users naturally toward the next action.',
    focusTitle: 'Focus',
    focusText: 'Strategic UI, accessibility, speed, and responsive behavior that holds up across devices.',
    styleTitle: 'Style',
    styleText: 'Light colors, soft contrast, clean typography, and measured motion.',
    principlesEyebrow: 'Principles',
    principlesTitle: 'The details we protect in every build.',
    principles: [
      {
        title: 'Useful first',
        text: 'Every section needs a job: clarify the offer, build trust, or move the visitor forward.',
      },
      {
        title: 'Calm interface',
        text: 'We keep the visual system refined, readable, and easy to scan on every screen size.',
      },
      {
        title: 'Built to grow',
        text: 'Components are structured so future pages, content, and features can be added cleanly.',
      },
    ],
  },
  ka: {
    eyebrow: 'ჩვენ შესახებ',
    title: 'ვქმნით ვებ გამოცდილებებს, სადაც ესთეტიკა და ფუნქცია ერთად მუშაობს.',
    text: 'Luma Studio აერთიანებს დიზაინს, ფრონტენდ ინჟინერიას და პროდუქტის ხედვას. ჩვენი მიზანია მარტივი, სწრაფი და ვიზუალურად სანდო ვებგვერდები, რომლებიც მომხმარებელს ბუნებრივად მიჰყავს შემდეგ მოქმედებამდე.',
    focusTitle: 'ფოკუსი',
    focusText: 'სტრატეგიული UI, ხელმისაწვდომობა, სიჩქარე და გამართული responsive ქცევა.',
    styleTitle: 'სტილი',
    styleText: 'ღია ფერები, რბილი კონტრასტი, სუფთა ტიპოგრაფია და გაზომილი მოძრაობა.',
    principlesEyebrow: 'პრინციპები',
    principlesTitle: 'დეტალები, რომლებსაც ყველა პროექტში ვიცავთ.',
    principles: [
      {
        title: 'ჯერ სარგებლიანობა',
        text: 'ყოველ სექციას უნდა ჰქონდეს როლი: შეთავაზების ახსნა, ნდობის შექმნა ან შემდეგ ნაბიჯამდე მიყვანა.',
      },
      {
        title: 'მშვიდი ინტერფეისი',
        text: 'ვიზუალურ სისტემას ვტოვებთ დახვეწილს, წაკითხვადს და მარტივად დასასკანერს ყველა ეკრანზე.',
      },
      {
        title: 'ზრდისთვის მზად',
        text: 'კომპონენტები ისე ეწყობა, რომ ახალი გვერდები, კონტენტი და ფუნქციები სუფთად დაემატოს.',
      },
    ],
  },
}

function About({ language }) {
  const content = copy[language]

  useGSAP(() => {
    gsap.utils.toArray('.about-section-reveal').forEach((section) => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })

      timeline
        .fromTo(
          section.querySelectorAll('.about-copy-reveal > *'),
          { y: 34, autoAlpha: 0, filter: 'blur(10px)' },
          {
            y: 0,
            autoAlpha: 1,
            filter: 'blur(0px)',
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility,filter',
          },
        )
        .fromTo(
          section.querySelectorAll('.about-card-reveal'),
          { y: 40, autoAlpha: 0, scale: 0.94, rotateX: -10 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.25',
        )
    })
  }, [language])

  return (
    <main className="bg-slate-50 pt-32">
      <section className="about-section-reveal mx-auto grid max-w-6xl gap-10 px-4 pb-20 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="about-copy-reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
            {content.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            {content.title}
          </h1>
        </div>

        <div className="about-card-reveal rounded-lg border border-white bg-white/75 p-8 shadow-xl shadow-slate-200/70 backdrop-blur">
          <p className="leading-8 text-slate-600">{content.text}</p>
          <div className="mt-8 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">{content.focusTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{content.focusText}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-950">{content.styleTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{content.styleText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section-reveal bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="about-copy-reveal max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
              {content.principlesEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
              {content.principlesTitle}
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {content.principles.map((item, index) => (
              <article
                key={item.title}
                className="about-card-reveal rounded-lg border border-slate-200 bg-slate-50 p-7"
              >
                <span className="text-sm font-semibold text-cyan-700">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default About
