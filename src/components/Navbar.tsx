import { motion } from "motion/react";
import { Plus, BrainCircuit } from "lucide-react";
import { LogoMark } from "./LogoMark";

export function Navbar() {
  return (
    <motion.nav
      className="fixed top-0 left-0 w-full p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 z-50 pointer-events-none"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Left side */}
      <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-display font-medium tracking-tight text-[18px] text-brand-navy">
            Ludolf Labs
          </span>
        </div>

        {/* Menu pill */}
        <button className="flex items-center bg-brand-navy hover:bg-brand-blue text-white p-1 pr-5 gap-2.5 rounded-full transition-all duration-200 cursor-pointer text-[12px] font-medium border border-black/[0.03]">
          <span className="w-9 h-9 rounded-full bg-white text-brand-navy flex items-center justify-center">
            <Plus size={14} strokeWidth={2.2} />
          </span>
          Menu
        </button>

        {/* Metadata info pill */}
        <div className="hidden md:flex items-center bg-[#F4F4F6] border border-black/[0.03] rounded-full px-6 h-11 select-none text-[11.5px] font-normal text-black/60 gap-5">
          <span>Arquitetura de Software</span>
          <span className="w-px h-4 bg-black/15 block" />
          <span>Soluções Digitais</span>
        </div>
      </div>

      {/* Right side */}
      <div className="pointer-events-auto flex items-center">
        <div className="flex items-center bg-[#F4F4F6] hover:bg-[#EAEAEF] transition-colors rounded-full p-1 pr-6 gap-3.5 border border-black/[0.03] cursor-default">
          <span className="w-9 h-9 rounded-full bg-brand-navy text-white flex items-center justify-center">
            <BrainCircuit size={15} strokeWidth={1.8} />
          </span>
          <span className="text-[11px] font-medium text-black/70 select-none">
            IA aplicada aos negócios
          </span>
        </div>
      </div>
    </motion.nav>
  );
}
