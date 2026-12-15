import { Mail, MapPin, Linkedin, Github, FileText } from 'lucide-react';
import Reveal from './Reveal';
import ContactForm from './ContactForm';
import { links } from '@/lib/links';

const contactLinks = [
  { href: `mailto:${links.email}`, icon: Mail, label: links.email, external: false },
  { href: links.linkedin, icon: Linkedin, label: 'LinkedIn', external: true },
  { href: links.github, icon: Github, label: 'GitHub', external: true },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading">¡Hablemos!</h2>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24">
            <div className="space-y-8">
              <p className="text-foreground/85 leading-relaxed text-lg">
                Estoy buscando empleo como desarrollador. Si tenés una oportunidad o querés charlar
                sobre tecnología, escribime.
              </p>

              <ul className="space-y-3">
                {contactLinks.map(({ href, icon: Icon, label, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors"
                    >
                      <Icon size={18} className="text-muted-foreground" />
                      <span className="text-[15px]">{label}</span>
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-3 text-foreground/80">
                  <MapPin size={18} className="text-muted-foreground" />
                  <span className="text-[15px]">Mendoza, Argentina</span>
                </li>
              </ul>

              <a
                href={links.cv}
                download="cv_juan_beresiarte.pdf"
                className="secondary-button inline-flex items-center gap-2"
              >
                <FileText size={16} />
                Descargar CV
              </a>
            </div>

            <div>
              <ContactForm showSubject={true} formspreeKey="xyzeqker" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
