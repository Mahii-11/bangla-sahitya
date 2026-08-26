import { motion } from 'motion/react';
import { BookOpen, Users, Mic, Sparkles, Globe } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getFeature } from '../services/api';
import FeaturesBarSkeleton from '../loader/FeaturesBarSkeleton';

const iconMap = {
  BookOpen: BookOpen,
  Users: Users,
  Mic: Mic,
  Sparkles: Sparkles,
  Globe: Globe,
};


export const FeaturesBar = () => {

  const [feature, setFeature] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const loadFeature = async () => {
      try {
        setLoading(true);
        const data = await getFeature();
        setFeature(data);
        console.log("Feature API Data:", data);
      } catch (error) {
        console.error("Error loading Feature Bar", error);
      } finally {
        setLoading(false);
      }
    }

    loadFeature();


  }, [])


  if (loading) return <FeaturesBarSkeleton />;










  return (
    <section className="border-y border-[#13211C]/10 bg-white/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#13211C]/10">
          {feature.map((item, index) => {
            const IconComponent = iconMap[item.icon_name];
            return (
                   <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className="flex flex-col items-center justify-center text-center p-4 sm:p-5 group hover:bg-[#13211C]/[0.03] transition-colors"
            >
              <div className="mb-2 p-2 rounded-full bg-[#13211C]/5 group-hover:scale-105 transition-transform flex items-center justify-center">
                <IconComponent className="w-6 h-6 text-[#e11d48]" />
              </div>
              <span className="text-[12px] sm:text-[13px] font-bold font-serif-bn text-[#13211C]">
                {item.title}
              </span>
              <span className="text-[10px] sm:text-[11px] text-[#13211C]/70 px-2 mt-0.5 leading-snug font-body-bn">
                {item.description}
              </span>
            </motion.div>
           )
          })}
        </div>
      </div>
    </section>
  );
};
