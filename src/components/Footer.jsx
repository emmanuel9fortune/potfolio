import { ArrowUp, Github } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-[#E9E5DB] px-6 pb-7 text-[#17251F] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-t border-[#17251F]/15 pt-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div><p className="font-serif text-xl">{portfolio.name}</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#17251F]/45">Software developer · Nigeria</p></div>
          <div className="flex items-center gap-2">
            <a href={portfolio.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="flex h-10 w-10 items-center justify-center border border-[#17251F]/15 text-[#17251F]/60 transition hover:border-[#8B6B3F] hover:text-[#8B6B3F]"><Github size={16} /></a>
            <a href="#top" aria-label="Back to top" className="ml-2 flex h-10 w-10 items-center justify-center border border-[#17251F]/15 text-[#17251F]/60 transition hover:border-[#8B6B3F] hover:text-[#8B6B3F]"><ArrowUp size={15} /></a>
          </div>
        </div>
        <div className="mt-8 flex justify-between text-[9px] uppercase tracking-[0.17em] text-[#17251F]/40"><span>© {new Date().getFullYear()} {portfolio.name}</span><span>Designed and built with React</span></div>
      </div>
    </footer>
  );
}
