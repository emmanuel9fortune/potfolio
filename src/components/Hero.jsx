import { ArrowDown, ArrowUpRight, BedDouble, Hospital } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { Link } from "react-router-dom";

const projectIcons = [BedDouble, Hospital];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#111827] text-[#F4F6FA]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
      <div className="atlas-drift pointer-events-none absolute -right-32 top-28 h-72 w-72 rounded-full bg-[#7FE0E9]/[0.08] blur-3xl" />
      <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-between px-6 pb-8 pt-36 sm:px-10 lg:min-h-[820px] lg:px-16">
        <div className="grid flex-1 items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="max-w-4xl">
            <div className="mb-9 inline-flex items-center gap-3 border-b border-[#7FE0E9]/45 pb-3 text-[10px] uppercase tracking-[0.28em] text-[#7FE0E9]" data-aos="fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7FE0E9]" />
              ELVN / SOFTWARE SYSTEMS · {portfolio.location}
            </div>
            <h1 className="max-w-4xl font-serif text-[clamp(3.5rem,6vw,6rem)] font-normal leading-[0.96] tracking-[-0.06em] text-[#F4F6FA]" data-aos="fade-up" data-aos-delay="80">
              Behind a smooth day<br />
              <span className="italic text-[#7FE0E9]">is a good system.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-[#F4F6FA]/65 sm:text-lg" data-aos="fade-up" data-aos-delay="160">
              I build practical software for hospitality, healthcare, and the people keeping both moving.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5" data-aos="fade-up" data-aos-delay="240">
              <a href="#work" className="group inline-flex items-center gap-3 bg-[#7FE0E9] px-6 py-3.5 text-sm font-medium text-[#111827] transition hover:bg-[#A2F0F2]">
                Explore selected work <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#contact" className="text-sm text-[#F4F6FA]/70 transition hover:text-white">Get in touch</a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[430px] lg:justify-self-end" data-aos="fade-left" data-aos-delay="180">
            <div className="absolute -inset-5 border border-[#7FE0E9]/20" />
            <div className="relative overflow-hidden bg-[#1C2B40] p-6 sm:p-8">
              <div className="mb-7 flex items-center justify-between border-b border-[#7FE0E9]/30 pb-4 text-[9px] uppercase tracking-[0.2em] text-[#7FE0E9]">
                <span>Field notes / project index</span><span>01—02</span>
              </div>
              <p className="mb-5 font-serif text-2xl text-[#F4F6FA]">Systems in practice.</p>
              <div className="border-t border-[#F4F6FA]/15">
                {portfolio.projects.map((project, index) => {
                  const Icon = projectIcons[index] ?? BedDouble;
                  return (
                    <Link key={project.slug} to={`/projects/${project.slug}`} className="group flex items-center gap-4 border-b border-[#F4F6FA]/15 py-5 transition-colors hover:bg-white/[0.035]">
                      <span className="font-mono text-[10px] text-[#7FE0E9]">{project.number}</span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#7FE0E9]/25 text-[#7FE0E9]"><Icon size={17} strokeWidth={1.4} /></span>
                      <span className="min-w-0 flex-1"><span className="block text-[9px] uppercase tracking-[0.18em] text-[#F4F6FA]/40">{project.type}</span><span className="mt-1 block text-sm text-[#F4F6FA]/85">{project.title}</span></span>
                      <ArrowUpRight size={16} className="shrink-0 text-[#F4F6FA]/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7FE0E9]" />
                    </Link>
                  );
                })}
              </div>
              <p className="mt-5 text-[9px] uppercase tracking-[0.16em] text-[#F4F6FA]/40">Hospitality · healthcare · software</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.2em] text-[#F4F6FA]/45">
          <span>Based in {portfolio.location}</span>
          <a href="#work" className="group inline-flex items-center gap-2 transition hover:text-[#7FE0E9]">Scroll to explore <ArrowDown size={13} className="transition-transform group-hover:translate-y-1" /></a>
          <span>Portfolio · {new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}
