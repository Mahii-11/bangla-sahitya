import AboutHero from "../components/AboutHero"
import { motion } from 'motion/react';
import { 
   Feather, 
  UserCheck, 
  Sprout, 
  Lightbulb, 
  Flower2, 
  Facebook, 
  Instagram, 
  Mail 
} from 'lucide-react';
import AboutTopsection from "../components/AboutTopsection";
import { useEffect, useState } from "react";
import {  getAboutFooter, getAboutTeam, getAboutValue } from "../services/api";
import AboutSkeleton from "../loader/AboutSkeleton";
import {Link} from "react-router"



const iconMap = {
  Feather: Feather,
  UserCheck: UserCheck,
  Sprout: Sprout,
  Lightbulb: Lightbulb,
  Flower2: Flower2,
}

 


export default function AboutPage() {
  return (
      <div>
          <AboutHero />   
          <About />
          <ActionButton />
    </div>
  )
}





function About() {
const [team, setTeam] = useState([]);
const [about, setAbout] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadPageData = async () => {
    try {
      setLoading(true);
      const [aboutData, teamData] = await Promise.all([
        getAboutValue(),
        getAboutTeam(), 
      ]);
      console.log("team data", teamData)
      setAbout(aboutData);
      setTeam(teamData);
    } catch (error) {
      console.error("Error loading page data:", error);
    } finally {
      setLoading(false);
    }
  };

  loadPageData();
}, []);
 
    if (loading) return <AboutSkeleton />
 

  return (
    <section className="bg-[#FAF7F2] py-12 px-4 sm:px-6 lg:px-12 font-sans text-[#2b2b2b]">
      <div className="max-w-7xl mx-auto space-y-16">
          <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-base sm:text-xl font-bold text-[#153e35]">আমাদের মূল্যবোধ</h2>
            <div className="w-12 h-0.5 bg-[#153e35] mx-auto rounded-full"></div>
          </div>
            <section className="border-y border-[#13211C]/10 bg-white/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
                   <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#13211C]/10">
          {about.map((item, index) => {
             const IconComponent = iconMap[item.icon];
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
        </div>
        <AboutTopsection />
             

       
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-base sm:text-xl font-bold text-[#153e35]">আমাদের টিম</h2>
            <div className="w-12 h-0.5 bg-[#153e35] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {team.map((member, idx) => (
              <div 
                key={idx} 
                className="bg-[#F3EFEA] border border-[#E8E1D5] rounded-xl p-4 flex flex-col items-center text-center space-y-3 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-full h-48 overflow-hidden rounded-lg bg-gray-200">
                  <img loading="lazy" decoding="async" 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-[#153e35]">{member.name}</h4>
                  <p className="text-xs text-[#6a6a6a]">{member.role}</p>
                </div>

                {/* Social Icons */}
                <div className="flex items-center space-x-3 pt-1 text-[#4a4a4a]">
                  <a href="#" className="p-1.5 border border-[#d8cfc4] rounded-full hover:bg-[#153e35] hover:text-white transition-colors">
                    <Facebook className="w-3.5 h-3.5" />
                  </a>
                  <a href="#" className="p-1.5 border border-[#d8cfc4] rounded-full hover:bg-[#153e35] hover:text-white transition-colors">
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                  <a href="#" className="p-1.5 border border-[#d8cfc4] rounded-full hover:bg-[#153e35] hover:text-white transition-colors">
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};






function ActionButtonSkeleton() {
  return (
    <section className="relative w-full border-y border-[#E8E1D5] bg-[#FAF5EC] overflow-hidden animate-pulse">
      <div className="relative z-10 w-full flex flex-col items-center justify-center py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto w-full text-center space-y-4 flex flex-col items-center">
          
          {/* Title Skeleton */}
          <div className="h-6 sm:h-7 md:h-8 w-48 sm:w-64 bg-stone-200/80 rounded-lg" />

          {/* Description Skeleton */}
          <div className="space-y-2 w-full max-w-md pt-1">
            <div className="h-4 bg-stone-200/80 rounded w-full" />
            <div className="h-4 bg-stone-200/80 rounded w-4/5 mx-auto" />
          </div>

          {/* Button Skeleton */}
          <div className="pt-3">
            <div className="h-10 sm:h-11 w-40 sm:w-48 bg-stone-300/80 rounded-xl" />
          </div>

        </div>
      </div>
    </section>
  );
}


 function ActionButton() {
  const [footer, setFooter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHero = async () => {
      try {
        setLoading(true);
        const res = await getAboutFooter();
       // console.log("About Footer",res);
        setFooter(res);
      } catch (error) {
        console.error('Error loading About Hero data', error);
      } finally {
        setLoading(false);
      }
    };

    loadHero();
  }, []);

 
  if (loading) {
    return <ActionButtonSkeleton />;
  }

 
  if (!footer) {
    return null;
  }

  return (
    <section className="relative w-full border-y border-[#E8E1D5] bg-[#FAF5EC] overflow-hidden">
      {/* Background Image Container */}
      {footer.image && (
        <div className="absolute inset-0 z-0 select-none">
          <div className="relative w-full h-full flex items-center justify-center">
            <img loading="lazy" decoding="async"
              src={footer?.image}
              alt={footer.title || 'সাহিত্য ও সংস্কৃতি ব্যানার'}
              className="w-full h-full pointer-events-none  sm:object-center"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Content Layer */}
      <div className="relative z-10 w-full flex items-center justify-center py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-4">
          
          {/* Dynamic Title */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight leading-tight text-[#133e33] font-serif-bn">
            {footer?.title}
          </h2>

          {/* Dynamic Description */}
          <p className="text-xs sm:text-base md:text-lg max-w-md mx-auto text-[#2b2b2b] font-medium leading-relaxed font-body-bn">
            {footer?.description}
          </p>

          {/* Dynamic Button */}
          <div className="pt-2 sm:pt-4">
            <Link to="/volunteer" >
                <button
              id="action-banner-btn"
              className="bg-[#a51d1d] hover:bg-[#881717] text-white text-xs sm:text-base font-semibold px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer font-serif-bn"
            >
              {footer?.buttonText || 'যোগ দিন আমাদের সাথে'}
            </button>
             </Link>
          </div>

        </div>
      </div>
    </section>
  );
}














































   {/* 
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#E5DDD0]">
  {topSectionsData.map((item) => (
    <div 
      key={item.id} 
      className={`flex flex-col items-center px-4 sm:px-6 space-y-4 last:col-span-2 md:last:col-span-1 ${
        item.type === 'list' ? 'text-left' : 'text-center'
      }`}
    >
      
      <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 ${item.bgColor} rounded-full flex items-center justify-center text-white shadow-sm`}>
        {item.icon}
      </div>

    
      <h3 className={`text-base sm:text-xl font-bold ${item.textColor}`}>
        {item.title}
      </h3>

    
      {item.type === 'paragraph' ? (
        <p className="text-xs sm:text-sm leading-relaxed text-[#4a4a4a] max-w-lg">
          {item.content}
        </p>
      ) : (
      <ul className="space-y-2 text-xs sm:text-sm text-[#4a4a4a] inline-block text-left mx-auto">
  {item.items?.map((listItem, index) => (
    <li key={index} className="flex items-center space-x-2">
      <CheckCircle2 className='w-4 h-4 sm:w-5 h-5'  />
      <span>{listItem}</span>
    </li>
  ))}
</ul>
      )}
    </div>
  ))}
            </div>
            */}      