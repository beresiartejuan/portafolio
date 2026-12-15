import React from 'react';
import { Menu, X } from 'lucide-react';
import { links } from '@/lib/links';

const navLinks = [
  { href: '#projects', label: 'Proyectos' },
  { href: '#experience', label: 'Experiencia' },
  { href: '#about', label: 'Sobre mí' },
  { href: '#contact', label: 'Contacto' },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 w-full bg-background/90 backdrop-blur z-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <a href="#hero" className="text-sm font-medium tracking-tight text-foreground">
            Juan Beresiarte
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={links.cv}
              download="cv_juan_beresiarte.pdf"
              className="text-sm text-primary hover:text-primary/80 transition-colors"
            >
              CV
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden text-muted-foreground hover:text-foreground"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border animate-fade-in">
          <nav className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2 text-sm text-muted-foreground hover:text-foreground"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <a
              href={links.cv}
              download="cv_juan_beresiarte.pdf"
              className="block py-2 text-sm text-primary"
              onClick={closeMenu}
            >
              Descargar CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
