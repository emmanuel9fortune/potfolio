import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function About() {
  return (
    <section id="approach" className="bg-[#E9ECE6] px-5 py-20 text-[#111713] sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <div data-aos="fade-up">
          <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#68736B]">How we work</p>
          <h2 className="mt-5 text-[clamp(2.8rem,5.5vw,5rem)] font-semibold leading-[.92] tracking-[-.075em] text-[#111713]">Understand the<br /><span className="text-[#68736B]">day first.</span></h2>
        </div>
        <div className="lg:pt-9" data-aos="fade-up" data-aos-delay="100">
          <p className="max-w-2xl text-lg leading-8 text-[#28312A]">{portfolio.about}</p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#59615B]">Who uses the system? What slows them down? What would make tomorrow run better? Those questions shape the systems we build.</p>
          <a href="#experience" className="group mt-8 inline-flex items-center gap-2 border-b border-[#111713]/25 pb-2 text-xs font-semibold uppercase tracking-[.14em] transition hover:border-[#111713]">Where we’ve worked <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
        </div>
      </div>
    </section>
  );
}
