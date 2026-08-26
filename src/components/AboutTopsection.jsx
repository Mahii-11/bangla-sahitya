import { BookOpen, Target, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getAboutTop } from '../services/api';
import AboutTopSkeleton from '../loader/AboutTopSkeleton';


const iconMap = {
  Target: Target,
  BookOpen: BookOpen,
  Users: Users,
};


const sectionStyles = {
  '1': {
    iconColor: "text-[#e11d48]",
    innerBg: 'bg-[#fdf2f8]',
    innerBorder: "text-[#e11d48]",
    badgeBg: 'bg-[#f472b6]/20',
    titleText: 'text-[#2e0149]',
  },
  '4': {
    iconColor: "text-[#059669]",
    innerBg: 'bg-[#ecfdf5]',
    innerBorder: "text-[#059669]",
    badgeBg: 'bg-[#059669]/20',
    titleText: 'text-[#2e0149]',
  },
  '5': {
    iconColor: "text-[#2e0149]",
    innerBg: 'bg-[#fff1f2]',
    innerBorder: "text-[#2e0149]",
    badgeBg: 'bg-[#f43f5e]/20',
    titleText: 'text-[#2e0149]',
  }
};

const defaultStyle = {
  iconColor: "text-slate-800",
  innerBg: 'bg-slate-50',
  badgeBg: 'bg-slate-200',
  titleText: 'text-slate-900',
};

export default function AboutTopsection() {
  const [about, setAbout] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAbout = async () => {
      try {
        setLoading(true);
        const data = await getAboutTop();
        setAbout(data);
      } catch (error) {
        console.error("Error loading About top data", error);
      } finally {
        setLoading(false);
      }
    };

    loadAbout();
  }, []);

  if (loading) {
    return <AboutTopSkeleton />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto items-stretch justify-center p-4">
      {about.map((card) => {
        // Icon dynamic match
        const IconComponent = iconMap[card.icon] || BookOpen;
        
        // Style dynamic match based on ID
        const styles = sectionStyles[card.id] || defaultStyle;

        // Backend description text formatting (যদি \n থাকে তবে List আকারে দেখাবে)
        const isList = card.description.includes('\n');
        const listItems = isList ? card.description.split('\n').filter(Boolean) : [];

        return (
          <div 
            key={card.id} 
            className="flex flex-col items-center sm:last:col-span-2 lg:last:col-span-1"
          >
            {/* Outer Card Arch Box */}
            <div className={`relative w-full max-w-[280px] h-full rounded-[32px] p-2 shadow-xl text-center flex flex-col ${styles.outerBg}`}>
              
              {/* Inner Content Box */}
              <div className={`relative rounded-[24px] ${styles.innerBg} p-5 flex-1 flex flex-col items-center justify-start border ${styles.innerBorder}`}>
                
                {/* Top Badge Icon */}
                <div className={`h-16 w-16 rounded-full ${styles.badgeBg} ${styles.iconColor} flex items-center justify-center shrink-0 border ${styles.badgeBorder || 'border-transparent'} mb-5`}>
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Title & Content */}
                <div className="w-full">
                  <h3 className={`font-['Anek_Bangla'] text-lg font-extrabold ${styles.titleText} mb-3 leading-tight`}>
                    {card.title}
                  </h3>

                  {/* Dynamic Rendering: Paragraph vs Bullet List */}
                  {!isList ? (
                    <p className="text-xs text-slate-600 leading-relaxed text-center px-1">
                      {card.description}
                    </p>
                  ) : (
                    <ul className="space-y-1.5 text-xs text-slate-700 text-left w-full px-1">
                      {listItems.map((item, index) => (
                        <li key={index} className="flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 bg-[#be123c] rounded-full shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}