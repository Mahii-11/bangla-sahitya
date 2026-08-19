import { 
  BookOpen, 
  Target, 
  Users, 
  CheckCircle2, 
  Feather, 
  UserCheck, 
  Sprout, 
  Lightbulb, 
  Flower2, 
  Facebook, 
  Instagram, 
  Mail 
} from 'lucide-react';

  const topSectionsData = [
  {
    id: 1,
    title: "আমাদের গল্প",
    icon: <BookOpen className="w-7 h-7" />,
    bgColor: "bg-[#153e35]",
    textColor: "text-[#153e35]",
    type: "paragraph",
    content: "বাংলা ভাষা ও সাহিত্যের প্রতি ভালোবাসা থেকেই আমাদের পথচলা। বই, লেখক, পাঠক ও সংস্কৃতিপ্রেমীদের একত্র করার স্বপ্ন থেকেই গড়ে উঠেছে বাংলা সাহিত্য।"
  },
  {
    id: 2,
    title: "আমাদের লক্ষ্য",
    icon: <Target className="w-7 h-7" />,
    bgColor: "bg-[#a82626]",
    textColor: "text-[#a82626]",
    type: "paragraph",
    content: "বাংলা ভাষা, সাহিত্য ও সংস্কৃতিকে ভালোবাসার মাধ্যমে নতুন প্রজন্মের কাছে পৌঁছে দেওয়া এবং একটি সমৃদ্ধ সাহিত্য-সংস্কৃতি চর্চার পরিবেশ তৈরি করা।"
  },
  {
    id: 3,
    title: "আমাদের কার্যক্রম",
    icon: <Users className="w-7 h-7" />,
    bgColor: "bg-[#153e35]",
    textColor: "text-[#153e35]",
    type: "list",
    items: [
      "সাহিত্য আড্ডা ও আলোচনা সভা",
      "কবিতা আবৃত্তি ও গল্প পাঠের আসর",
      "বই প্রকাশনা ও সাহিত্য সামগ্রী",
      "লেখক সম্মাননা ও সাংস্কৃতিক অনুষ্ঠান",
      "অনলাইন কনটেন্ট ও ডিজিটাল কার্যক্রম"
    ]
  }
];



  const values = [
    {
      icon: <Feather className="w-7 h-7 text-[#153e35]" />,
      title: "সাহিত্যপ্রেম",
      description: "সাহিত্যের প্রতি গভীর ভালোবাসা"
    },
    {
      icon: <UserCheck className="w-7 h-7 text-[#153e35]" />,
      title: "অন্তর্ভুক্তি",
      description: "সবাইকে সাথে নিয়ে একসাথে পথচলা"
    },
    {
      icon: <Sprout className="w-7 h-7 text-[#153e35]" />,
      title: "সততা ও স্বচ্ছতা",
      description: "প্রতিটি কাজে সততা ও জবাবদিহিতা"
    },
    {
      icon: <Lightbulb className="w-7 h-7 text-[#153e35]" />,
      title: "সৃজনশীলতা",
      description: "নতুন চিন্তা ও সৃষ্টিতে উদ্দীপিত হওয়া"
    },
    {
      icon: <Flower2 className="w-7 h-7 text-[#153e35]" />,
      title: "সংস্কৃতির বিকাশ",
      description: "বাংলা সংস্কৃতির বিকাশে অবদান রাখা"
    }
  ];

  const teamMembers = [
    {
      name: "ইশতিয়াক আহমেদ",
      role: "প্রতিষ্ঠাতা ও সভাপতি",
      image: "/images/team-1.jpg"
    },
    {
      name: "সামন্তা চক্রবর্তী",
      role: "সহ-সভাপতি",
      image: "/images/team-2.jpg"
    },
    {
      name: "অর্পণ সেন",
      role: "সাধারণ সম্পাদক",
      image: "/images/team-3.jpg"
    },
    {
      name: "মেহরিন ইসলাম",
      role: "সাংগঠনিক সম্পাদক",
      image: "/images/team-4.jpg"
    },
    {
      name: "তাসিন রহমান",
      role: "মিডিয়া ও যোগাযোগ সম্পাদক",
      image: "/images/team-5.jpg"
    }
  ];


export default function AboutPage() {
  return (
      <div>
          <AboutHero />   
          <About />
          <ActionButton />
    </div>
  )
}


function AboutHero() {
     return (
    <section className='bg-[#F3F4F6] lg:bg-white w-full'>
      <div>
        <div>
          <img src="/images/abouthero.jpg" alt="Blog"
           className='w-full lg:h-65 object-cover'
          />
        </div>
       </div>
    </section>
  )
}




function About() {
    
 

 

  return (
    <section className="bg-[#FAF7F2] py-12 px-4 sm:px-6 lg:px-12 font-sans text-[#2b2b2b]">
      <div className="max-w-7xl mx-auto space-y-16">

       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#E5DDD0]">
  {topSectionsData.map((item) => (
    <div 
      key={item.id} 
      className={`flex flex-col items-center px-4 sm:px-6 space-y-4 ${
        item.type === 'list' ? 'text-left' : 'text-center'
      }`}
    >
      {/* Icon Wrapper */}
      <div className={`w-14 h-14 ${item.bgColor} rounded-full flex items-center justify-center text-white shadow-sm`}>
        {item.icon}
      </div>

      {/* Title */}
      <h3 className={`text-2xl font-bold ${item.textColor}`}>
        {item.title}
      </h3>

      {/* Conditional Content (Paragraph vs List) */}
      {item.type === 'paragraph' ? (
        <p className="text-sm leading-relaxed text-[#4a4a4a] max-w-sm">
          {item.content}
        </p>
      ) : (
        <ul className="space-y-2 text-sm text-[#4a4a4a] w-full max-w-xs mx-auto">
          {item.items?.map((listItem, index) => (
            <li key={index} className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#153e35] shrink-0" />
              <span>{listItem}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  ))}
</div>

        {/* Section 2: আমাদের মূল্যবোধ */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#153e35]">আমাদের মূল্যবোধ</h2>
            <div className="w-12 h-0.5 bg-[#153e35] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-0 md:divide-x md:divide-[#E5DDD0]">
            {values.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center text-center px-3 space-y-3">
                <div className="p-2">
                  {val.icon}
                </div>
                <h4 className="font-bold text-base text-[#153e35]">{val.title}</h4>
                <p className="text-xs text-[#5a5a5a] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: আমাদের টিম */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#153e35]">আমাদের টিম</h2>
            <div className="w-12 h-0.5 bg-[#153e35] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {teamMembers.map((member, idx) => (
              <div 
                key={idx} 
                className="bg-[#F3EFEA] border border-[#E8E1D5] rounded-xl p-4 flex flex-col items-center text-center space-y-3 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-full h-48 overflow-hidden rounded-lg bg-gray-200">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-bold text-base text-[#153e35]">{member.name}</h4>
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


function ActionButton({ 
  bgImage = "/images/aboutbanner.jpg", 
  onButtonClick 
}) {
  return (
    <section className="relative w-full border-y border-[#E8E1D5] bg-[#FAF5EC] overflow-hidden">
      
      <div className="absolute inset-0 z-0 select-none">
       
        <div className="relative w-full h-full flex items-center justify-center">
          <img 
            src={bgImage} 
            alt="সাহিত্য ও সংস্কৃতি ব্যানার" 
            className="w-full h-full pointer-events-none object-center scale-100 sm:scale-100"
          />
        </div>
        
      
       
      </div>

     
      <div className="relative z-10 w-full flex items-center justify-center 
                      py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-4">
          
          <h2 className="text-sm sm:text-lg md:text-xl font-bold tracking-tight leading-tight">
            <span className="text-[#133e33]">আমাদের সাথে </span>
            <span className="text-[#a51d1d]">যুক্ত হোন</span>
          </h2>

          <p className="text-xs sm:text-lg max-w-md mx-auto text-[#2b2b2b] font-medium  leading-relaxed">
            বাংলা সাহিত্য ও সংস্কৃতির এই সুন্দর যাত্রায় আপনিও হতে পারেন আমাদের অংশ।
          </p>

          <div className="pt-2 sm:pt-4">
            <button 
              onClick={onButtonClick}
              className="bg-[#a51d1d] hover:bg-[#881717] text-white text-sm sm:text-base  font-semibold px-4 sm:px-6  sm:py-2 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              যোগ দিন আমাদের সাথে
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};