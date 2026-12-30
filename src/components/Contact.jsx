import { ArrowUpRight, Code2 } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#E5EAF2] px-6 py-20 text-[#111827] sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl border-y border-[#111827]/15 py-12 sm:py-16" data-aos="fade-up">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#FF7759]">Next up</p>
            <h2 className="mt-5 max-w-3xl font-serif text-[clamp(3rem,6.5vw,6rem)] font-normal leading-[0.95] tracking-[-0.055em] text-[#111827]">Have a process<br /><span className="italic text-[#FF7759]">worth improving?</span></h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[#111827]/60">Tell me what the day looks like now, and where you’d like software to help.</p>
          </div>
          <a href={portfolio.socials.github} target="_blank" rel="noreferrer" className="group inline-flex w-fit items-center gap-3 border border-[#111827]/20 px-5 py-3.5 text-sm text-[#111827] transition hover:border-[#FF7759] hover:text-[#FF7759]">
            <Code2 size={17} /> GitHub profile <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
