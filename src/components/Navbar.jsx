import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = {
  en: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ],
  ka: [
    { label: 'მთავარი', path: '/' },
    { label: 'ჩვენ შესახებ', path: '/about' },
    { label: 'სერვისები', path: '/services' },
    { label: 'კონტაქტი', path: '/contact' },
  ],
}

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'ka', label: 'KA' },
]

function Navbar({ language, onLanguageChange }) {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <nav className="mx-auto max-w-6xl rounded-lg border border-white/70 bg-white/65 px-4 py-3 shadow-lg shadow-slate-200/50 backdrop-blur-xl">
        <div className="navbar-row">
        <NavLink to="/" onClick={closeMenu} className="text-base font-semibold tracking-wide text-slate-950">
          Luma Studio
        </NavLink>

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className={`mobile-menu-button rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-950 shadow-sm ${isOpen ? 'is-open' : ''}`}
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>

          <div className="desktop-nav items-center justify-center gap-1 rounded-lg bg-slate-100/70 p-1">
          {navItems[language].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                [
                  'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="flex gap-1">
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => onLanguageChange(item.code)}
                className={[
                  'rounded-md px-3 py-2 text-sm font-semibold transition',
                  language === item.code
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950',
                ].join(' ')}
              >
                {item.label}
              </button>
            ))}
          </div>
          </div>
        </div>

        {isOpen && (
          <div className="mobile-nav-panel mt-4 grid gap-2 border-t border-slate-200 pt-4">
            {navItems[language].map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  [
                    'rounded-md px-3 py-3 text-sm font-medium transition',
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'bg-slate-100/70 text-slate-600 hover:text-slate-950',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-2">
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    onLanguageChange(item.code)
                    closeMenu()
                  }}
                  className={[
                    'rounded-md px-3 py-3 text-sm font-semibold transition',
                    language === item.code
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'bg-slate-100/70 text-slate-600 hover:text-slate-950',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
