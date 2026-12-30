import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section className="bg-[#F6F7F4] px-5 pb-20 text-[#111713] sm:px-8 lg:px-12 lg:pb-28">
      <div className="mx-auto max-w-[1440px] border-t border-[#111713]/15 pt-8" data-aos="fade-up">
        <div className="grid gap-7 md:grid-cols-[220px_1fr] md:items-start">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#68736B]">The toolkit</p><h2 className="mt-3 text-2xl font-semibold tracking-[-.04em] text-[#111713]">Tools we work with</h2></div>
          <div className="flex flex-wrap gap-2.5">
            {portfolio.skills.map((skill) => <span key={skill} className="rounded-full border border-[#111713]/15 px-3.5 py-2 text-xs text-[#48514A] transition hover:border-[#89B929] hover:bg-[#B8F34A]/20">{skill}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
