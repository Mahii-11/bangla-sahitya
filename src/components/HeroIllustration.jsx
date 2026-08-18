import { motion } from 'motion/react';
import { HERO_CONTENT } from '../data/content';

export const HeroIllustration = () => {
  return (
    <div className="relative w-full max-w-[540px] aspect-[1/1] sm:aspect-[1.05/1] mx-auto flex items-center justify-center select-none">
      {/* Background Soft Glow & Radial Sunburst */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#F1E8D2]/60 via-[#FDF5E6]/80 to-[#EAE0CA]/40 blur-2xl transform scale-95 pointer-events-none" />

      {/* Main Composite Canvas */}
      <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border border-[#E8DFC8]/60 bg-gradient-to-b from-[#F5F2E9] via-[#FAF7F0] to-[#EFEAD9]">
        
        {/* Subtle Textured Background Grid / Rays */}
        <svg
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="sunburstGrad" cx="65%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#D97706" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#CA8A04" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#1E3A2F" stopOpacity="0.0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#sunburstGrad)" />
          
          {/* Radiating Sun Rays */}
          <g transform="translate(340, 160)" stroke="#B45309" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.4">
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                y1="0"
                x2={Math.cos((i * 15 * Math.PI) / 180) * 350}
                y2={Math.sin((i * 15 * Math.PI) / 180) * 350}
              />
            ))}
          </g>
        </svg>

        {/* Silhouette of US Capitol Building & Monuments (Layered in Background) */}
        <div className="absolute left-6 bottom-16 sm:bottom-20 w-[46%] opacity-40 mix-blend-multiply pointer-events-none">
          <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            {/* National Monument Spire (Jatiyo Smriti Soudho silhouette in background) */}
            <path
              d="M75 140 L90 30 L105 140 Z"
              fill="#2D4A3E"
              opacity="0.3"
            />
            <path
              d="M82 140 L90 45 L98 140 Z"
              fill="#1E3A2F"
              opacity="0.4"
            />
            {/* US Capitol Dome Outline & Pillars */}
            <path
              d="M130 180 V135 H150 V115 H160 C160 90 180 80 190 70 V55 H195 V70 C205 80 225 90 225 115 H235 V135 H255 V180 H130Z"
              fill="#8C7A6B"
              opacity="0.35"
            />
            <circle cx="192.5" cy="50" r="4" fill="#8C7A6B" opacity="0.4" />
            <line x1="192.5" y1="46" x2="192.5" y2="40" stroke="#8C7A6B" strokeWidth="2" opacity="0.4" />
            <path
              d="M165 115 C165 95 180 88 192.5 88 C205 88 220 95 220 115 Z"
              fill="#6E5D4F"
              opacity="0.4"
            />
            {/* Pillars */}
            <line x1="160" y1="140" x2="160" y2="175" stroke="#6E5D4F" strokeWidth="3" />
            <line x1="173" y1="140" x2="173" y2="175" stroke="#6E5D4F" strokeWidth="3" />
            <line x1="186" y1="140" x2="186" y2="175" stroke="#6E5D4F" strokeWidth="3" />
            <line x1="199" y1="140" x2="199" y2="175" stroke="#6E5D4F" strokeWidth="3" />
            <line x1="212" y1="140" x2="212" y2="175" stroke="#6E5D4F" strokeWidth="3" />
            <line x1="225" y1="140" x2="225" y2="175" stroke="#6E5D4F" strokeWidth="3" />
            {/* Base steps */}
            <rect x="120" y="175" width="145" height="15" fill="#6E5D4F" opacity="0.5" />
          </svg>
        </div>

        {/* Thoughtful Poet Silhouette / Portrait (Top Center-Left) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute top-4 left-6 sm:left-10 w-[42%] max-w-[210px] aspect-[0.9/1] z-10"
        >
          {/* Poet Silhouette Vector Illustration with Watercolor Texture and Leafy Hair */}
          <svg viewBox="0 0 200 220" className="w-full h-full drop-shadow-md">
            <defs>
              <linearGradient id="poetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#173B30" />
                <stop offset="60%" stopColor="#1E4D3E" />
                <stop offset="100%" stopColor="#122A22" />
              </linearGradient>
              <filter id="watercolorFilter" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>

            {/* Profile silhouette head and shoulders */}
            <g filter="url(#watercolorFilter)">
              {/* Back Hair / Curls resembling foliage and poetic thoughts */}
              <circle cx="95" cy="55" r="32" fill="url(#poetGrad)" opacity="0.9" />
              <circle cx="70" cy="65" r="28" fill="url(#poetGrad)" opacity="0.85" />
              <circle cx="60" cy="90" r="25" fill="url(#poetGrad)" opacity="0.9" />
              <circle cx="80" cy="40" r="24" fill="url(#poetGrad)" opacity="0.8" />
              <circle cx="110" cy="50" r="22" fill="url(#poetGrad)" opacity="0.85" />

              {/* Forehead, Nose, Lips, Chin profile looking toward right */}
              <path
                d="M85 30 
                   C115 28 135 45 138 65 
                   C139 72 135 78 134 82 
                   C138 85 146 92 144 98 
                   C142 102 135 103 133 106 
                   C137 110 135 117 128 120 
                   C122 122 126 128 124 133 
                   C120 142 110 148 100 152 
                   C95 165 92 185 85 210
                   H20 
                   C25 180 35 150 45 125
                   C40 100 50 60 85 30 Z"
                fill="url(#poetGrad)"
              />

              {/* Foliage leaves sprouting from mind/thoughts */}
              <path d="M115 35 Q130 20 145 28 Q135 45 115 35Z" fill="#2E6B56" />
              <path d="M75 25 Q85 5 105 12 Q95 30 75 25Z" fill="#3D7D67" />
              <path d="M50 45 Q35 30 45 15 Q60 25 50 45Z" fill="#245846" />
              <path d="M135 50 Q155 45 160 60 Q145 68 135 50Z" fill="#34735E" />
            </g>

            {/* Subtle collar and shirt lines */}
            <path
              d="M75 165 C85 180 95 195 110 215"
              stroke="#F7F6F1"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.6"
            />
          </svg>
        </motion.div>

        {/* Golden Bengali Alphabets Matrix (Center-Right Golden Field) */}
        <div className="absolute top-7 right-8 sm:right-12 z-20 text-right">
          <div className="flex flex-col items-end space-y-1.5 sm:space-y-2">
            {HERO_CONTENT.lettersMatrix.map((row, rowIdx) => (
              <motion.div
                key={rowIdx}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + rowIdx * 0.05, duration: 0.4 }}
                className="flex items-center justify-end gap-2.5 sm:gap-3.5"
              >
                {row.map((char, charIdx) => {
                  // Red highlights for certain vowel/consonant characters matching the art
                  const isRedHighlight = (rowIdx === 0 && (charIdx === 3 || charIdx === 4)) || 
                                         (rowIdx === 1 && charIdx === 0) ||
                                         (rowIdx === 2 && charIdx === 4) ||
                                         (rowIdx === 4 && charIdx === 2);
                  return (
                    <span
                      key={charIdx}
                      className={`font-serif-bn text-sm sm:text-base md:text-lg font-bold select-none transition-transform hover:scale-125 inline-block ${
                        isRedHighlight
                          ? 'text-[#C93B2B] drop-shadow-sm scale-105'
                          : 'text-[#8A6335] opacity-85'
                      }`}
                    >
                      {char}
                    </span>
                  );
                })}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stack of Classic Bengali Literature Books (Bottom Right) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="absolute right-4 sm:right-6 bottom-3 z-30 w-[42%] max-w-[210px]"
        >
          {/* Books Pile with 3D Spine Depth & Gold Foil Typography */}
          <div className="flex flex-col space-y-1 sm:space-y-1.5 transform perspective-500 rotate-[-1deg]">
            {HERO_CONTENT.authors.map((author, index) => {
              // Color schemes for vintage leather bound spines
              const spineStyles = [
                { bg: 'bg-[#4A201C]', border: 'border-[#7A3A34]', tag: 'border-l-4 border-amber-400' }, // রবীন্দ্রনাথ
                { bg: 'bg-[#7E2A1F]', border: 'border-[#A34335]', tag: 'border-l-4 border-yellow-300' }, // কাজী নজরুল
                { bg: 'bg-[#213B32]', border: 'border-[#375E51]', tag: 'border-l-4 border-amber-300' }, // জীবনানন্দ দাশ
                { bg: 'bg-[#5C3D28]', border: 'border-[#825B3E]', tag: 'border-l-4 border-yellow-400' }, // শরৎচন্দ্র
                { bg: 'bg-[#1C2C38]', border: 'border-[#324C60]', tag: 'border-l-4 border-amber-400' }, // বিবেকানন্দ
              ];
              const style = spineStyles[index % spineStyles.length];

              return (
                <motion.div
                  key={author}
                  whileHover={{ scale: 1.03, x: -4 }}
                  className={`relative ${style.bg} ${style.border} ${style.tag} rounded-sm px-3 py-1 sm:py-1.5 shadow-md flex items-center justify-between border text-white transition-all cursor-default`}
                >
                  {/* Subtle embossed spine lines */}
                  <div className="absolute inset-y-0 right-2 w-1 border-r border-white/20" />
                  <span className="text-xs sm:text-sm font-semibold font-serif-bn tracking-wide text-[#F9F5EC] drop-shadow-sm truncate">
                    {author}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400/80 mr-3" />
                </motion.div>
              );
            })}
          </div>

          {/* Book Pages Edge Base Effect */}
          <div className="h-2 bg-[#EADDC5] rounded-b-sm border-t border-[#CBBBA0] shadow-inner mx-1 mt-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-repeat-x opacity-40" style={{ backgroundImage: 'linear-gradient(90deg, #bfae92 1px, transparent 1px)', backgroundSize: '3px 100%' }} />
          </div>
        </motion.div>

        {/* Floating Golden Sparks / Cultural Particles */}
        <div className="absolute inset-0 pointer-events-none z-25 overflow-hidden">
          <div className="absolute top-1/4 right-1/3 w-1.5 h-1.5 rounded-full bg-amber-500/70 animate-ping" />
          <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-yellow-600/50 animate-pulse" />
          <div className="absolute top-1/2 left-1/3 w-1 h-1 rounded-full bg-red-600/40" />
        </div>

      </div>
    </div>
  );
};
