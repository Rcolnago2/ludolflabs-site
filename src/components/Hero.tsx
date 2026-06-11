import { motion } from "motion/react";

export function Hero() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 md:px-12 relative z-10">
      <div className="text-center w-full max-w-7xl px-4 mt-24 md:mt-0 translate-y-10 md:translate-y-14">
        <motion.div
          className="flex flex-col items-center justify-center select-none"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <h1 className="font-display text-[13vw] md:text-[7vw] lg:text-[5.2vw] font-medium tracking-tight text-brand-navy leading-[0.9]">
            Ludolf Labs
          </h1>

          <h2 className="font-display text-[9vw] md:text-[5.8vw] lg:text-[4.6vw] leading-[0.9] mt-2 md:mt-3">
            <span className="text-black/25 font-light tracking-tight mr-1.5 md:mr-2">
              architecture
            </span>
            <span className="text-brand-navy font-medium tracking-tight">
              made intelligent
            </span>
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-[15px] md:text-[18px] leading-[1.45] text-black/55 font-normal tracking-tight">
            Arquitetura de software, desenvolvimento de soluções digitais e
            inteligência artificial aplicada aos negócios.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button className="rounded-full bg-brand-navy text-white px-7 py-3.5 text-[12px] font-medium hover:bg-brand-blue transition-all duration-300 active:scale-95 cursor-pointer">
              Falar com a Ludolf Labs
            </button>
            <button className="rounded-full bg-white text-brand-navy border border-brand-navy/15 px-7 py-3.5 text-[12px] font-medium hover:border-brand-navy hover:bg-brand-gray transition-all duration-300 active:scale-95 cursor-pointer">
              Conhecer serviços
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
