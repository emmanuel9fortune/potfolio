import { ArrowDown, ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#17251F] text-[#F4F0E7]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
      <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-between px-6 pb-8 pt-36 sm:px-10 lg:min-h-[820px] lg:px-16">
        <div className="grid flex-1 items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="max-w-4xl">
            <div className="mb-9 inline-flex items-center gap-3 border-b border-[#D1B37C]/45 pb-3 text-[10px] uppercase tracking-[0.28em] text-[#D1B37C]" data-aos="fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D1B37C]" />
              Software developer · {portfolio.location}
            </div>
            <h1 className="max-w-4xl font-serif text-[clamp(3.8rem,8.5vw,8.4rem)] font-normal leading-[0.91] tracking-[-0.065em] text-[#F4F0E7]" data-aos="fade-up" data-aos-delay="80">
              Thoughtful software,<br />
              <span className="italic text-[#D1B37C]">made for real work.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-[#F4F0E7]/65 sm:text-lg" data-aos="fade-up" data-aos-delay="160">
              I build practical digital products and management systems for the way people work every day.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5" data-aos="fade-up" data-aos-delay="240">
              <a href="#work" className="group inline-flex items-center gap-3 bg-[#D1B37C] px-6 py-3.5 text-sm font-medium text-[#17251F] transition hover:bg-[#E0C99B]">
                Explore selected work <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#contact" className="text-sm text-[#F4F0E7]/70 transition hover:text-white">Get in touch</a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[390px] lg:justify-self-end" data-aos="fade-left" data-aos-delay="180">
            <div className="absolute -inset-5 border border-[#D1B37C]/20" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#26362E]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_28%,rgba(209,179,124,.22),transparent_42%)]" />
              <div className="absolute inset-x-8 top-10 h-px bg-[#D1B37C]/35" />
              <div className="absolute left-8 top-8 font-serif text-5xl text-[#D1B37C]/80">E.</div>
              <div className="absolute bottom-9 left-8 right-8 border-t border-[#D1B37C]/35 pt-5">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#D1B37C]">Independent practice</p>
                <p className="mt-3 font-serif text-3xl leading-tight text-[#F4F0E7]">Clear thinking.<br />Useful technology.</p>
                <p className="mt-5 text-xs uppercase tracking-[0.18em] text-[#F4F0E7]/45">{portfolio.name} · Nigeria</p>
              </div>
              <div className="absolute bottom-[43%] right-8 h-28 w-28 rounded-full border border-[#D1B37C]/25" />
              <div className="absolute bottom-[46%] right-11 h-[5.5rem] w-[5.5rem] rounded-full border border-[#D1B37C]/15" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.2em] text-[#F4F0E7]/45">
          <span>Based in {portfolio.location}</span>
          <a href="#work" className="group inline-flex items-center gap-2 transition hover:text-[#D1B37C]">Scroll to explore <ArrowDown size={13} className="transition-transform group-hover:translate-y-1" /></a>
          <span>Portfolio · {new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}
