import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/home' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Package', to: '/packages' },
  { label: 'Contact', to: '/contact' },
  { label: 'Login', to: '/login' },
]

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `transition text-sm font-medium ${
      isActive ? 'text-accent' : 'text-white/70 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b  bg-gradient-to-b from-black/90  backdrop-blur-lg gap-20 bg-cyan-500 " >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

      <Link to="/home" className="flex items-center gap-3">
  <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center overflow-hidden">
    <img src="https://image2url.com/images/1765605529285-33771fe9-cd34-4e39-b0c1-ff618c97aa26.png" alt="AaRaN Events Logo" className="h-full w-full object-contain bg-blue-200"
    />
  </div>

  <div>
    <p className="text-lg font-semibold tracking-wide">AaRaN Events</p>
    <p className="text-xs text-white/70">Crafting curated moments</p>
  </div>
</Link>


        <nav className="hidden gap-6 md:flex">
          {links.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="primary-btn hidden text-sm md:inline-flex">
          Book Event
        </Link>

        <button
          className="text-white/80 md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden border-t   px-6 py-4 space-y-3">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="primary-btn mt-3 inline-flex w-full justify-center"
            onClick={() => setIsOpen(false)}
          >
            Book Event
          </Link>
          
        </div>
      )}
    
    </header>
    
    
  )
}

export default NavBar




