import Reveal from './Reveal';

interface Experience {
  company: string;
  position: string;
  period: string;
  summary: string;
  stack?: string[];
}

const experienceData: Experience[] = [
  {
    company: "HexaDevs",
    position: "Desarrollador Fullstack",
    period: "2025 — Presente",
    summary: "Academia virtual de cursos: definición tecnológica inicial, rutas de contenido, login con Auth0 y optimización del rendimiento del frontend.",
    stack: ["Astro", "Tailwind CSS", "Auth0"],
  },
  {
    company: "CROBF",
    position: "Cofundador",
    period: "2025 — 2026",
    summary: "Lideré la parte técnica de los productos digitales: arquitectura, supervisión de los proyectos activos y mantenimiento de librerías open source como bunny.js.",
    stack: ["JavaScript", "TypeScript", "Git"],
  },
  {
    company: "Única",
    position: "Desarrollador Fullstack",
    period: "2025",
    summary: "Sistema de gestión para una tienda de ropa que reemplazó el control manual de stock: productos, precios, etiquetas e inventario, con caché para el uso diario.",
  },
  {
    company: "Nexo Consultora Ambiental",
    position: "Desarrollador web · Prácticas",
    period: "2025",
    summary: "Sitio web responsive desarrollado en equipo, con SEO (Open Graph, sitemap), formulario de contacto y deploy en Vercel.",
    stack: ["Astro", "SEO", "Vercel"],
  },
  {
    company: "Automóviles Atuel",
    position: "Programador Fullstack",
    period: "2024 — 2025",
    summary: "Catálogo de vehículos y panel de administración con autenticación para que el concesionario cargue su stock sin ayuda técnica.",
    stack: ["Astro", "Turso", "Drizzle ORM"],
  },
  {
    company: "Freelance y clases",
    position: "Fiverr · Clases particulares",
    period: "2023 — 2024",
    summary: "Clases de programación web con JavaScript adaptadas a cada alumno y proyectos con React y Node.js para clientes.",
    stack: ["JavaScript", "React", "Node.js"],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading">Experiencia</h2>

        <Reveal>
          <ol className="divide-y divide-border border-y border-border">
            {experienceData.map((experience) => (
              <li
                key={experience.company}
                className="grid grid-cols-1 sm:grid-cols-12 gap-x-8 gap-y-1 py-6"
              >
                <p className="sm:col-span-3 text-sm text-primary tabular-nums sm:pt-1">
                  {experience.period}
                </p>
                <div className="sm:col-span-9">
                  <h3 className="text-lg font-medium text-foreground">
                    {experience.company}
                    <span className="font-normal text-muted-foreground"> · {experience.position}</span>
                  </h3>
                  <p className="mt-2 text-foreground/85 leading-relaxed max-w-[60ch]">
                    {experience.summary}
                  </p>
                  {experience.stack && (
                    <p className="mt-2 text-[13px] text-muted-foreground">
                      {experience.stack.join(" · ")}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
};

export default ExperienceSection;
