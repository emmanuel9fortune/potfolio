import { ArrowUpRight, Code2, MessageCircle } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#F6F7F4] px-5 py-20 text-[#111713] sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1440px] rounded-2xl bg-[#B8F34A] px-6 py-12 sm:px-12 sm:py-16 lg:px-16" data-aos="fade-up">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#36422F]">Let’s build something useful</p>
            <h2 className="mt-5 max-w-3xl text-[clamp(3rem,6.5vw,6rem)] font-semibold leading-[.92] tracking-[-.075em] text-[#111713]">Have a process<br /><span className="text-[#4E5D44]">worth improving?</span></h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[#293327]/75">Tell me what the day looks like now, and where you’d like software to help.</p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <a href={`https://wa.me/${portfolio.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#111713] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#354037]">
              <MessageCircle size={17} /> Chat on WhatsApp <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span className="text-xs font-medium text-[#293327]/75">+234 706 717 2161</span>
            <a href={portfolio.socials.github} target="_blank" rel="noreferrer" className="group inline-flex w-fit items-center gap-2 text-xs font-medium text-[#293327]/75 transition hover:text-[#111713]">
              <Code2 size={15} /> GitHub profile <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
        <p className="mt-8 border-t border-[#111713]/15 pt-4 text-[10px] font-semibold uppercase tracking-[.14em] text-[#36422F]">Business registration no. {portfolio.contact.businessRegistration}</p>
      </div>
    </section>
  );
}
