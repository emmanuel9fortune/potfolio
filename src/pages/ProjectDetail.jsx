import { ArrowLeft, ArrowUpRight, Check, ExternalLink, Globe2, LockKeyhole } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { portfolio } from "../data/portfolio";
import { ProjectPreview, projectPreviewDetails } from "../components/Projects";

function LivePreview({ title, url, icon: Icon }) {
  return (
    <article className="overflow-hidden border border-[#17251F]/12 bg-[#FBFAF7]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#17251F]/10 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 text-xs text-[#17251F]"><Icon size={15} className="text-[#8B6B3F]" />{title}</div>
        <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[#8B6B3F] hover:text-[#17251F]">Open separately <ExternalLink size={12} /></a>
      </div>
      <iframe src={url} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="block h-[390px] w-full bg-white sm:h-[520px]" />
    </article>
  );
}

export default function ProjectDetail() {
  const { projectSlug } = useParams();
  const project = portfolio.projects.find((item) => item.slug === projectSlug);

  if (!project) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F4F0E7] px-6 text-[#17251F]">
        <div className="text-center"><p className="text-xs uppercase tracking-[0.2em] text-[#8B6B3F]">Project not found</p><h1 className="mt-4 font-serif text-4xl">Let’s get you back.</h1><Link to="/#work" className="mt-7 inline-flex items-center gap-2 text-sm underline underline-offset-4"><ArrowLeft size={15} /> Back to selected work</Link></div>
      </main>
    );
  }

  const isHotel = Boolean(project.websiteUrl);
  const previewDetail = projectPreviewDetails[project.number === "02" ? 1 : 0];

  return (
    <main className="min-h-screen bg-[#F4F0E7] text-[#17251F]">
      <header className="border-b border-[#17251F]/10 bg-[#F4F0E7]/95">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">
          <Link to="/" className="flex flex-col text-[#17251F]"><span className="font-serif text-2xl leading-none tracking-[-0.05em]">ELVN<span className="text-[#8B6B3F]">.</span></span><span className="mt-1 text-[8px] uppercase tracking-[0.17em] text-[#17251F]/45">Software development</span></Link>
          <Link to="/#work" className="inline-flex items-center gap-2 text-xs text-[#17251F]/65 transition hover:text-[#8B6B3F]"><ArrowLeft size={14} /> All projects</Link>
        </div>
      </header>

      <section className="bg-[#17251F] px-6 py-16 text-[#F4F0E7] sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#D1B37C]">Project {project.number} <span className="px-2 text-white/30">/</span> {project.type}</p>
          <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-end">
            <h1 className="max-w-4xl font-serif text-[clamp(3.3rem,7vw,6.8rem)] font-normal leading-[0.92] tracking-[-0.06em] text-[#F4F0E7]">{project.title}</h1>
            <p className="max-w-md text-sm leading-7 text-[#F4F0E7]/65">{project.description}</p>
          </div>
          {isHotel && (
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={project.websiteUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#D1B37C] px-5 py-3 text-xs font-medium text-[#17251F] transition hover:bg-[#E0C99B]">Visit hotel website <ArrowUpRight size={14} /></a>
              <a href={project.adminUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#F4F0E7]/25 px-5 py-3 text-xs text-[#F4F0E7]/85 transition hover:border-[#D1B37C] hover:text-[#D1B37C]"><LockKeyhole size={14} /> Staff sign-in portal <ArrowUpRight size={14} /></a>
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#8B6B3F]">Overview</p>
            <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">A closer look at the project.</h2>
            <p className="mt-5 text-sm leading-7 text-[#17251F]/65">{project.overview}</p>
            {isHotel && <p className="mt-4 text-xs leading-6 text-[#17251F]/50">Project shown: Regal Empire Luxury Hotel, Auchi.</p>}
            {!isHotel && <Link to="/#contact" className="mt-6 inline-flex items-center gap-2 border-b border-[#17251F]/20 pb-2 text-xs uppercase tracking-[0.12em] hover:border-[#8B6B3F] hover:text-[#8B6B3F]">Ask about this project <ArrowUpRight size={13} /></Link>}
          </div>

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.24em] text-[#8B6B3F]">Project highlights</p>
            {project.highlights.length > 0 ? (
              <ul className="border-t border-[#17251F]/15">
                {project.highlights.map((item) => <li key={item} className="flex items-center gap-3 border-b border-[#17251F]/15 py-4 text-sm text-[#17251F]/75"><Check size={15} className="shrink-0 text-[#8B6B3F]" />{item}</li>)}
              </ul>
            ) : (
              <div className="border-t border-[#17251F]/15 py-5 text-sm leading-7 text-[#17251F]/60">A live preview and feature breakdown for this project haven’t been added yet. Contact me to discuss the system or arrange a walkthrough.</div>
            )}
            <div className="mt-6 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="border border-[#17251F]/15 px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-[#17251F]/55">{tag}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#17251F]/10 bg-[#E9E5DB] px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-[10px] uppercase tracking-[0.24em] text-[#8B6B3F]">Preview</p><h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.035em]">{isHotel ? "Explore the live project." : "Interface concept."}</h2></div>
            {isHotel && <p className="max-w-md text-xs leading-6 text-[#17251F]/55">These live previews are interactive. Use the separate links above if an embedded page doesn’t load in your browser.</p>}
          </div>
          {isHotel ? (
            <div className="grid gap-5 xl:grid-cols-2">
              <LivePreview title="Regal Empire guest website" url={project.websiteUrl} icon={Globe2} />
              <LivePreview title="Hotel staff portal" url={project.adminUrl} icon={LockKeyhole} />
            </div>
          ) : (
            <ProjectPreview project={project} detail={previewDetail} />
          )}
        </div>
      </section>

      <footer className="bg-[#17251F] px-6 py-7 text-[#F4F0E7] sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center"><p className="text-xs text-white/55">{portfolio.name} · {portfolio.role}</p><Link to="/#work" className="inline-flex items-center gap-2 text-xs text-[#D1B37C] hover:text-white"><ArrowLeft size={13} /> Back to all projects</Link></div>
      </footer>
    </main>
  );
}
