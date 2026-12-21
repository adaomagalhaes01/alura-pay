import React from 'react';
import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-[#7656D6] to-[#6040BD] text-white shadow-[0_10px_28px_-6px_rgba(118,86,214,0.45)] hover:shadow-[0_14px_34px_-6px_rgba(118,86,214,0.58)]',
  pink:
    'bg-gradient-to-r from-[#FF2A85] to-[#7656D6] text-white shadow-[0_10px_28px_-6px_rgba(255,42,133,0.4)] hover:shadow-[0_14px_34px_-6px_rgba(255,42,133,0.55)]',
  white:
    'bg-white text-[#252238] shadow-[0_10px_28px_-8px_rgba(15,10,30,0.25)] hover:bg-[#F8F7FC]',
  outline:
    'bg-white/80 backdrop-blur-sm border border-[#EAE7F1] text-[#252238] hover:border-[#7656D6]/40 hover:text-[#7656D6] hover:bg-[#F8F7FC]',
  ghost:
    'bg-transparent text-[#252238] hover:bg-[#7656D6]/8 hover:text-[#7656D6]',
};

const SIZES = {
  sm: 'h-10 px-4 text-sm rounded-xl',
  md: 'h-12 px-6 text-[15px] rounded-xl',
  lg: 'h-14 px-7 text-base rounded-2xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`inline-flex items-center justify-center gap-2.5 font-semibold tracking-[-0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7656D6]/50 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
