import { ArrowUp, Code2, MessageCircle } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-[#F6F7F4] px-6 pb-7 text-[#111713] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-t border-[#111713]/15 pt-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="overflow-hidden rounded-md bg-white"><img src="/elvn-enterprise-logo.png" alt="Elvn Enterprise" className="h-14 w-40 object-cover" /></span>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#111713]/45">Software systems · Nigeria</p>
          </div>
          <div className="flex items-center gap-2">
            <a href={`https://wa.me/${portfolio.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp at +234 706 717 2161" className="flex h-10 w-10 items-center justify-center border border-[#111713]/15 text-[#111713]/60 transition hover:border-[#89B929] hover:text-[#89B929]"><MessageCircle size={16} /></a>
            <a href={portfolio.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="flex h-10 w-10 items-center justify-center border border-[#111713]/15 text-[#111713]/60 transition hover:border-[#89B929] hover:text-[#89B929]"><Code2 size={16} /></a>
            <a href="#top" aria-label="Back to top" className="ml-2 flex h-10 w-10 items-center justify-center border border-[#111713]/15 text-[#111713]/60 transition hover:border-[#89B929] hover:text-[#89B929]"><ArrowUp size={15} /></a>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-x-5 gap-y-2 text-[9px] uppercase tracking-[0.17em] text-[#111713]/40"><span>© {new Date().getFullYear()} {portfolio.name}</span><span>Business registration no. {portfolio.contact.businessRegistration}</span><span>Designed and built with React</span></div>
      </div>
    </footer>
  );
}
