"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { motion, useInView } from "framer-motion";
import {
  Box,
  Check,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  Handshake,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Sprout,
} from "lucide-react";
import { useRef, type ReactNode } from "react";

const onion = "#650D20";
const orange = "#F36B13";

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const specifications = [
  ["Product category", "Fresh whole onions"],
  ["Available varieties", "Red onions and white onions"],
  ["Product form", "Whole, unprocessed onions"],
  ["Intended application", "Culinary and food preparation"],
  ["Size and grading", "To be discussed according to product availability and buyer requirements"],
  ["Packaging", "Customisable according to buyer needs"],
  ["Order-specific requirements", "To be confirmed during enquiry"],
];

const orderSteps = [
  { icon: Sprout, title: "Product Selection", text: "Choose red onions or white onions." },
  { icon: ClipboardCheck, title: "Specification Discussion", text: "Discuss the required product details." },
  { icon: PackageCheck, title: "Packing Requirements", text: "Communicate preferred packaging needs." },
  { icon: FileCheck2, title: "Order Enquiry", text: "Share order and destination requirements." },
  { icon: Handshake, title: "Order Coordination", text: "Confirm the agreed details before proceeding." },
];

export function OnionExportPage() {
  const scrollToProducts = () => {
    document.getElementById("onion-products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F0E5] text-[#2C2416]">
      <Navbar />

      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-24">
        <Image
          src="/onion/onion-hero.webp"
          alt="Fresh red and white onions ready for export"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F0E5]/95 via-[#F8F0E5]/78 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85 }}
            className="max-w-2xl"
          >
            <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#F36B13]">
              <span className="h-px w-12 bg-[#F36B13]" />
              Veltrix Global Trading
            </div>
            <h1 className="font-serif text-5xl font-bold leading-[0.95] text-[#650D20] sm:text-6xl lg:text-8xl">
              Fresh Onion Exports
            </h1>
            <h2 className="mt-5 text-2xl font-semibold text-[#12344A] sm:text-3xl">
              Red &amp; White Onions from India
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#5C4A32]">
              Connecting Indian Produce with Global Markets.
            </p>
            <button
              type="button"
              onClick={scrollToProducts}
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#650D20] px-7 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-[#7B1230] hover:shadow-xl"
            >
              Explore Products <span className="ml-3" aria-hidden="true">→</span>
            </button>
          </motion.div>
        </div>
      </section>

      <section className="bg-white/60 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="mb-4 h-px w-20 bg-[#F36B13]" />
            <h2 className="font-serif text-4xl font-bold leading-tight text-[#650D20] sm:text-5xl">
              Your Partner in Onion Trade
            </h2>
            <p className="mt-6 text-base leading-8 text-[#5C4A32] sm:text-lg">
              Veltrix Global Trading is presenting its fresh onion product range to buyers seeking red and white onions from India.
            </p>
            <p className="mt-4 text-base leading-8 text-[#5C4A32] sm:text-lg">
              We welcome enquiries from international importers, wholesalers, distributors, and businesses interested in discussing their fresh onion requirements.
            </p>
            <div className="mt-8">
              <h3 className="font-serif text-2xl font-bold text-[#650D20]">Our Product Focus</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {["Fresh Red Onions", "Fresh White Onions"].map((item) => (
                  <span key={item} className="rounded-full border border-[#650D20]/15 bg-[#F8F0E5] px-5 py-3 text-sm font-bold text-[#650D20]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#650D20]/10 shadow-[0_28px_70px_rgba(101,13,32,.14)]">
              <Image src="/onion/onion-partner.webp" alt="Fresh red and white onions" width={1600} height={1130} sizes="(max-width: 1024px) 100vw, 50vw" className="h-[420px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[520px]" />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="onion-products" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-12 text-center">
            <div className="text-xs font-bold uppercase tracking-[0.28em] text-[#F36B13]">Premium whole onions</div>
            <h2 className="mt-3 font-serif text-4xl font-bold text-[#650D20] sm:text-5xl">Our Fresh Onion Range</h2>
            <div className="mx-auto mt-5 h-px w-32 bg-[#F36B13]" />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { title: "Fresh Red Onions", image: "/onion/onion-red.webp", text: "Fresh whole red onions for culinary and food preparation requirements. Product details can be discussed according to buyer needs." },
              { title: "Fresh White Onions", image: "/onion/onion-white.webp", text: "Fresh whole white onions for culinary and food preparation requirements. Product details can be discussed according to buyer needs." },
            ].map((product, index) => (
              <Reveal key={product.title} delay={index * 0.12}>
                <article className="group overflow-hidden rounded-[1.75rem] border border-[#650D20]/10 bg-white shadow-[0_22px_55px_rgba(101,13,32,.10)] transition-all duration-500 hover:-translate-y-2">
                  <div className="overflow-hidden">
                    <Image src={product.image} alt={product.title} width={800} height={790} sizes="(max-width: 768px) 100vw, 50vw" className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96" />
                  </div>
                  <div className="p-6 sm:p-8">
                    <h3 className="font-serif text-3xl font-bold text-[#650D20]">{product.title}</h3>
                    <p className="mt-4 leading-7 text-[#5C4A32]">{product.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#650D20] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-10">
            <h2 className="font-serif text-4xl font-bold text-white sm:text-5xl">Product Specifications</h2>
          </Reveal>
          <div className="grid items-stretch gap-8 lg:grid-cols-[1.25fr_.75fr]">
            <Reveal>
              <div className="w-full overflow-x-auto rounded-2xl bg-[#F8F0E5] shadow-2xl">
                <table className="w-full min-w-[620px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#7B1230] text-white">
                      <th className="px-5 py-4 font-serif text-lg">Specification</th>
                      <th className="px-5 py-4 font-serif text-lg">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specifications.map(([label, detail], index) => (
                      <tr key={label} className={index % 2 === 0 ? "bg-white" : "bg-[#F8F0E5]"}>
                        <td className="border-b border-[#650D20]/10 px-5 py-4 font-bold text-[#650D20]">{label}</td>
                        <td className="border-b border-[#650D20]/10 px-5 py-4 text-[#5C4A32]">{detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-5 text-sm text-[#F8F0E5]/80">
                <Check className="mr-2 inline h-4 w-4 text-[#F36B13]" />
                Final specifications are subject to confirmation for the requested product and order.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="hidden lg:block">
              <div className="h-full min-h-[520px] overflow-hidden rounded-2xl">
                <Image
                  src="/onion/onion-partner.webp"
                  alt="Fresh red and white onions"
                  width={1600}
                  height={1130}
                  sizes="40vw"
                  className="h-full min-h-[520px] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-10 text-center">
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#F36B13]">Packing available as per your needs</div>
            <h2 className="mt-3 font-serif text-4xl font-bold text-[#650D20] sm:text-5xl">Packaging, Tailored to Your Needs</h2>
            <p className="mx-auto mt-5 max-w-3xl leading-8 text-[#5C4A32]">
              Packaging requirements can be discussed and customised according to buyer preferences and order requirements, subject to confirmation of available options.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {[
              ["Red onions in mesh bags", "/onion/onion-mesh-red.webp"],
              ["White onions in mesh bags", "/onion/onion-mesh-white.webp"],
              ["Red onions in cartons", "/onion/onion-carton-red.webp"],
              ["White onions in cartons", "/onion/onion-carton-white.webp"],
            ].map(([label, image], index) => (
              <Reveal key={label} delay={index * 0.08}>
                <figure className="group overflow-hidden rounded-2xl border border-[#650D20]/10 bg-white shadow-lg">
                  <Image src={image} alt={label} width={385} height={290} sizes="(max-width: 768px) 50vw, 25vw" className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-64" />
                  <figcaption className="p-3 text-center text-sm font-bold text-[#650D20]">{label}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#650D20]/10 bg-white px-5 py-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <Box className="h-8 w-8 text-[#650D20]" />
              <strong className="text-sm uppercase tracking-[0.16em] text-[#650D20] sm:text-base">Custom packing requirements welcome</strong>
            </div>
            <span className="text-sm text-[#5C4A32]">Available formats, packing weights, materials and labelling to be confirmed during enquiry.</span>
          </Reveal>
        </div>
      </section>

      <section className="bg-white/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-12 text-center">
            <h2 className="font-serif text-4xl font-bold leading-tight text-[#650D20] sm:text-5xl">Every Order Starts With Your Requirements</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-5">
            {orderSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.08} className="relative">
                  {index < orderSteps.length - 1 && <div className="absolute left-full top-12 hidden h-px w-full bg-[#F36B13]/50 md:block" />}
                  <motion.div
                    whileInView={{ opacity: 1, scale: 1 }}
                    initial={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="relative z-10 h-full rounded-2xl border border-[#650D20]/10 bg-[#F8F0E5] p-5 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#650D20] text-white shadow-lg">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="mt-4 text-xs font-bold text-[#F36B13]">0{index + 1}</div>
                    <h3 className="mt-2 font-serif text-xl font-bold text-[#650D20]">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#5C4A32]">{step.text}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <h2 className="font-serif text-4xl font-bold leading-tight text-[#650D20] sm:text-5xl">Ready to Discuss Your Onion Requirements?</h2>
            <p className="mt-5 leading-8 text-[#5C4A32]">
              Veltrix Global Trading welcomes enquiries from international buyers interested in fresh whole red onions and white onions from India.
            </p>
            <div className="mt-8 space-y-4">
              {[
                ["01", "Product Enquiries", "Discuss the required onion variety and general product specifications."],
                ["02", "Packaging Requirements", "Share preferred packing arrangements for discussion and confirmation."],
                ["03", "Destination & Order Details", "Provide the intended destination, order requirements, and buyer-specific requirements."],
              ].map(([number, title, text]) => (
                <div key={number} className="flex gap-4 border-b border-[#650D20]/10 pb-4">
                  <span className="font-serif text-3xl font-bold text-[#650D20]">{number}</span>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#650D20]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#5C4A32]">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_30px_70px_rgba(101,13,32,.16)]">
              <Image src="/onion/onion-export.webp" alt="International onion export and global shipping" width={1000} height={1186} sizes="(max-width: 1024px) 100vw, 60vw" className="h-[520px] w-full object-cover sm:h-[620px]" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#650D20] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal>
            <h2 className="font-serif text-4xl font-bold sm:text-5xl">Let&apos;s Talk Onion Exports.</h2>
            <p className="mt-5 max-w-xl leading-8 text-white/80">
              Looking for fresh whole red or white onions from India? Contact Veltrix Global Trading to discuss your product and packaging requirements.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4"><MapPin className="h-5 w-5 text-[#F36B13]" /><span>Veltrix Global Trading — Chennai, Tamil Nadu, India</span></div>
              <a className="flex items-center gap-4 hover:text-[#F36B13]" href="tel:+919751274826"><Phone className="h-5 w-5 text-[#F36B13]" />+91 9751274826</a>
              <a className="flex items-center gap-4 hover:text-[#F36B13]" href="https://wa.me/919677404466" target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5 text-[#F36B13]" />+91 9677404466</a>
              <a className="flex items-center gap-4 hover:text-[#F36B13]" href="mailto:veltrix1726@gmail.com"><Mail className="h-5 w-5 text-[#F36B13]" />veltrix1726@gmail.com</a>
              <a className="flex items-center gap-4 hover:text-[#F36B13]" href="https://veltrixglobaltrading.in" target="_blank" rel="noopener noreferrer"><Globe2 className="h-5 w-5 text-[#F36B13]" />veltrixglobaltrading.in</a>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <Image src="/onion/onion-contact.webp" alt="Premium fresh onions" width={1000} height={1186} sizes="(max-width: 1024px) 100vw, 55vw" className="h-[430px] w-full rounded-[2rem] border-4 border-white/15 object-cover sm:h-[520px]" />
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
