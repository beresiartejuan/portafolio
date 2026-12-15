import Reveal from "./Reveal";

const stack = [
  ["Lenguajes", "TypeScript, JavaScript, Rust, PHP"],
  ["Frontend", "React, Next.js, Astro, Tailwind CSS"],
  ["Backend", "Node.js, NestJS, Express, Laravel"],
  ["Datos", "Turso / SQLite, PostgreSQL, MongoDB, Redis, Drizzle ORM"],
  ["Herramientas", "Git, Docker, Vercel, Tauri"],
];

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading">Sobre mí</h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <Reveal className="md:col-span-7">
            <div className="max-w-[60ch] space-y-5 leading-relaxed text-foreground/85">
              <p className="text-lg text-foreground">
                Soy un desarrollador con mucha curiosidad por cómo funcionan las cosas. Me gusta construir
                productos que no solo funcionen, sino que sean claros, rápidos y agradables de usar.
              </p>
              <p>
                Arranqué por el frontend y me fui metiendo cada vez más en el backend y la arquitectura.
                Trabajé en proyectos muy distintos —sistemas de gestión para negocios, plataformas educativas,
                herramientas para desarrolladores— y eso me enseñó a adaptarme rápido y a escribir código
                pensando en quien lo va a mantener mañana.
              </p>
              <p>
                Además, dar clases particulares me ayudó a explicar ideas técnicas de forma simple.
              </p>
              <p className="text-[15px] text-muted-foreground">
                Formación: Tecnicatura en Programación — UTN, Facultad Regional San Rafael (2023 — 2026).
              </p>
            </div>
          </Reveal>

          <Reveal delay={140} className="md:col-span-5">
            <h3 className="text-base font-medium text-foreground mb-4">Stack</h3>
            <dl className="space-y-4">
              {stack.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-foreground mt-0.5">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
