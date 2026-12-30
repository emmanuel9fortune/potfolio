import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Work", "#work"],
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 py-4 sm:px-6" data-aos="fade-up">
      <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between border border-[#111827]/10 bg-[#F4F6FA]/95 px-5 shadow-[0_8px_30px_rgba(23,37,31,0.06)] backdrop-blur-xl sm:px-7">
        <a
          href="#top"
          className="flex flex-col text-[#111827]"
        >
          <span className="font-serif text-2xl leading-none tracking-[-0.05em]">ELVN<span className="text-[#FF7759]">.</span></span>
          <span className="mt-1 text-[8px] uppercase tracking-[0.17em] text-[#111827]/45">Software development</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-xs text-[#111827]/65 transition hover:text-[#FF7759]"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden border border-[#111827]/20 px-4 py-2 text-xs text-[#111827] transition hover:border-[#FF7759] hover:text-[#FF7759] md:block"
        >
          Let's talk
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="text-[#111827] md:hidden"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {open && (
        <div className="mx-2 mt-2 border border-[#111827]/10 bg-[#F4F6FA] p-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-5">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="text-lg text-[#111827]/75"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
