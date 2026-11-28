import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  number: string;
  tagline: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  tagline,
  title,
  description,
  centered = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-12 md:mb-16 ${centered ? "text-center max-w-2xl mx-auto" : "max-w-xl"}`}
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4">
        <span className="font-mono text-xs text-muted">{number}</span>
        <span className="w-1 h-1 rounded-full bg-white/40" />
        <span className="font-mono text-xs uppercase tracking-widest text-secondary font-medium">
          {tagline}
        </span>
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 uppercase">
        {title}
      </h2>
      {description && (
        <p className="text-secondary text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
};
