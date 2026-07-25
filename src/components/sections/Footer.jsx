import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Find a Vet', href: './clinics' },
    { label: 'Pet Hostels', href: '/hostels' },
    { label: 'Cataurants', href: '/cataurants' },
    { label: 'Pet Grooming', href: '/grooming' },
  ],
  community: [
    { label: 'Social Feed', href: '/feed' },
    { label: 'Export Blogs', href: './blogs' },
    { label: 'Pet Events', href: '/events' },
    { label: 'Pet Adoptions', href: '/adoption' },
  ],
  about: [
    { label: 'Our Story', href: '/about' },
    { label: 'Terms of Use', href: '/terms' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
  ]
}

export function Footer() {
  return (
    <footer className="bg-surface-container border-t border-outline-variant/40">
      {/* Main Footer Grid */}
      <div className="container-kindred py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4" aria-label="Paw Prints">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-natural">
                <span className="text-white text-lg">🐾</span>
              </div>
              <span className="font-display font-bold text-lg text-on-surface">
                Paw <span className="text-primary">Prints</span>
              </span>
            </Link>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-5 max-w-[220px]">
              Where every whisker, paw, and purr matters — your all-in-one community
              for expert vet care, pet dining, hostels, and heartfelt stories.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Heart, label: 'Like us', href: '#' },
                { Icon: MessageCircle, label: 'Chat', href: '#' },
                { Icon: Share2, label: 'Share', href: '#' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center
                             text-on-surface-variant hover:text-secondary hover:border-secondary 
                             transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {/* Link Columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="font-display font-semibold text-sm text-on-surface mb-4 tracking-wide uppercase">
                {section}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {links.map(link => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-outline-variant/40 py-5">
        <div className="container-kindred flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-on-surface-variant text-center sm:text-left">
            © {new Date().getFullYear()} Paw Prints. All rights reserved.
          </p>
          <p className="text-xs text-on-surface-variant">
            Made with <span className="text-secondary">♥</span> for pet parents everywhere!
          </p>
        </div>
      </div>
    </footer >
  )
}