"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronRight, Check } from "lucide-react";
import { productCategories, ui } from "@/data/content";
import { Reveal } from "@/components/ui/AnimatedSection";

export default function Products() {
  const [activeId, setActiveId] = useState(productCategories[0].id);
  const active = productCategories.find((p) => p.id === activeId)!;

  return (
    <section id="products" className="section-padding bg-surface-dark text-white">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <span className="text-brand-light font-semibold text-sm tracking-widest uppercase mb-4 block">
            {ui.products.label}
          </span>
          <h2 className="section-title text-white mb-6">
            {ui.products.title}{" "}
            <span className="gradient-text">{ui.products.titleHighlight}</span>
          </h2>
          <p className="section-subtitle mx-auto text-white/60">
            {ui.products.subtitle}
          </p>
        </Reveal>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {productCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveId(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeId === cat.id
                  ? "bg-gradient-brand text-white shadow-glow"
                  : "glass text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-10 items-center"
          >
            <div className="relative group">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/60 to-transparent" />
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                {active.gallery.map((img, i) => (
                  <motion.div
                    key={img}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative aspect-square rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-brand-light transition-all"
                  >
                    <Image
                      src={img}
                      alt={`${active.title} gallery ${i + 1}`}
                      fill
                      sizes="(max-width: 1024px) 33vw, 200px"
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
                {active.title}
              </h3>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                {active.description}
              </p>

              <div className="glass rounded-2xl p-6 mb-8">
                <h4 className="font-semibold text-brand-light mb-4 text-sm tracking-wider uppercase">
                  {ui.products.specs}
                </h4>
                <ul className="space-y-3">
                  {active.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-3 text-white/80">
                      <span className="w-6 h-6 rounded-full bg-brand/20 flex items-center justify-center shrink-0">
                        <Check size={14} className="text-brand-light" />
                      </span>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className="btn-primary inline-flex group"
              >
                {ui.products.getQuote}
                <ChevronRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {productCategories.slice(0, 4).map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              onClick={() => setActiveId(cat.id)}
              className="glass rounded-2xl overflow-hidden cursor-pointer group"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h4 className="font-display font-semibold text-lg group-hover:text-brand-light transition-colors">
                  {cat.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
