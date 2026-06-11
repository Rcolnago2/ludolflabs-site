import { motion } from "motion/react";

const tags = ["Front, Back & Mobile", "Integrações", "DevOps & IA"];

export function FooterInfo() {
  return (
    <footer className="w-full relative z-30 px-8 py-10 md:px-16 md:py-14 bg-gradient-to-t from-white via-white/85 to-transparent">
      <motion.div
        className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Left text block */}
        <div className="max-w-[320px] md:max-w-[380px]">
          <p className="text-[11.5px] font-medium text-black/50 mb-2">
            Consultoria Especializada
          </p>
          <p className="text-[19px] md:text-[21px] font-normal text-black leading-[1.15] tracking-tight">
            Arquitetura, desenvolvimento e inteligência aplicada para transformar
            desafios complexos em resultados concretos.
          </p>
        </div>

        {/* Vertical divider */}
        <div className="hidden lg:block w-px h-16 bg-black/[0.08]" />

        {/* Tag buttons */}
        <div className="flex flex-wrap gap-2.5">
          {tags.map((tag) => (
            <button
              key={tag}
              className="px-6 py-3.5 border border-black/15 hover:border-brand-navy text-black text-[11.5px] font-normal rounded-full bg-white hover:bg-brand-navy hover:text-white transition-all duration-300 cursor-pointer active:scale-95"
            >
              {tag}
            </button>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
