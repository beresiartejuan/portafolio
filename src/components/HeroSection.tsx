import { ArrowRight, FileText } from 'lucide-react';
import Reveal from './Reveal';
import { links } from '@/lib/links';

const HeroSection = () => {
  return (
    <section id="hero" className="pt-16 pb-16 md:pt-28 md:pb-24">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-center">
          <Reveal className="md:col-span-8">
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Disponible para trabajar · Mendoza, Argentina
            </p>

            <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[0.95]">
              Juan Beresiarte
            </h1>
            <p className="mt-4 text-xl sm:text-2xl text-foreground/80 tracking-tight">
              Desarrollador Fullstack
            </p>

            <p className="mt-6 text-lg text-foreground/85 max-w-xl leading-relaxed">
              Trabajo con TypeScript, React, Node.js y Astro. Construí catálogos y paneles de
              administración para clientes, y en mis proyectos propios voy desde apps web
              hasta una app de escritorio en Rust.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a href="#projects" className="primary-button inline-flex items-center gap-2">
                Ver proyectos
                <ArrowRight size={16} />
              </a>
              <a
                href={links.cv}
                download="cv_juan_beresiarte.pdf"
                className="secondary-button inline-flex items-center gap-2"
              >
                <FileText size={16} />
                Descargar CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-first md:order-none md:col-span-4 flex md:justify-end">
            <img
              src="/me.jpeg"
              alt="Juan Beresiarte"
              className="w-28 h-28 md:w-64 md:h-64 object-cover rounded-md"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
