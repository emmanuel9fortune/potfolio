import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section className="bg-[#E9E5DB] px-6 pb-24 text-[#17251F] sm:px-10 lg:px-16 lg:pb-32">
      <div className="mx-auto max-w-7xl border-t border-[#17251F]/15 pt-8" data-aos="fade-up">
        <div className="grid gap-7 md:grid-cols-[220px_1fr] md:items-start">
          <div><p className="text-[10px] uppercase tracking-[0.28em] text-[#8B6B3F]">The toolkit</p><h2 className="mt-3 font-serif text-2xl font-normal text-[#17251F]">Technologies I use</h2></div>
          <div className="flex flex-wrap gap-2.5">
            {portfolio.skills.map((skill) => <span key={skill} className="border border-[#17251F]/15 px-3.5 py-2 text-xs text-[#17251F]/65 transition hover:border-[#8B6B3F]/60 hover:text-[#8B6B3F]">{skill}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
