import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, Phone } from 'lucide-react';
import { SidebarMenu } from '../ui/SidebarMenu';

const navLinks = [
  { label: 'Feed', href: '/feed' },
  { label: 'Blogs', href: './blogs' },
  // { label: 'Cataurant', href: './cataurant' },
  { label: 'Clinics', href: './clinics' },
  { label: 'About', href: './about' },
  // { label: 'Contact', href: './contact' },
]

export default function Navbar() {
  const [srcolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
}
useEffect(() => {
  const handleScroll = () => setIsScrolled(window.scrollY > 20);
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

useEffect(() => {
  setMenuOpen(false)
}, [pathname])
useEffect(() => {
  const handleLinkClick = () => setMenuOpen(false);
  document.addEventListener('click', handleLinkClick)
  return () => document.removeEventListener('click', handleLinkClick);
}, [pathname])

return (
  <header
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'glass-nav shadow-navbar py-3' : 'bg-transparent py-4'}`}
  >
    <div className="container-kindred flex items-center justify-between gap-6">
      {/* ── Logo ── */}
      <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="Kindred Vet Home">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-natural">
          <span className="text-white text-lg">🐾</span>
        </div>
        <span className="font-display font-700 text-lg text-on-surface tracking-tight">
          Kindred <span className="text-primary">Vet</span>
        </span>
      </Link>

      {/* ── Desktop Nav ── */}
      <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
        {navLinks.map(link => (
          <Link
            key={link.href}
            to={link.href}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150
                ${pathname === link.href
                ? 'text-primary bg-primary/10 font-semibold'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-high'
              }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* ── Desktop Actions ── */}
      <div className="hidden md:flex items-center gap-3">
        {/* Emergency */}
        <a
          href="tel:+911800KINDRED"
          className="flex items-center gap-1.5 text-xs font-semibold text-error
                       bg-error-container/60 px-3 py-1.5 rounded-full
                       hover:bg-error-container transition-colors"
          aria-label="Emergency call"
        >
          <Phone size={12} strokeWidth={2.5} />
          Emergency
        </a>
        {/* Sign In */}
        <Link
          to="/login"
          className="btn btn-ghost text-sm px-4 py-2"
        >
          Sign In
        </Link>

        {/* Book Appointment — Terracotta CTA */}
        <Link
          to="/clinics"
          className="btn btn-secondary text-sm px-5 py-2.5"
        >
          Book Appointment
        </Link>
      </div>
      {/* ── Mobile Menu Toggle ── */}
      <button
        className="md:hidden p-2 rounded-md text-on-surface-variant hover:bg-surface-high transition-colors"
        onClick={() => setMenuOpen(prev => !prev)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </div>            
    {navLinks.map(link => (
          <Link
          key={link.href}
          to={link.href}
          className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors
          ${pathname === link.href
            ? 'text-primary bg-primary/10 font-semibold'
            : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-high'
          }`}
          >
          {link.label}
          </Link>
        ))}
        </nav>
          <div className="flex flex-col gap-2 pt-3 border-t border-outline-variant/30">
            <Link to="/login" className="btn btn-ghost text-sm w-full justify-center">
              Sign In
            </Link>
            <Link to="/clinics" className="btn btn-secondary text-sm w-full justify-center">
              Book Appointment
            </Link>
          </div>
        </div >
      );
    }
    </header >
)}