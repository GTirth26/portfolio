import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  number?: string;
  tagline?: string;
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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-10 md:mb-14 ${centered ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}`}
    >
      {(tagline || number) && (
        <div className="flex items-center gap-2 mb-3">
          {number && (
            <span className="font-mono text-xs text-emerald-400/80 font-medium">
              [{number}]
            </span>
          )}
          {tagline && (
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400 font-medium">
              {tagline}
            </span>
          )}
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
        {title}
      </h2>
      {description && (
        <p className="text-secondary text-sm sm:text-base leading-relaxed font-light">
          {description}
        </p>
      )}
    </motion.div>
  );
};
