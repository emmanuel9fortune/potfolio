import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="bg-[#E5EAF2] px-6 py-24 text-[#111827] sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div data-aos="fade-up">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#FF7759]">Design principle</p>
          <h2 className="mt-5 font-serif text-[clamp(2.8rem,5.5vw,5rem)] font-normal leading-[0.98] tracking-[-0.05em] text-[#111827]">Understand the<br /><span className="italic text-[#FF7759]">day first.</span></h2>
        </div>
        <div className="lg:pt-9" data-aos="fade-up" data-aos-delay="100">
          <p className="max-w-2xl text-lg leading-8 text-[#111827]/80">{portfolio.about}</p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#111827]/55">Who uses the system? What slows them down? What would make tomorrow run better? Those questions shape the tools I build.</p>
          <a href="#experience" className="group mt-8 inline-flex items-center gap-2 border-b border-[#111827]/25 pb-2 text-xs uppercase tracking-[0.14em] transition hover:border-[#FF7759] hover:text-[#FF7759]">Where I’ve worked <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
        </div>
      </div>
    </section>
  );
}
