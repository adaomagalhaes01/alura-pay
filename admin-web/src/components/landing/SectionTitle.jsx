import React from 'react';
import { motion } from 'framer-motion';
import { fadeUpVariant } from '../../hooks/useScrollAnimation';

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={`${isCenter ? 'mx-auto text-center max-w-2xl' : 'text-left max-w-xl'} ${className}`}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUpVariant}
          custom={0}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase mb-4 ${
            dark
              ? 'bg-white/10 text-[#FF7AB4] border border-white/15'
              : 'bg-[#F0ECFC] text-[#7656D6] border border-[#7656D6]/15'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2A85]" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUpVariant}
        custom={0.08}
        className={`font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.12] ${
          dark ? 'text-white' : 'text-[#252238]'
        }`}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUpVariant}
          custom={0.16}
          className={`mt-4 text-[17px] sm:text-[19px] leading-relaxed ${
            dark ? 'text-white/75' : 'text-[#7B788A]'
          }`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
