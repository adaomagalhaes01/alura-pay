import React from 'react';
import { motion } from 'framer-motion';

function AppleIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
    </svg>
  );
}

function PlayStoreIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.485-1.224V3.038c0-.468.18-.9.485-1.224z"
        fill="#32BBFF"
      />
      <path
        d="M17.207 8.586L13.793 12l3.414 3.414 3.854-2.203a1.39 1.39 0 0 0 0-2.422l-3.854-2.203z"
        fill="#FFCE00"
      />
      <path
        d="M17.207 15.414L13.793 12 3.61 22.186c.42.42.992.548 1.564.222l12.033-6.994z"
        fill="#F14336"
      />
      <path
        d="M17.207 8.586L5.174 1.592c-.572-.326-1.144-.198-1.564.222L13.793 12l3.414-3.414z"
        fill="#00F076"
      />
    </svg>
  );
}

export default function StoreButtons({
  variant = 'dark',
  align = 'left',
  className = '',
  onSelectStore,
}) {
  const isLight = variant === 'light';
  const baseBtn = isLight
    ? 'bg-white text-[#252238] border border-white/40 hover:bg-[#F8F7FC] shadow-lg'
    : 'bg-[#252238] text-white border border-[#252238] hover:bg-[#1F1836] shadow-[0_10px_24px_-8px_rgba(37,34,56,0.35)]';

  const subText = isLight ? 'text-[#7B788A]' : 'text-white/70';

  const handleClick = (store) => {
    if (onSelectStore) {
      onSelectStore(store);
      return;
    }
    const el = document.querySelector('#demo');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        align === 'center' ? 'justify-center' : 'justify-center lg:justify-start'
      } ${className}`}
    >
      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => handleClick('apple')}
        aria-label="Descarregar na App Store"
        className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl transition-colors min-w-[168px] ${baseBtn}`}
      >
        <AppleIcon className="w-6 h-6 shrink-0" />
        <div className="text-left leading-tight">
          <span className={`block text-[10px] font-medium ${subText}`}>Disponível na</span>
          <span className="block font-display text-[15px] font-bold tracking-tight">
            App Store
          </span>
        </div>
      </motion.button>

      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => handleClick('google')}
        aria-label="Disponível no Google Play"
        className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl transition-colors min-w-[168px] ${baseBtn}`}
      >
        <PlayStoreIcon className="w-6 h-6 shrink-0" />
        <div className="text-left leading-tight">
          <span className={`block text-[10px] font-medium ${subText}`}>Disponível no</span>
          <span className="block font-display text-[15px] font-bold tracking-tight">
            Google Play
          </span>
        </div>
      </motion.button>
    </div>
  );
}
