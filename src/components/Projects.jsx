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
import LineMotif from "./LineMotif";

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
      <div className={`relative overflow-hidden bg-[#E5EAF2] ${compact ? "p-3 sm:p-4" : "p-4 sm:p-6 lg:p-8"}`}>
        <div className="mb-3 flex items-center justify-between px-1 text-[9px] uppercase tracking-[0.18em] text-[#111827]/50">
          <span>Live project preview</span>
          <span className="inline-flex items-center gap-1.5 text-[#2F8F9A]"><span className="h-1.5 w-1.5 rounded-full bg-[#2F8F9A]" /> Live site</span>
        </div>
        <div className="overflow-hidden border border-[#111827]/15 bg-[#FFFFFF] shadow-[0_16px_44px_rgba(23,37,31,0.12)]">
          <div className="flex h-8 items-center gap-1.5 border-b border-[#111827]/10 px-3">
            <i className="h-1.5 w-1.5 rounded-full bg-[#FF7759]" /><i className="h-1.5 w-1.5 rounded-full bg-[#111827]/15" /><i className="h-1.5 w-1.5 rounded-full bg-[#111827]/15" />
            <div className="ml-2 flex h-4 flex-1 items-center bg-[#EEF1F6] px-2 text-[7px] text-[#111827]/40">Regal Empire Luxury Hotel</div>
            <ExternalLink size={10} className="ml-1 text-[#111827]/40" />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-[#111827]">
            <iframe title="Live Regal Empire Luxury Hotel website preview" src={project.websiteUrl} loading="lazy" tabIndex={-1} className="pointer-events-none absolute left-0 top-0 h-[210%] w-[160%] origin-top-left scale-[0.625] border-0 bg-white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E5EAF2] ${compact ? "p-3 sm:p-4" : "p-4 sm:p-6 lg:p-8"}`}>
      <div className="mb-3 flex items-center justify-between px-1 text-[9px] uppercase tracking-[0.18em] text-[#111827]/50">
        <span>Visual concept · for illustration</span><span>{project.number} / Interface study</span>
      </div>
      <div className="overflow-hidden border border-[#111827]/10 bg-[#FFFFFF] shadow-[0_16px_44px_rgba(23,37,31,0.12)]">
        <div className="flex h-8 items-center gap-1.5 border-b border-[#111827]/10 px-3">
          <i className="h-1.5 w-1.5 rounded-full bg-[#FF7759]" /><i className="h-1.5 w-1.5 rounded-full bg-[#111827]/15" /><i className="h-1.5 w-1.5 rounded-full bg-[#111827]/15" />
          <div className="ml-2 flex h-4 flex-1 items-center bg-[#EEF1F6] px-2 text-[7px] text-[#111827]/40">{detail.app}</div>
        </div>
        <div className="grid min-h-[230px] grid-cols-[68px_1fr] sm:min-h-[270px] sm:grid-cols-[106px_1fr]">
          <aside className="bg-[#111827] px-2 py-3 sm:px-3">
            <div className="mb-4 flex items-center gap-1 px-0.5 text-[7px] font-medium text-[#F4F6FA] sm:mb-5 sm:px-1 sm:text-[8px]"><Icon size={11} className="shrink-0 text-[#7FE0E9]" />{detail.app}</div>
            <div className="space-y-1">
              {detail.nav.map((item, index) => <div key={item} className={`flex items-center gap-1 rounded-sm px-1 py-1.5 text-[7px] sm:gap-1.5 sm:px-1.5 sm:text-[8px] ${index === 0 ? "bg-white/10 text-[#F4F6FA]" : "text-[#F4F6FA]/45"}`}>{index === 0 ? <LayoutDashboard size={9} /> : index === 1 ? <UsersRound size={9} /> : <CalendarDays size={9} />}{item}</div>)}
            </div>
          </aside>
          <div className="min-w-0 p-2.5 sm:p-4">
            <div className="flex items-start justify-between"><div><p className="text-[7px] uppercase tracking-[0.16em] text-[#111827]/35">Overview</p><p className="mt-1 font-serif text-sm text-[#111827] sm:text-lg">Good morning</p></div><div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#7FE0E9]/25 text-[7px] text-[#111827] sm:h-7 sm:w-7">E</div></div>
            <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-2">
              {detail.cards.map(([label, value]) => <div key={label} className="border border-[#111827]/10 bg-white p-1.5 sm:p-2.5"><p className="text-[6px] text-[#111827]/45 sm:text-[7px]">{label}</p><p className="mt-1 font-serif text-xs text-[#111827] sm:text-base">{value}</p><div className="mt-1.5 h-0.5 w-2/3 bg-[#7FE0E9]/55" /></div>)}
            </div>
            <div className="mt-2.5 border border-[#111827]/10 bg-white p-2 sm:mt-3 sm:p-3">
              <div className="mb-2 flex items-center justify-between"><p className="text-[7px] font-medium text-[#111827] sm:text-[8px]">Recent activity</p><Search size={9} className="text-[#111827]/35" /></div>
              {detail.rows.map(([name, type]) => <div key={name} className="flex items-center justify-between border-t border-[#111827]/[0.07] py-1.5 text-[6px] sm:text-[7px]"><span className="text-[#111827]/65">{name}</span><span className="text-[#111827]/35">{type}</span></div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="site-line-grid site-line-grid-soft relative isolate bg-[#F6F7F4] px-5 py-20 text-[#111713] sm:px-8 lg:px-12 lg:py-28">
      <LineMotif className="line-motif-work" />
      <div className="relative z-[1] mx-auto max-w-[1440px]">
        <div className="mb-14 grid gap-7 border-b border-[#111713]/15 pb-8 md:grid-cols-[1fr_330px] md:items-end" data-aos="fade-up">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#68736B]">Selected work <span className="ml-2 text-[#A4AAA5]">/ 01 — 02</span></p>
            <h2 className="mt-4 max-w-4xl text-[clamp(3rem,7vw,6.8rem)] font-semibold leading-[.9] tracking-[-.08em]">Complex days.<br /><span className="text-[#68736B]">Clearer systems.</span></h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#565E58]">A closer look at two platforms shaped around real operational work, from the first guest booking to the details behind patient care.</p>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {portfolio.projects.map((project, index) => {
            const detail = projectPreviewDetails[index] ?? projectPreviewDetails[0];
            return (
              <Link key={project.title} to={`/projects/${project.slug}`} className={`group grid items-center gap-7 outline-offset-8 focus-visible:outline-[#89B929] lg:grid-cols-2 lg:gap-14 ${index % 2 ? "" : ""}`} aria-label={`View details for ${project.title}`}>
                <div className={`overflow-hidden rounded-md bg-[#E8EBE6] transition duration-500 group-hover:shadow-[0_28px_70px_rgba(17,23,19,.13)] ${index % 2 ? "lg:order-2" : ""}`} data-aos={index % 2 ? "fade-left" : "fade-right"}>
                  <ProjectPreview project={project} detail={detail} compact />
                </div>
                <article className={`px-1 py-3 ${index % 2 ? "lg:order-1" : ""}`} data-aos="fade-up" data-aos-delay="100">
                  <div className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#68736B]"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#E9ECE6] text-[#111713]">{project.number}</span>{project.type}<span className="h-px w-8 bg-[#111713]/20" /> Featured project</div>
                  <h3 className="max-w-xl text-[clamp(2.3rem,4.3vw,4.25rem)] font-semibold leading-[.96] tracking-[-.07em]">{project.title}</h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-[#565E58] sm:text-base">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-x-2 gap-y-2">{project.tags.slice(0, 4).map((tag) => <span key={tag} className="rounded-full border border-[#111713]/15 px-3 py-1.5 text-[9px] font-medium text-[#48514A]">{tag}</span>)}</div>
                  <div className="mt-8 flex items-center gap-4 border-t border-[#111713]/15 pt-5">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-[#B8F34A] transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={18} /></span>
                    <span><span className="block text-sm font-semibold">Explore the project</span><span className="mt-1 block text-xs text-[#69716B]">Workflow, platform features & technical notes</span></span>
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
