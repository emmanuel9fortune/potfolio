import { ArrowUpRight, BedDouble, Hospital } from "lucide-react";
import { portfolio } from "../data/portfolio";

const projectIcons = [BedDouble, Hospital];

export default function Projects() {
  return (
    <section id="work" className="relative overflow-hidden bg-[#080808] px-6 py-28 text-white sm:px-10 lg:px-16 lg:py-36">
      <div className="pointer-events-none absolute -right-48 top-20 h-[34rem] w-[34rem] rounded-full border border-[#D99A4E]/[0.07]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
          <div data-aos="fade-up">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D99A4E]">Selected projects</p>
            <h2 className="mt-6 text-[clamp(3.5rem,8vw,7rem)] font-medium leading-[0.88] tracking-[-0.07em] text-white">
              Systems for<br /><span className="text-white/30">real work.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/45" data-aos="fade-up">
            Digital management tools for the people keeping hospitality and healthcare moving.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {portfolio.projects.map((project, index) => {
            const Icon = projectIcons[index] ?? BedDouble;

            return (
              <article key={project.title} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101010] p-6 transition duration-500 hover:border-white/20 sm:p-8" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="relative mb-8 flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/[0.07] bg-[#141414] p-6 sm:p-8">
                  <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/[0.06]" />
                  <div className="pointer-events-none absolute -right-2 -top-12 h-48 w-48 rounded-full border border-white/[0.06]" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-white/30">PROJECT / {project.number}</span>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/45">{project.type}</span>
                  </div>
                  <div className="relative flex items-end justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D99A4E]/20 bg-[#D99A4E]/[0.08] text-[#D99A4E] sm:h-20 sm:w-20">
                      <Icon size={34} strokeWidth={1.25} />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/25">Management software</span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-white/30">{project.type} / Digital systems</p>
                    <h3 className="text-2xl font-medium tracking-[-0.04em] text-white sm:text-3xl">{project.title}</h3>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/45">{project.description}</p>
                  </div>
                  <a href="#contact" aria-label={`Discuss a project like ${project.title}`} className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/45 transition group-hover:border-[#D99A4E]/50 group-hover:text-[#D99A4E]">
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-white/40">{tag}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
