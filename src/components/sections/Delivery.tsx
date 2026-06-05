"use client";

import { motion } from "framer-motion";
import { Truck, Wrench, MapPin, type LucideIcon } from "lucide-react";
import { deliveryHighlights, ui } from "@/data/content";
import { Reveal } from "@/components/ui/AnimatedSection";

const iconMap: Record<string, LucideIcon> = {
  Truck,
  Wrench,
  MapPin,
};

export default function Delivery() {
  return (
    <section
      id="delivery"
      className="section-padding bg-surface-dark text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 24px,
              rgba(77,163,255,0.25) 24px,
              rgba(77,163,255,0.25) 25px
            )`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <Reveal className="text-center mb-16">
          <span className="text-brand-light font-semibold text-sm tracking-widest uppercase mb-4 block">
            {ui.delivery.label}
          </span>
          <h2 className="section-title text-white mb-6">
            {ui.delivery.title}{" "}
            <span className="gradient-text">{ui.delivery.titleHighlight}</span>
          </h2>
          <p className="section-subtitle mx-auto text-white/60">
            {ui.delivery.subtitle}
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {deliveryHighlights.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-8 group hover:shadow-glow transition-shadow duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={26} className="text-white" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3 group-hover:text-brand-light transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
