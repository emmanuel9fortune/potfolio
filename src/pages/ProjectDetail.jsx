import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Globe2,
  LockKeyhole,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { portfolio } from "../data/portfolio";
import { ProjectPreview, projectPreviewDetails } from "../components/Projects";

function SitePreview({ title, url, icon: Icon, label }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#111827]/10 bg-white shadow-[0_22px_60px_rgba(17,24,39,0.09)]" data-aos="fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111827]/10 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[#111827]"><Icon size={15} className="text-[#FF7759]" />{title}</div>
        <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[#FF7759] hover:text-[#111827]">{label} <ExternalLink size={12} /></a>
      </div>
      <iframe src={url} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="block h-[360px] w-full bg-white sm:h-[480px]" />
    </article>
  );
}

function ProjectHeader({ project, isHotel }) {
  return (
    <section className="relative overflow-hidden bg-[#111827] px-6 py-16 text-[#F4F6FA] sm:px-10 sm:py-20 lg:px-16 lg:py-24">
      <div className="pointer-events-none absolute -right-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-[#7FE0E9]/15" />
      <div className="pointer-events-none absolute -right-10 top-1/2 h-60 w-60 -translate-y-1/2 rounded-full border border-[#FF7759]/20" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[#7FE0E9]"><span className="h-1.5 w-1.5 rounded-full bg-[#FF7759]" /> Project {project.number} <span className="text-white/30">/</span> {project.type}</div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.7fr] lg:items-end">
          <h1 className="max-w-4xl font-serif text-[clamp(3rem,7vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.055em] text-[#F4F6FA]">{project.title}</h1>
          <div><p className="max-w-xl text-sm leading-7 text-[#F4F6FA]/70 sm:text-base">{project.description}</p><div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-[#F4F6FA]/65">{tag}</span>)}</div></div>
        </div>
        {isHotel ? (
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.websiteUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#7FE0E9] px-5 py-3 text-xs font-semibold text-[#111827] transition hover:bg-[#A2F0F2]">Open guest website <ArrowUpRight size={14} /></a>
            <a href={project.adminUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs text-[#F4F6FA] transition hover:border-[#FF7759] hover:text-[#FF7759]"><LockKeyhole size={14} /> Open staff portal <ArrowUpRight size={14} /></a>
          </div>
        ) : (
          <Link to="/#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF7759] px-5 py-3 text-xs font-semibold text-[#111827] transition hover:bg-[#FF967D]">Discuss a project <ArrowUpRight size={14} /></Link>
        )}
      </div>
    </section>
  );
}

function HotelCaseStudy({ project }) {
  return (
    <>
      <section className="bg-[#F4F6FA] px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7759]">Live platform preview</p><h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Two sides of one hotel.</h2></div>
            <p className="max-w-md text-xs leading-6 text-[#111827]/55">The public website and secure staff portal open directly from here. Embedded previews may take a moment to load.</p>
          </div>
          <div className="grid gap-5 xl:grid-cols-2">
            <SitePreview title="Guest website" url={project.websiteUrl} icon={Globe2} label="Open website" />
            <SitePreview title="Staff & management portal" url={project.adminUrl} icon={LockKeyhole} label="Open portal" />
          </div>
        </div>
      </section>

      <section className="bg-[#E5EAF2] px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 max-w-2xl" data-aos="fade-up"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7759]">01 / Guest booking journey</p><h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.04em] sm:text-4xl">From choosing dates to a confirmed stay.</h2></div>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-[#111827]/10 bg-[#111827]/10 sm:grid-cols-2 xl:grid-cols-5">
            {project.bookingSteps.map((step, index) => <li key={step} className="group bg-white p-5 transition-colors hover:bg-[#111827] hover:text-white sm:p-6" data-aos="fade-up" data-aos-delay={index * 70}><span className="font-mono text-xs text-[#FF7759]">0{index + 1}</span><p className="mt-7 text-sm font-medium">{step}</p>{index < project.bookingSteps.length - 1 && <ArrowRight size={15} className="mt-5 text-[#111827]/30 transition group-hover:translate-x-1 group-hover:text-[#7FE0E9]" />}</li>)}
          </ol>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {project.paymentNotes.map((note, index) => <article key={note.title} className={`rounded-2xl border p-5 sm:p-6 ${index === 0 ? "border-[#FF7759]/35 bg-[#FFF1ED]" : "border-[#7FE0E9]/50 bg-[#E8FAFC]"}`} data-aos="fade-up" data-aos-delay={index * 80}><p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#FF7759]">{index === 0 ? "Booking status" : "Refund status"}</p><h3 className="mt-2 font-serif text-xl font-medium">{note.title}</h3><p className="mt-2 text-xs leading-6 text-[#111827]/65">{note.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#111827] px-6 py-16 text-[#F4F6FA] sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 grid gap-5 md:grid-cols-[1fr_360px] md:items-end" data-aos="fade-up"><div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7FE0E9]">02 / Platform map</p><h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.04em] sm:text-4xl">One property. Five connected workflows.</h2></div><p className="text-xs leading-6 text-[#F4F6FA]/55">A property management system built around the guest stay and the teams that support it.</p></div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {project.modules.map((module, index) => <article key={module.title} className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#7FE0E9]/40 hover:bg-white/[0.06] sm:p-6" data-aos="fade-up" data-aos-delay={(index % 3) * 70}><div className="flex items-start justify-between gap-3"><span className="font-mono text-xs text-[#FF7759]">0{index + 1}</span><ArrowUpRight size={16} className="text-white/25 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7FE0E9]" /></div><h3 className="mt-5 font-serif text-xl font-medium">{module.title}</h3><p className="mt-2 text-xs leading-6 text-[#F4F6FA]/55">{module.summary}</p><ul className="mt-4 space-y-2 border-t border-white/10 pt-4">{module.items.map((item) => <li key={item} className="flex gap-2 text-[11px] leading-5 text-[#F4F6FA]/75"><Check size={13} className="mt-0.5 shrink-0 text-[#7FE0E9]" />{item}</li>)}</ul></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6FA] px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl" data-aos="fade-up"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7759]">03 / Who uses it</p><h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Clear workspaces for each role.</h2><p className="mt-3 text-sm leading-7 text-[#111827]/60">Staff only see the pages and actions their permissions allow.</p></div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {project.roles.map((role, index) => <article key={role.title} className="rounded-2xl border border-[#111827]/10 bg-white p-5 shadow-[0_14px_32px_rgba(17,24,39,0.04)]" data-aos="fade-up" data-aos-delay={index * 60}><span className="font-mono text-xs text-[#FF7759]">ROLE / 0{index + 1}</span><h3 className="mt-5 font-serif text-xl font-medium">{role.title}</h3><p className="mt-3 text-xs leading-6 text-[#111827]/60">{role.text}</p></article>)}
          </div>
        </div>
      </section>
    </>
  );
}

function CarepointCaseStudy({ project }) {
  const previewDetail = projectPreviewDetails[1];

  return (
    <>
      <section className="bg-[#F4F6FA] px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div data-aos="fade-up"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7759]">Hospital operations · case study</p><h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Care, records, and daily operations in one workflow.</h2><p className="mt-5 text-sm leading-7 text-[#111827]/65">{project.overview}</p></div>
          <div data-aos="zoom-in"><ProjectPreview project={project} detail={previewDetail} /></div>
        </div>
      </section>

      <section className="bg-[#111827] px-6 py-16 text-[#F4F6FA] sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8" data-aos="fade-up"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7FE0E9]">01 / Carepoint workflows</p><h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Designed around a hospital day.</h2></div>
          <div className="grid gap-3 md:grid-cols-2">
            {project.modules.map((module, index) => <article key={module.title} className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#7FE0E9]/40 hover:bg-white/[0.06] sm:p-7" data-aos="fade-up" data-aos-delay={index * 80}><div className="flex items-center gap-3"><span className="font-mono text-xs text-[#FF7759]">0{index + 1}</span><span className="h-px flex-1 bg-white/10" /></div><h3 className="mt-5 font-serif text-2xl font-medium">{module.title}</h3><p className="mt-2 text-xs leading-6 text-[#F4F6FA]/55">{module.summary}</p><ul className="mt-4 space-y-2">{module.items.map((item) => <li key={item} className="flex gap-2 text-xs leading-6 text-[#F4F6FA]/75"><Check size={14} className="mt-1 shrink-0 text-[#7FE0E9]" />{item}</li>)}</ul></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#E5EAF2] px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-aos="fade-up"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7759]">02 / System architecture</p><h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.04em] sm:text-4xl">A local system for a working hospital.</h2><p className="mt-4 text-sm leading-7 text-[#111827]/65">The application runs on a Windows centre server. Staff connect to it over the hospital’s local network.</p></div>
          <div className="grid gap-2 sm:grid-cols-2">
            {project.architecture.map((item, index) => <article key={item.label} className="rounded-xl border border-[#111827]/10 bg-white p-5" data-aos="fade-up" data-aos-delay={index * 60}><p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FF7759]">{item.label}</p><p className="mt-3 font-serif text-lg font-medium text-[#111827]">{item.value}</p></article>)}
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl rounded-2xl bg-[#111827] p-6 text-[#F4F6FA] sm:p-8" data-aos="fade-up">
          <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center"><div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7FE0E9]">03 / The migration challenge</p><h3 className="mt-3 font-serif text-2xl font-medium">Move the data without losing the context.</h3></div><p className="text-sm leading-7 text-[#F4F6FA]/70">{project.migration}</p></div>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.14em]"><span className="rounded-full border border-white/15 px-3 py-2">Existing MongoDB records</span><ArrowRight size={15} className="text-[#7FE0E9]" /><span className="rounded-full border border-[#7FE0E9]/35 bg-[#7FE0E9]/10 px-3 py-2 text-[#7FE0E9]">Migration tools</span><ArrowRight size={15} className="text-[#7FE0E9]" /><span className="rounded-full border border-white/15 px-3 py-2">PostgreSQL</span></div>
        </div>
      </section>
    </>
  );
}

export default function ProjectDetail() {
  const { projectSlug } = useParams();
  const project = portfolio.projects.find((item) => item.slug === projectSlug);

  if (!project) {
    return <main className="grid min-h-screen place-items-center bg-[#F4F6FA] px-6 text-[#111827]"><div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7759]">Project not found</p><h1 className="mt-4 font-serif text-4xl">Let’s get you back.</h1><Link to="/#work" className="mt-7 inline-flex items-center gap-2 text-sm underline underline-offset-4"><ArrowLeft size={15} /> Back to selected work</Link></div></main>;
  }

  const isHotel = Boolean(project.websiteUrl);

  return (
    <main className="min-h-screen bg-[#F4F6FA] text-[#111827]">
      <header className="sticky top-0 z-40 border-b border-[#111827]/10 bg-[#F4F6FA]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">
          <Link to="/" className="flex flex-col text-[#111827]"><span className="font-serif text-2xl font-semibold leading-none tracking-[-0.06em]">ELVN<span className="text-[#FF7759]">.</span></span><span className="mt-1 text-[8px] uppercase tracking-[0.17em] text-[#111827]/45">Software systems</span></Link>
          <Link to="/#work" className="inline-flex items-center gap-2 rounded-full border border-[#111827]/15 px-4 py-2 text-xs text-[#111827]/70 transition hover:border-[#FF7759] hover:text-[#FF7759]"><ArrowLeft size={14} /> All projects</Link>
        </div>
      </header>
      <ProjectHeader project={project} isHotel={isHotel} />
      {isHotel ? <HotelCaseStudy project={project} /> : <CarepointCaseStudy project={project} />}
      <footer className="bg-[#111827] px-6 py-7 text-[#F4F6FA] sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center"><p className="text-xs text-white/55">{portfolio.name} · {portfolio.role}</p><Link to="/#work" className="inline-flex items-center gap-2 text-xs text-[#7FE0E9] hover:text-white"><ArrowLeft size={13} /> Back to all projects</Link></div>
      </footer>
    </main>
  );
}
