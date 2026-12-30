import {
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  Search,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { portfolio } from "../data/portfolio";

export const projectPreviewDetails = [
  {
    app: "Hospitality desk",
    icon: BedDouble,
    nav: ["Overview", "Rooms", "Reservations", "Guests"],
    cards: [["Rooms", "—"], ["Arrivals", "—"], ["Occupancy", "—"]],
    rows: [["Room overview", "Room status"], ["Reservations", "Guest details"], ["Daily activity", "Front desk"]],
  },
  {
    app: "Care desk",
    icon: ClipboardList,
    nav: ["Overview", "Patients", "Appointments", "Records"],
    cards: [["Patients", "—"], ["Appointments", "—"], ["Records", "—"]],
    rows: [["Patient overview", "Visit details"], ["Appointments", "Care team"], ["Daily activity", "Reception"]],
  },
];

export function ProjectPreview({ project, detail, compact = false }) {
  const Icon = detail.icon;

  if (project.websiteUrl) {
    return (
      <div className={`relative overflow-hidden bg-[#E9E5DB] ${compact ? "p-3 sm:p-4" : "p-4 sm:p-6 lg:p-8"}`}>
        <div className="mb-3 flex items-center justify-between px-1 text-[9px] uppercase tracking-[0.18em] text-[#17251F]/50">
          <span>Live project preview</span>
          <span className="inline-flex items-center gap-1.5 text-[#436C57]"><span className="h-1.5 w-1.5 rounded-full bg-[#436C57]" /> Live site</span>
        </div>
        <div className="overflow-hidden border border-[#17251F]/15 bg-[#FBFAF7] shadow-[0_16px_44px_rgba(23,37,31,0.12)]">
          <div className="flex h-8 items-center gap-1.5 border-b border-[#17251F]/10 px-3">
            <i className="h-1.5 w-1.5 rounded-full bg-[#B37B4A]" /><i className="h-1.5 w-1.5 rounded-full bg-[#17251F]/15" /><i className="h-1.5 w-1.5 rounded-full bg-[#17251F]/15" />
            <div className="ml-2 flex h-4 flex-1 items-center bg-[#F1EFE9] px-2 text-[7px] text-[#17251F]/40">Regal Empire Luxury Hotel</div>
            <ExternalLink size={10} className="ml-1 text-[#17251F]/40" />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-[#17251F]">
            <iframe title="Live Regal Empire Luxury Hotel website preview" src={project.websiteUrl} loading="lazy" tabIndex={-1} className="pointer-events-none absolute left-0 top-0 h-[210%] w-[160%] origin-top-left scale-[0.625] border-0 bg-white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9E5DB] ${compact ? "p-3 sm:p-4" : "p-4 sm:p-6 lg:p-8"}`}>
      <div className="mb-3 flex items-center justify-between px-1 text-[9px] uppercase tracking-[0.18em] text-[#17251F]/50">
        <span>Visual concept · for illustration</span><span>{project.number} / Interface study</span>
      </div>
      <div className="overflow-hidden border border-[#17251F]/10 bg-[#FBFAF7] shadow-[0_16px_44px_rgba(23,37,31,0.12)]">
        <div className="flex h-8 items-center gap-1.5 border-b border-[#17251F]/10 px-3">
          <i className="h-1.5 w-1.5 rounded-full bg-[#B37B4A]" /><i className="h-1.5 w-1.5 rounded-full bg-[#17251F]/15" /><i className="h-1.5 w-1.5 rounded-full bg-[#17251F]/15" />
          <div className="ml-2 flex h-4 flex-1 items-center bg-[#F1EFE9] px-2 text-[7px] text-[#17251F]/40">{detail.app}</div>
        </div>
        <div className="grid min-h-[230px] grid-cols-[68px_1fr] sm:min-h-[270px] sm:grid-cols-[106px_1fr]">
          <aside className="bg-[#17251F] px-2 py-3 sm:px-3">
            <div className="mb-4 flex items-center gap-1 px-0.5 text-[7px] font-medium text-[#F4F0E7] sm:mb-5 sm:px-1 sm:text-[8px]"><Icon size={11} className="shrink-0 text-[#D1B37C]" />{detail.app}</div>
            <div className="space-y-1">
              {detail.nav.map((item, index) => <div key={item} className={`flex items-center gap-1 rounded-sm px-1 py-1.5 text-[7px] sm:gap-1.5 sm:px-1.5 sm:text-[8px] ${index === 0 ? "bg-white/10 text-[#F4F0E7]" : "text-[#F4F0E7]/45"}`}>{index === 0 ? <LayoutDashboard size={9} /> : index === 1 ? <UsersRound size={9} /> : <CalendarDays size={9} />}{item}</div>)}
            </div>
          </aside>
          <div className="min-w-0 p-2.5 sm:p-4">
            <div className="flex items-start justify-between"><div><p className="text-[7px] uppercase tracking-[0.16em] text-[#17251F]/35">Overview</p><p className="mt-1 font-serif text-sm text-[#17251F] sm:text-lg">Good morning</p></div><div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D1B37C]/25 text-[7px] text-[#17251F] sm:h-7 sm:w-7">E</div></div>
            <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-2">
              {detail.cards.map(([label, value]) => <div key={label} className="border border-[#17251F]/10 bg-white p-1.5 sm:p-2.5"><p className="text-[6px] text-[#17251F]/45 sm:text-[7px]">{label}</p><p className="mt-1 font-serif text-xs text-[#17251F] sm:text-base">{value}</p><div className="mt-1.5 h-0.5 w-2/3 bg-[#D1B37C]/55" /></div>)}
            </div>
            <div className="mt-2.5 border border-[#17251F]/10 bg-white p-2 sm:mt-3 sm:p-3">
              <div className="mb-2 flex items-center justify-between"><p className="text-[7px] font-medium text-[#17251F] sm:text-[8px]">Recent activity</p><Search size={9} className="text-[#17251F]/35" /></div>
              {detail.rows.map(([name, type]) => <div key={name} className="flex items-center justify-between border-t border-[#17251F]/[0.07] py-1.5 text-[6px] sm:text-[7px]"><span className="text-[#17251F]/65">{name}</span><span className="text-[#17251F]/35">{type}</span></div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative overflow-hidden bg-[#17251F] px-6 py-24 text-[#F4F0E7] sm:px-10 lg:px-16 lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-16 h-[28rem] w-[28rem] rounded-full border border-[#D1B37C]/10" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 grid gap-7 border-b border-white/15 pb-9 md:grid-cols-[1fr_340px] md:items-end" data-aos="fade-up">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#D1B37C]">Systems index · 01—02</p>
            <h2 className="mt-4 font-serif text-[clamp(3rem,6.5vw,6rem)] font-normal leading-[0.95] tracking-[-0.055em] text-[#F4F0E7]">From guest stays<br /><span className="italic text-[#D1B37C]">to patient care.</span></h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#F4F0E7]/55">Two different environments, one focus: software that makes the everyday work easier to manage.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {portfolio.projects.map((project, index) => {
            const detail = projectPreviewDetails[index] ?? projectPreviewDetails[0];
            return (
              <Link key={project.title} to={`/projects/${project.slug}`} className="group block outline-offset-8 focus-visible:outline-[#D1B37C]" aria-label={`View details for ${project.title}`}>
                <article className="h-full overflow-hidden border border-white/10 bg-[#F4F0E7] text-[#17251F] transition duration-500 group-hover:-translate-y-1 group-hover:border-[#D1B37C]/45 group-hover:shadow-[0_22px_60px_rgba(0,0,0,0.2)]" data-aos="fade-up" data-aos-delay={index * 100}>
                  <ProjectPreview project={project} detail={detail} compact />
                  <div className="px-5 pb-6 pt-2 sm:px-7 sm:pb-8">
                    <div className="flex items-center justify-between border-t border-[#17251F]/15 pt-4 text-[9px] uppercase tracking-[0.18em] text-[#8B6B3F]"><span>{project.number} / {project.type}</span><ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div>
                    <h3 className="mt-4 font-serif text-2xl font-normal leading-tight tracking-[-0.035em] sm:text-3xl">{project.title}</h3>
                    <p className="mt-3 max-w-lg text-xs leading-6 text-[#17251F]/60 sm:text-sm">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="border border-[#17251F]/15 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.12em] text-[#17251F]/55">{tag}</span>)}</div>
                    <span className="mt-6 inline-flex items-center gap-2 border-b border-[#17251F]/25 pb-1.5 text-[9px] uppercase tracking-[0.16em] transition group-hover:border-[#8B6B3F] group-hover:text-[#8B6B3F]">Open project file <ArrowUpRight size={12} /></span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
