import { NavLink } from 'react-router-dom'

const copy = {
  en: {
    tagline: 'Design-led React websites with clean structure, soft motion, and launch-ready polish.',
    pages: 'Pages',
    contact: 'Contact',
    rights: 'All rights reserved.',
    nav: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Services', path: '/services' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  ka: {
    tagline: 'დიზაინზე დაფუძნებული React ვებგვერდები სუფთა სტრუქტურით, ნაზი მოძრაობით და გაშვებისთვის მზად polish-ით.',
    pages: 'გვერდები',
    contact: 'კონტაქტი',
    rights: 'ყველა უფლება დაცულია.',
    nav: [
      { label: 'მთავარი', path: '/' },
      { label: 'ჩვენ შესახებ', path: '/about' },
      { label: 'სერვისები', path: '/services' },
      { label: 'კონტაქტი', path: '/contact' },
    ],
  },
}

function Footer({ language }) {
  const content = copy[language]
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 rounded-lg border border-slate-200 bg-slate-50 p-8 shadow-sm sm:grid-cols-3">
          <div>
            <p className="text-xl font-semibold text-slate-950">Luma Studio</p>
            <p className="mt-4 leading-7 text-slate-600">{content.tagline}</p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
              {content.pages}
            </p>
            <div className="mt-4 grid gap-3">
              {content.nav.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={scrollToTop}
                  className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
              {content.contact}
            </p>
            <div className="mt-4 grid gap-3 text-sm font-medium text-slate-600">
              <a className="transition hover:text-slate-950" href="mailto:hello@lumastudio.dev">
                hello@lumastudio.dev
              </a>
              <a className="transition hover:text-slate-950" href="tel:+995555000000">
                +995 555 00 00 00
              </a>
              <p>Tbilisi, Georgia</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Luma Studio. {content.rights}</p>
          <p>React • Tailwind • GSAP</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
