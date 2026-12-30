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
    <section id="experience" className="relative overflow-hidden bg-[#0d0d0d] px-6 py-28 text-white sm:px-10 lg:px-16 lg:py-36">
      <div className="pointer-events-none absolute -left-48 top-24 h-[32rem] w-[32rem] rounded-full border border-[#D99A4E]/[0.06]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_350px] lg:items-end">
          <div data-aos="fade-up">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D99A4E]">Past gigs</p>
            <h2 className="mt-6 text-[clamp(3.5rem,8vw,7rem)] font-medium leading-[0.88] tracking-[-0.07em] text-white">
              People and<br /><span className="text-white/30">places I've worked with.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/45" data-aos="fade-up">
            A few of the local organizations I’ve had the opportunity to work with in Auchi.
          </p>
        </div>

        <div className="border-t border-white/10">
          {gigs.map((gig, index) => (
            <article key={gig.name} className="group border-b border-white/10 py-8 transition-colors hover:bg-white/[0.02] sm:py-10" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="grid gap-5 sm:grid-cols-[64px_1fr_auto] sm:items-center sm:gap-8">
                <span className="font-mono text-xs text-[#D99A4E]">{gig.number}</span>
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-white/30">{gig.context} <span className="px-2 text-white/15">/</span> {gig.category}</p>
                  <h3 className="text-2xl font-medium tracking-[-0.04em] text-white transition-colors group-hover:text-[#D99A4E] sm:text-4xl">{gig.name}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40 sm:justify-end">
                  <MapPin size={14} className="text-[#D99A4E]" />
                  {gig.location}
                  <Building2 size={16} className="ml-4 hidden text-white/25 sm:block" />
                  <ArrowUpRight size={16} className="ml-2 text-white/25 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D99A4E]" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between" data-aos="fade-up">
          <p className="max-w-xl text-sm leading-7 text-white/40">Interested in building a practical digital system for your organization?</p>
          <a href="#contact" className="inline-flex w-fit items-center gap-3 border-b border-white/20 pb-2 text-sm text-white/70 transition hover:border-[#D99A4E] hover:text-[#D99A4E]">Let’s talk <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}
