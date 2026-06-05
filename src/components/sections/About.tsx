"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { projectImages, stats, ui } from "@/data/content";
import { useCountUp } from "@/lib/utils";
import { Reveal, fadeInUp } from "@/components/ui/AnimatedSection";

function StatItem({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const { count, ref } = useCountUp(value, 2200);

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      className="text-center p-8 rounded-2xl glass-light hover:shadow-glass-lg transition-shadow duration-500"
    >
      <div className="font-display text-5xl md:text-6xl font-bold gradient-text mb-2">
        {count.toLocaleString("sq-AL")}
        {suffix}
      </div>
      <p className="text-gray-500 font-medium">{label}</p>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section-padding bg-surface-light">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <Reveal>
            <span className="text-brand font-semibold text-sm tracking-widest uppercase mb-4 block">
              {ui.about.label}
            </span>
            <h2 className="section-title text-surface-dark mb-6">
              {ui.about.title}{" "}
              <span className="gradient-text">{ui.about.titleHighlight}</span>
            </h2>
            <p className="section-subtitle mb-6">{ui.about.p1}</p>
            <p className="text-gray-500 leading-relaxed mb-8">{ui.about.p2}</p>
            <div className="flex flex-wrap gap-3">
              {ui.about.badges.map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 rounded-full bg-brand/10 text-brand-dark text-sm font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal variant={fadeInUp}>
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-glass-lg">
                <Image
                  src={projectImages.g01}
                  alt={ui.about.imageAlt1}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-2xl overflow-hidden shadow-glass-lg hidden md:block">
                <Image
                  src={projectImages.g08}
                  alt={ui.about.imageAlt2}
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-brand rounded-2xl opacity-20 blur-2xl" />
            </div>
          </Reveal>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
