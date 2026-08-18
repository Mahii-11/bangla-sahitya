import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import { FEATURES_DATA } from '../data/content';

const getFeatureIcon = () => {
  switch (name) {
    case 'book':
      return (
        <svg className="w-5 h-5 text-[#A02D22]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 11.55C9.64 9.35 6.48 8 3 8v11c3.48 0 6.64 1.35 9 3.55 2.36-2.2 5.52-3.55 9-3.55V8c-3.48 0-6.64 1.35-9 3.55z" />
        </svg>
      );
    case 'community':
      return (
        <svg className="w-5 h-5 text-[#A02D22]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      );
    case 'mic':
      return (
        <svg className="w-5 h-5 text-[#A02D22]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
      );
    case 'inspiration':
      return (
        <svg className="w-5 h-5 text-[#A02D22]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      );
    case 'globe':
      return (
        <svg className="w-5 h-5 text-[#A02D22]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        </svg>
      );
    default:
      return <BookOpen className="w-5 h-5 text-[#A02D22]" />;
  }
};

export const FeaturesBar = () => {
  return (
    <section className="border-y border-[#13211C]/10 bg-white/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#13211C]/10">
          {FEATURES_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className="flex flex-col items-center justify-center text-center p-4 sm:p-5 group hover:bg-[#13211C]/[0.03] transition-colors"
            >
              <div className="mb-2 p-2 rounded-full bg-[#13211C]/5 group-hover:scale-105 transition-transform flex items-center justify-center">
                {getFeatureIcon(item.iconName)}
              </div>
              <span className="text-[12px] sm:text-[13px] font-bold font-serif-bn text-[#13211C]">
                {item.title}
              </span>
              <span className="text-[10px] sm:text-[11px] text-[#13211C]/70 px-2 mt-0.5 leading-snug font-body-bn">
                {item.description}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
