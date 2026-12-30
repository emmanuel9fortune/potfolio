import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section className="bg-[#E5EAF2] px-6 pb-24 text-[#111827] sm:px-10 lg:px-16 lg:pb-32">
      <div className="mx-auto max-w-7xl border-t border-[#111827]/15 pt-8" data-aos="fade-up">
        <div className="grid gap-7 md:grid-cols-[220px_1fr] md:items-start">
          <div><p className="text-[10px] uppercase tracking-[0.28em] text-[#FF7759]">The toolkit</p><h2 className="mt-3 font-serif text-2xl font-normal text-[#111827]">Technologies I use</h2></div>
          <div className="flex flex-wrap gap-2.5">
            {portfolio.skills.map((skill) => <span key={skill} className="border border-[#111827]/15 px-3.5 py-2 text-xs text-[#111827]/65 transition hover:border-[#FF7759]/60 hover:text-[#FF7759]">{skill}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
