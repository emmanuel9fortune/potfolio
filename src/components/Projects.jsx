import { ArrowUpRight, BedDouble, CalendarDays, ClipboardList, LayoutDashboard, Search, UsersRound } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { Link } from "react-router-dom";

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

export function ProjectPreview({ project, detail }) {
  const Icon = detail.icon;

  return (
    <div className="relative overflow-hidden border border-[#17251F]/10 bg-[#E9E5DB] p-4 sm:p-6 lg:p-8">
      <div className="mb-3 flex items-center justify-between px-1 text-[9px] uppercase tracking-[0.19em] text-[#17251F]/45 sm:mb-4">
        <span>Visual concept · for illustration</span>
        <span className="hidden sm:inline">{project.number} / Interface study</span>
      </div>
      <div className="overflow-hidden border border-[#17251F]/10 bg-[#FBFAF7] shadow-[0_18px_50px_rgba(23,37,31,0.08)]">
        <div className="flex h-10 items-center gap-1.5 border-b border-[#17251F]/10 px-3 sm:h-12 sm:px-4">
          <i className="h-1.5 w-1.5 rounded-full bg-[#D1B37C]" />
          <i className="h-1.5 w-1.5 rounded-full bg-[#17251F]/15" />
          <i className="h-1.5 w-1.5 rounded-full bg-[#17251F]/15" />
          <div className="ml-3 flex h-5 flex-1 items-center rounded-sm bg-[#F1EFE9] px-2 text-[8px] text-[#17251F]/40 sm:ml-5 sm:h-6">{detail.app}</div>
        </div>
        <div className="grid min-h-[245px] grid-cols-[78px_1fr] sm:min-h-[295px] sm:grid-cols-[130px_1fr]">
          <aside className="bg-[#17251F] px-2 py-3 sm:px-3 sm:py-4">
            <div className="mb-5 flex items-center gap-1.5 px-1 text-[8px] font-medium text-[#F4F0E7] sm:mb-7 sm:gap-2 sm:px-2 sm:text-[9px]"><Icon size={12} className="text-[#D1B37C] sm:h-[14px] sm:w-[14px]" /> {detail.app}</div>
            <div className="space-y-1.5">
              {detail.nav.map((item, index) => (
                <div key={item} className={`flex items-center gap-1.5 rounded-sm px-1.5 py-1.5 text-[8px] sm:gap-2 sm:px-2 sm:py-2 sm:text-[9px] ${index === 0 ? "bg-white/10 text-[#F4F0E7]" : "text-[#F4F0E7]/45"}`}>
                  {index === 0 ? <LayoutDashboard size={11} /> : index === 1 ? <UsersRound size={11} /> : <CalendarDays size={11} />}{item}
                </div>
              ))}
            </div>
          </aside>
          <div className="min-w-0 p-3 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div><p className="text-[8px] uppercase tracking-[0.18em] text-[#17251F]/35">Overview</p><p className="mt-1 font-serif text-base text-[#17251F] sm:text-xl">Good morning</p></div>
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D1B37C]/20 text-[8px] text-[#17251F] sm:h-8 sm:w-8 sm:text-[9px]">E</div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-5 sm:gap-2.5">
              {detail.cards.map(([label, value]) => <div key={label} className="border border-[#17251F]/10 bg-white p-2 sm:p-3"><p className="text-[7px] text-[#17251F]/45 sm:text-[8px]">{label}</p><p className="mt-1 font-serif text-sm text-[#17251F] sm:text-lg">{value}</p><div className="mt-2 h-1 w-2/3 bg-[#D1B37C]/55" /></div>)}
            </div>
            <div className="mt-3 border border-[#17251F]/10 bg-white p-2.5 sm:mt-4 sm:p-3.5">
              <div className="mb-2.5 flex items-center justify-between"><p className="text-[8px] font-medium text-[#17251F] sm:text-[9px]">Recent activity</p><Search size={11} className="text-[#17251F]/35" /></div>
              {detail.rows.map(([name, type]) => <div key={name} className="flex items-center justify-between border-t border-[#17251F]/[0.07] py-2 text-[7px] sm:text-[8px]"><span className="text-[#17251F]/65">{name}</span><span className="text-[#17251F]/35">{type}</span></div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="bg-[#F4F0E7] px-6 py-24 text-[#17251F] sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-7 border-b border-[#17251F]/15 pb-9 md:flex-row md:items-end" data-aos="fade-up">
          <div><p className="text-[10px] uppercase tracking-[0.28em] text-[#8B6B3F]">Systems index · 01—02</p><h2 className="mt-4 font-serif text-[clamp(3rem,6.5vw,6rem)] font-normal leading-[0.95] tracking-[-0.055em] text-[#17251F]">From guest stays<br /><span className="italic text-[#8B6B3F]">to patient care.</span></h2></div>
          <p className="max-w-sm text-sm leading-7 text-[#17251F]/60">Two different environments, one focus: software that makes the everyday work easier to manage.</p>
        </div>
        <div className="space-y-16 lg:space-y-24">
          {portfolio.projects.map((project, index) => {
            const detail = projectPreviewDetails[index] ?? projectPreviewDetails[0];
            return (
              <Link key={project.title} to={`/projects/${project.slug}`} className="group block outline-offset-8 focus-visible:outline-[#8B6B3F]" aria-label={`View details for ${project.title}`}>
                <article className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12" data-aos="fade-up">
                  <div className="transition duration-300 group-hover:shadow-[0_18px_50px_rgba(23,37,31,0.12)]"><ProjectPreview project={project} detail={detail} /></div>
                  <div className="py-1 lg:py-5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#8B6B3F]">{project.number} <span className="px-2 text-[#17251F]/25">/</span> {project.type}</p>
                  <h3 className="mt-4 max-w-lg font-serif text-3xl leading-[1.05] tracking-[-0.035em] text-[#17251F] sm:text-4xl">{project.title}</h3>
                  <p className="mt-5 max-w-lg text-sm leading-7 text-[#17251F]/60">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="border border-[#17251F]/15 px-3 py-1.5 text-[9px] uppercase tracking-[0.13em] text-[#17251F]/60">{tag}</span>)}</div>
                    <span className="mt-8 inline-flex items-center gap-2 border-b border-[#17251F]/25 pb-2 text-xs uppercase tracking-[0.14em] text-[#17251F] transition group-hover:border-[#8B6B3F] group-hover:text-[#8B6B3F]">View project details <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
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
