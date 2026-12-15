import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { links } from '@/lib/links';

interface Project {
  title: string;
  description: string;
  /** Lo técnicamente interesante del proyecto, en una línea. */
  highlight?: string;
  tags?: string[];
  image?: string;
  link?: string;
  github: string;
}

const featured: Project[] = [
  {
    title: "Chain Money",
    description: "Cuentas de alcancías compartidas: depósitos y extracciones con autor y fecha, e invitaciones con tokens de un solo uso.",
    highlight: "El historial es inmutable a nivel de base de datos (triggers), y el balance se calcula desde ese historial en lugar de guardarse.",
    tags: ["Next.js", "TypeScript", "Drizzle", "Turso"],
    image: "/projects/chain-money.png",
    link: "https://chainmoney.beresiarte.xyz",
    github: "https://github.com/beresiartejuan/chain-money",
  },
  {
    title: "Jaiden",
    description: "Cuaderno de matemáticas de escritorio, un «Mathematica lite»: cálculo simbólico con resultados en LaTeX, gráficos y exportación a Markdown o PDF.",
    highlight: "Gráficos e integración numérica en Rust; se distribuye como .deb, .rpm y AppImage.",
    tags: ["Tauri", "Rust", "TypeScript", "Nerdamer"],
    image: "/projects/jaiden.png",
    link: "https://beresiartejuan.github.io/jaiden/",
    github: "https://github.com/beresiartejuan/jaiden",
  },
  {
    title: "Aki",
    description: "Agente de IA autónomo que se usa desde Telegram y ejecuta tareas en tu propia máquina.",
    highlight: "Tres piezas separadas: gateway de Telegram, agent core con Ollama y un sandbox Docker donde corre cada comando.",
    tags: ["TypeScript", "Ollama", "Docker"],
    image: "/projects/aki-assistant-ai.png",
    link: "https://aki.beresiarte.xyz",
    github: "https://github.com/beresiartejuan/aki-assistant-ai",
  },
];

const others: Project[] = [
  {
    title: "Fabrik",
    description: "Gestión de fábrica: lotes, recetas y trazabilidad. Dominio DDD, API en NestJS y app en Next.js.",
    link: "https://beresiartejuan.github.io/fabrik-js/",
    github: "https://github.com/beresiartejuan/fabrik-js",
  },
  {
    title: "Colors",
    description: "Visualizador de paletas de color sobre plantillas reales.",
    link: "https://colors.beresiarte.xyz",
    github: "https://github.com/beresiartejuan/colors",
  },
  {
    title: "bunny.js",
    description: "Librería ligera para manipulación del DOM y animaciones.",
    link: "https://bunny-js.crobf.tech",
    github: "https://github.com/CROBF-tech/bunny-js",
  },
  {
    title: "Blog personal",
    description: "Donde escribo sobre programación y desarrollo web.",
    link: links.blog,
    github: "https://github.com/beresiartejuan/beresiarte",
  },
  {
    title: "Just",
    description: "Editor de texto minimalista para notas rápidas.",
    link: "https://just.beresiarte.xyz",
    github: "https://github.com/beresiartejuan/just",
  },
  {
    title: "Typing Check",
    description: "Práctica de velocidad de escritura con estadísticas.",
    link: "https://beresiartejuan.github.io/typing-check/",
    github: "https://github.com/beresiartejuan/typing-check",
  },
];

const linkClass = "text-muted-foreground hover:text-primary transition-colors";

const FeaturedProject = ({ project }: { project: Project }) => (
  <article className="group grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
    <a
      href={project.link ?? project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden rounded-md border border-border"
      aria-label={project.link ? `Ver demo de ${project.title}` : `Ver código de ${project.title}`}
    >
      <img
        src={project.image}
        alt={`Captura de pantalla de ${project.title}`}
        loading="lazy"
        className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </a>

    <div>
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
        <h3 className="text-xl font-medium text-foreground">{project.title}</h3>
        <div className="flex items-center gap-4 text-[15px]">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Demo
            </a>
          )}
          <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Código
          </a>
        </div>
      </div>

      <p className="mt-3 text-foreground/85 leading-relaxed max-w-[50ch]">{project.description}</p>

      {project.highlight && (
        <p className="mt-3 pl-3 border-l-2 border-primary text-[15px] text-foreground/70 leading-relaxed max-w-[50ch]">
          {project.highlight}
        </p>
      )}

      <p className="mt-4 text-[13px] text-muted-foreground">{project.tags?.join(" · ")}</p>
    </div>
  </article>
);

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading">Proyectos</h2>

        <div className="space-y-16">
          {featured.map((project) => (
            <Reveal key={project.title}>
              <FeaturedProject project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="mt-20 mb-2 text-lg font-medium text-foreground">Otros proyectos</h3>
          <ul className="divide-y divide-border">
            {others.map((project) => (
              <li key={project.title}>
                <a
                  href={project.link ?? project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start sm:items-baseline justify-between gap-4 py-4"
                >
                  <div className="sm:flex sm:items-baseline sm:gap-4 min-w-0">
                    <span className="text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                      {project.title}
                    </span>
                    <span className="block sm:inline text-[15px] text-muted-foreground mt-1 sm:mt-0">
                      {project.description}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 mt-1 sm:mt-0 text-muted-foreground group-hover:text-primary transition-colors"
                  />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 mt-6 text-[15px] ${linkClass}`}
          >
            Todo mi código en GitHub
            <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
