import  { useState } from 'react';
import { Send } from 'lucide-react';
import SubmissionModal from './SubmissionModal'; 

export default function BannerSection({id}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Submission Banner */}
      <section
        id={id}
        aria-label="লেখা পাঠানোর আহ্বান"
        onClick={() => setIsModalOpen(true)}
        className="bg-[#FAF7F0] border border-[#EAE3D4] rounded-xl p-5 sm:p-6 flex flex-col md:flex-row items-center gap-5 sm:gap-6 shadow-2xs cursor-pointer hover:border-[#D4C8B0] transition-colors"
      >
        <div className="shrink-0 flex items-center justify-center">
          <div className="relative w-36 h-28 flex items-center justify-center">
            <svg
              viewBox="0 0 160 120"
              className="w-full h-full drop-shadow-xs"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="25" y="85" width="85" height="15" rx="3" fill="#8B4513" />
              <rect x="23" y="86" width="10" height="13" rx="2" fill="#5C2E0B" />
              <rect x="33" y="87" width="75" height="11" fill="#FDFBF7" />
              <rect x="28" y="70" width="80" height="14" rx="3" fill="#A0522D" />
              <rect x="26" y="71" width="10" height="12" rx="2" fill="#6B3419" />
              <rect x="36" y="72" width="70" height="10" fill="#FAF5E8" />
              <rect x="30" y="56" width="74" height="13" rx="3" fill="#C07248" />
              <rect x="28" y="57" width="9" height="11" rx="2" fill="#843E1B" />
              <rect x="37" y="58" width="65" height="9" fill="#FFFDF8" />
              <ellipse cx="118" cy="92" rx="14" ry="7" fill="#3B342C" opacity="0.3" />
              <path d="M108 85 C108 78, 128 78, 128 85 L126 95 C126 98, 110 98, 110 95 Z" fill="#2C241E" />
              <rect x="113" y="75" width="10" height="4" rx="1" fill="#8B5A2B" />
              <path d="M120 78 C128 50, 142 30, 148 20 C146 32, 138 52, 124 74 Z" fill="#C89666" />
              <path d="M122 75 L144 24" stroke="#8B5A2B" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M136 36 C143 32, 148 38, 142 46 C138 51, 132 58, 127 65" stroke="#E5BA8F" strokeWidth="1" fill="none" />
              <path d="M136 94 L148 94 L145 102 L139 102 Z" fill="#C87D55" />
              <ellipse cx="142" cy="94" rx="6" ry="2" fill="#8B4513" />
              <path d="M142 93 Q142 82 146 76 Q149 84 142 89" fill="#6B8E23" />
              <path d="M142 88 Q136 84 135 78 Q140 80 142 86" fill="#8FBC8F" />
            </svg>
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="text-lg sm:text-xl font-bold text-[#A02D22] font-serif-bn">
            আপনার লেখা পাঠান
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] text-[#55625D] font-body-bn leading-relaxed max-w-xl">
            আপনার কবিতা, গল্প, প্রবন্ধ বা ভ্রমণকাহিনী আমাদের সাথে শেয়ার করুন। নির্বাচিত লেখা প্রকাশিত হবে আমাদের ব্লগে।
          </p>

          <div className="mt-3">
            <button
              id="submit-writing-button"
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#A02D22] text-[#A02D22] hover:bg-[#A02D22] hover:text-white rounded-md text-xs sm:text-[13px] font-serif-bn font-semibold shadow-2xs transition-colors cursor-pointer"
            >
              <span>এখানে লেখা পাঠান</span>
              <Send className="w-3.5 h-3.5 -rotate-12" />
            </button>
          </div>
        </div>
      </section>

      {/* Modal Call */}
      <SubmissionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}