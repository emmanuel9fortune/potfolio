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
    <section id="experience" className="relative overflow-hidden bg-[#111713] px-5 py-20 text-[#F6F7F4] sm:px-8 lg:px-12 lg:py-28">
      <div className="pointer-events-none absolute -left-48 top-24 h-[32rem] w-[32rem] rounded-full border border-[#B8F34A]/[0.12]" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_350px] lg:items-end">
          <div data-aos="fade-up">
          <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#B8F34A]">Past gigs / Auchi, Nigeria</p>
            <h2 className="mt-5 text-[clamp(3rem,6.5vw,6rem)] font-semibold leading-[.91] tracking-[-.075em] text-[#F6F7F4]">
              People and<br /><span className="text-[#A7B0A8]">places we’ve worked with.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#F6F7F4]/60" data-aos="fade-up">
            Local organizations we’ve had the opportunity to work with in Auchi.
          </p>
        </div>

        <div className="border-t border-[#F6F7F4]/15">
          {gigs.map((gig, index) => (
            <article key={gig.name} className="group border-b border-[#F6F7F4]/15 py-8 transition-colors hover:bg-white/[0.025] sm:py-10" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="grid gap-5 sm:grid-cols-[64px_1fr_auto] sm:items-center sm:gap-8">
                <span className="font-mono text-xs text-[#B8F34A]">{gig.number}</span>
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-[#F6F7F4]/45">{gig.context} <span className="px-2 text-white/20">/</span> {gig.category}</p>
                  <h3 className="text-2xl font-semibold tracking-[-0.045em] text-[#F6F7F4] transition-colors group-hover:text-[#B8F34A] sm:text-4xl">{gig.name}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#F6F7F4]/55 sm:justify-end">
                  <MapPin size={14} className="text-[#B8F34A]" />
                  {gig.location}
                  <Building2 size={16} className="ml-4 hidden text-[#F6F7F4]/30 sm:block" />
                  <ArrowUpRight size={16} className="ml-2 text-[#F6F7F4]/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B8F34A]" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between" data-aos="fade-up">
          <p className="max-w-xl text-sm leading-7 text-[#F6F7F4]/55">Interested in building a practical digital system for your organization?</p>
          <a href="#contact" className="inline-flex w-fit items-center gap-3 border-b border-[#F6F7F4]/25 pb-2 text-sm text-[#F6F7F4]/75 transition hover:border-[#B8F34A] hover:text-[#B8F34A]">Let’s talk <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}
