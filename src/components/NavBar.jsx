import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Work", "#work"],
    ["About", "#approach"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4" data-aos="fade-down">
      <nav className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between rounded-full border border-[#111713]/10 bg-[#F6F7F4]/90 px-5 shadow-[0_8px_30px_rgba(17,23,19,.06)] backdrop-blur-xl sm:px-7">
        <a
          href="#top"
          className="flex flex-col text-[#111827]"
        >
          <span className="font-sans text-xl font-bold leading-none tracking-[-0.07em]">ELVN<span className="text-[#89B929]">.</span></span>
          <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.17em] text-[#111713]/45">Software systems</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-xs font-medium text-[#111713]/65 transition hover:text-[#111713]"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full bg-[#111713] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#354037] md:block"
        >
          Let's talk
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="text-[#111713] md:hidden"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {open && (
        <div className="mx-2 mt-2 rounded-2xl border border-[#111713]/10 bg-[#F6F7F4] p-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-5">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="text-lg text-[#111713]/75"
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
