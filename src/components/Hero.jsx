import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";
import LineMotif from "./LineMotif";

export default function Hero() {
  return (
    <section id="top" className="site-line-grid relative isolate overflow-hidden bg-[#F6F7F4] px-5 pb-7 pt-32 text-[#111713] sm:px-8 lg:px-12 lg:pt-36">
      <LineMotif />
      <div className="relative z-[1] mx-auto max-w-[1440px]">
        <div className="grid min-h-[650px] items-center gap-10 border-b border-[#111713]/15 pb-12 lg:grid-cols-[1.14fr_.86fr] lg:gap-12 lg:pb-16">
          <div className="relative z-10" data-aos="fade-up">
            <div className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#59615B]">
              <span className="h-2 w-2 rounded-full bg-[#B8F34A] ring-4 ring-[#B8F34A]/20" />
              Software development company <span className="text-[#A5AAA6]">/</span> {portfolio.location}
            </div>
            <h1 className="max-w-[900px] text-[clamp(3.7rem,6.2vw,6.4rem)] font-semibold leading-[.9] tracking-[-.08em]">
              <span className="block lg:whitespace-nowrap">We build software</span><span className="block lg:whitespace-nowrap">for the work</span><span className="block text-[#68736B] lg:whitespace-nowrap">behind the work.</span>
            </h1>
            <div className="mt-9 grid max-w-2xl gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-md text-base leading-7 text-[#565E58] sm:text-lg">Practical digital systems for hospitality, healthcare, and the teams who keep each day moving.</p>
              <a href="#work" className="group inline-flex h-12 w-fit items-center gap-3 rounded-full bg-[#111713] px-5 text-sm font-medium text-white transition hover:bg-[#303A33]">See the work <span className="grid h-7 w-7 place-items-center rounded-full bg-[#B8F34A] text-[#111713]"><ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" /></span></a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:justify-self-end" data-aos="fade-left" data-aos-delay="120">
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-[#B8F34A] sm:-right-8 sm:-top-8 sm:h-36 sm:w-36" />
            <div className="relative overflow-hidden rounded-[2px] bg-[#17211A] shadow-[0_28px_70px_rgba(17,23,19,.16)]">
              <img src="/hero.png" alt="Portrait of the developer" className="h-[340px] w-full object-cover object-center opacity-95 sm:h-[435px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111713]/90 via-[#111713]/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <div className="mb-3 flex items-center justify-between border-b border-white/25 pb-3 text-[9px] font-semibold uppercase tracking-[.2em] text-white/75"><span>Our approach</span><span>01 / 03</span></div>
                <p className="max-w-md text-xl font-medium leading-tight tracking-[-.035em] sm:text-2xl">Start with people and their process. Build for a better day.</p>
                <a href="#approach" className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#B8F34A]">More about our approach <MoveUpRight size={14} /></a>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-sm bg-white px-4 py-3 text-[9px] font-semibold uppercase tracking-[.16em] shadow-xl sm:block sm:-left-8"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#B8F34A]" /> Useful by design</div>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-5 text-[10px] font-semibold uppercase tracking-[.19em] text-[#656D67] sm:flex-row sm:items-center sm:justify-between">
          <span>Selected systems</span><span className="hidden h-px flex-1 bg-[#111713]/10 sm:block" />
          <div className="flex flex-wrap gap-x-7 gap-y-2"><a href="#work" className="transition hover:text-[#111713]">Hospitality</a><a href="#work" className="transition hover:text-[#111713]">Healthcare</a><a href="#experience" className="transition hover:text-[#111713]">Local partnerships</a></div>
          <a href="#contact" className="group inline-flex items-center gap-1 text-[#111713]">Have a project? <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
        </div>
      </div>
    </section>
  );
}
