import { ArrowUpRight, Building2, MapPin } from "lucide-react";

const gigs = [
  {
    number: "01",
    name: "OFM Medical Center",
    category: "Medical center",
    location: "Auchi, Edo State",
    context: "Past project work",
  },
  {
    number: "02",
    name: "MG Specialist",
    category: "Specialist healthcare",
    location: "Auchi, Edo State",
    context: "Past project work",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-[#17251F] px-6 py-24 text-[#F4F0E7] sm:px-10 lg:px-16 lg:py-32">
      <div className="pointer-events-none absolute -left-48 top-24 h-[32rem] w-[32rem] rounded-full border border-[#D1B37C]/[0.12]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_350px] lg:items-end">
          <div data-aos="fade-up">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#D1B37C]">Past gigs</p>
            <h2 className="mt-5 font-serif text-[clamp(3rem,6.5vw,6rem)] font-normal leading-[0.94] tracking-[-0.055em] text-[#F4F0E7]">
              People and<br /><span className="italic text-[#D1B37C]">places I’ve worked with.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#F4F0E7]/60" data-aos="fade-up">
            Local organizations I’ve had the opportunity to work with in Auchi.
          </p>
        </div>

        <div className="border-t border-[#F4F0E7]/15">
          {gigs.map((gig, index) => (
            <article key={gig.name} className="group border-b border-[#F4F0E7]/15 py-8 transition-colors hover:bg-white/[0.025] sm:py-10" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="grid gap-5 sm:grid-cols-[64px_1fr_auto] sm:items-center sm:gap-8">
                <span className="font-mono text-xs text-[#D1B37C]">{gig.number}</span>
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-[#F4F0E7]/45">{gig.context} <span className="px-2 text-white/20">/</span> {gig.category}</p>
                  <h3 className="font-serif text-2xl font-normal tracking-[-0.025em] text-[#F4F0E7] transition-colors group-hover:text-[#D1B37C] sm:text-4xl">{gig.name}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#F4F0E7]/55 sm:justify-end">
                  <MapPin size={14} className="text-[#D1B37C]" />
                  {gig.location}
                  <Building2 size={16} className="ml-4 hidden text-[#F4F0E7]/30 sm:block" />
                  <ArrowUpRight size={16} className="ml-2 text-[#F4F0E7]/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D1B37C]" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between" data-aos="fade-up">
          <p className="max-w-xl text-sm leading-7 text-[#F4F0E7]/55">Interested in building a practical digital system for your organization?</p>
          <a href="#contact" className="inline-flex w-fit items-center gap-3 border-b border-[#F4F0E7]/25 pb-2 text-sm text-[#F4F0E7]/75 transition hover:border-[#D1B37C] hover:text-[#D1B37C]">Let’s talk <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}
