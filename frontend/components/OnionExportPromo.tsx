"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export const OnionExportPromo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#F8F0E5] px-4 py-16 sm:px-6 sm:py-20"
    >
      <motion.div
        aria-hidden="true"
        className="absolute -left-16 top-10 h-52 w-52 rounded-full border border-[#650D20]/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] border border-[#650D20]/10 bg-white/55 p-6 shadow-[0_24px_70px_rgba(101,13,32,0.10)] backdrop-blur-sm md:grid-cols-[1.05fr_.95fr] md:p-10">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75 }}
        >
          <div className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#F36B13]">
            Veltrix Global Trading
          </div>
          <h2 className="mb-5 font-serif text-3xl font-bold leading-tight text-[#650D20] sm:text-4xl md:text-5xl">
            Fresh Onion Exports from India
          </h2>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-[#5C4A32] sm:text-lg">
            Discover our premium range of fresh whole red and white onions, presented for international buyers.
          </p>
          <Link
            href="/onion-exports"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#650D20] px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#7B1230] hover:shadow-xl"
          >
            Explore Onion Exports <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="grid grid-cols-2 gap-3 sm:gap-5"
        >
          <div className="overflow-hidden rounded-[1.5rem] border-4 border-white shadow-xl">
            <Image
              src="/onion/onion-red.webp"
              alt="Fresh red onions"
              width={800}
              height={790}
              sizes="(max-width: 768px) 50vw, 28vw"
              className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-80"
            />
          </div>
          <div className="mt-8 overflow-hidden rounded-[1.5rem] border-4 border-white shadow-xl">
            <Image
              src="/onion/onion-white.webp"
              alt="Fresh white onions"
              width={800}
              height={790}
              sizes="(max-width: 768px) 50vw, 28vw"
              className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-80"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
