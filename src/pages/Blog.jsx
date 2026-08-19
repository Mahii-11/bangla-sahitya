import { useState } from 'react';
import {
  Search,
  Calendar,
  Eye,
  User,
  ChevronRight,
  Send,
  Users,
} from 'lucide-react';



const CATEGORIES = [
  'সব',
  'কবিতা',
  'গল্প',
  'প্রবন্ধ',
  'সাহিত্য',
  'সংস্কৃতি',
  'সাক্ষাৎকার',
  'আয়োজন'
];

const ARTICLES = [
  {
    id: 1,
    category: 'কবিতা',
    title: 'শহরের শেষ বিকেল',
    author: 'আহমেদ রাসেল',
    excerpt: 'দিন শেষে শহর যখন ক্লান্ত হয়ে পড়ে, তখন কিছু রঙ মিশে থাকে আকাশে—স্মৃতি হয়ে।',
    date: '২০ মে, ২০২৪',
    views: '১.২k',
    imageUrl: '/images/blog-img-1.jpg'
  },
  {
    id: 2,
    category: 'প্রবন্ধ',
    title: 'বাংলা সাহিত্যের বিবর্তন',
    author: 'সায়মা তাসনিম',
    excerpt: 'প্রাচীন যুগ থেকে আধুনিক সময় পর্যন্ত বাংলা সাহিত্যের পথচলা ও পরিবর্তনের গল্প।',
    date: '১৯ মে, ২০২৪',
    views: '৭৫০',
    imageUrl: "/images/blog-img-2.jpg"
  },
  {
    id: 3,
    category: 'গল্প',
    title: 'একটি বৃষ্টিভেজা দিন',
    author: 'তানিম আহমেদ',
    excerpt: 'বৃষ্টির শব্দে ভেজা শহর, আর তার মাঝেই তিনজন মানুষের ছোট্ট এক গল্প।',
    date: '১০ মে, ২০২৪',
    views: '১.৪k',
    imageUrl: "/images/rain.jpg"
  },
  {
    id: 4,
    category: 'সাহিত্য',
    title: 'রবীন্দ্রনাথ: জীবনের আলো',
    author: 'মুকিত হাসান',
    excerpt: 'কবি, সাহিত্যিক, সুরকার, চিন্তক—এক অসাধারণ মানুষের জীবনের রূপরেখা।',
    date: '১২ মে, ২০২৪',
    views: '১.১k',
    imageUrl: "/images/rabindro.jpg"
  },
  {
    id: 5,
    category: 'আয়োজন',
    title: 'বইমেলা ২০২৪: আমাদের আয়োজন',
    author: 'বাংলা সাহিত্য টিম',
    excerpt: 'সফলভাবে সম্পন্ন হলো আমাদের বইমেলা ২০২৪। রইল কিছু মুহূর্তের গল্প।',
    date: '১০ মে, ২০২৪',
    views: '৭৫০',
    imageUrl: "/images/book-fairs.jpg"
  },
  {
    id: 6,
    category: 'সাক্ষাৎকার',
    title: 'লেখার নেপথ্যে: আনিসুল হক',
    author: 'রাফিয়া জান্নাত',
    excerpt: 'জনপ্রিয় কথাসাহিত্যিক আনিসুল হকের সাথে বিশেষ আলাপচারিতা।',
    date: '৪ মে, ২০২৪',
    views: '৭২০',
    imageUrl: "/images/blog-img-3.jpg"
  }
];

const POPULAR_ARTICLES = [
  {
    id: 1,
    title: 'শহরের শেষ বিকেল',
    date: '২০ মে, ২০২৪',
    imageUrl: '/images/blog-img-1.jpg'
  },
  {
    id: 2,
    title: 'রবীন্দ্রনাথ: জীবনের আলো',
    date: '১২ মে, ২০২৪',
    imageUrl: "/images/blog-img-2.jpg"
  },
  {
    id: 3,
    title: 'একটি বৃষ্টিভেজা দিন',
    date: '১৬ মে, ২০২৪',
    imageUrl: "/images/rain.jpg"
  },
  {
    id: 4,
    title: 'বাংলা সাহিত্যের বিবর্তন',
    date: '১৬ মে, ২০২৪',
    imageUrl: "/images/book-fairs.jpg"
  },
  {
    id: 5,
    title: 'লেখার নেপথ্যে: আনিসুল হক',
    date: '৪ মে, ২০২৪',
    imageUrl: "/images/blog-img-3.jpg"
  }
];

const RECENT_ARTICLES = [
  'বইমেলা ২০২৪: আমাদের আয়োজন',
  'কবিতা: নীরবতার শব্দ',
  'গল্প: পথের শেষে',
  'প্রবন্ধ: ভাষা আন্দোলনের ইতিহাস',
  'সাক্ষাৎকার: কবি আসাদ চৌধুরী'
];


export default function Blog() {
  return (

    <div>
       <BlogHero />
       <BlogPage />
    </div>

  )
}

 function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('সব');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  return (
    
    <div className="min-h-screen bg-[#FBF8F3] text-[#13211C] p-4 sm:p-6 md:p-8 lg:p-10 font-body-bn selection:bg-[#A02D22] selection:text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT MAIN CONTENT AREA (8 of 12 columns) */}
          <main className="lg:col-span-9 flex flex-col space-y-6">
            
            {/* Category Navigation Pills */}
            <nav
              id="category-nav"
              aria-label="বিভাগসমূহ"
              className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    id={`cat-btn-${category}`}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg text-sm sm:text-[14px] font-medium font-serif-bn transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#0F3E2E] text-white shadow-xs'
                        : 'bg-[#FAF8F5] hover:bg-white text-[#2D3748] border border-[#E5E0D8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </nav>

            {/* Articles Grid (2 Rows x 3 Columns) */}
            <section
              id="articles-grid"
              aria-label="নিবন্ধ তালিকা"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            >
              {ARTICLES.map((article) => (
                <article
                  key={article.id}
                  id={`article-card-${article.id}`}
                  className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow duration-200"
                >
                  <div className="p-3">
                    {/* Thumbnail with Overlay Badge */}
                    <div className="relative w-full h-[155px] rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-2 left-2 bg-[#0F3E2E] text-white text-[11px] font-medium font-serif-bn px-2.5 py-0.5 rounded-xs shadow-xs">
                        {article.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-3 text-[14px] sm:text-[15px] font-bold text-[#13211C] font-serif-bn leading-snug line-clamp-1">
                      {article.title}
                    </h3>

                    {/* Author */}
                    <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-[#55625D]">
                      <User className="w-3.5 h-3.5 text-[#55625D]" />
                      <span className="font-medium">{article.author}</span>
                    </div>

                    {/* Excerpt */}
                    <p className="mt-2 text-[12px] text-[#55625D] font-body-bn leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="px-3 py-2.5 mt-2 border-t border-[#F2ECE1] flex items-center justify-between text-[11px] text-[#6B7772]">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#85928C]" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5 text-[#85928C]" />
                        {article.views}
                      </span>
                    </div>

                    <a
                      href={`#article-${article.id}`}
                      id={`read-more-${article.id}`}
                      className="text-[#A02D22] font-semibold flex items-center gap-0.5 hover:underline"
                    >
                      <span>বিস্তারিত পড়ুন</span>
                      <span className="text-[10px] leading-none">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </section>

            {/* Numbered Pagination */}
            <nav
              id="pagination-nav"
              aria-label="পৃষ্ঠা পরিবর্তন"
              className="flex items-center justify-center gap-1.5 pt-2"
            >
              <button
                id="page-1"
                onClick={() => setCurrentPage(1)}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                  currentPage === 1
                    ? 'bg-[#0F3E2E] text-white'
                    : 'bg-white border border-[#E5E0D8] text-[#2D3748] hover:bg-gray-50'
                }`}
              >
                ১
              </button>
              <button
                id="page-2"
                onClick={() => setCurrentPage(2)}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                  currentPage === 2
                    ? 'bg-[#0F3E2E] text-white'
                    : 'bg-white border border-[#E5E0D8] text-[#2D3748] hover:bg-gray-50'
                }`}
              >
                ২
              </button>
              <button
                id="page-3"
                onClick={() => setCurrentPage(3)}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                  currentPage === 3
                    ? 'bg-[#0F3E2E] text-white'
                    : 'bg-white border border-[#E5E0D8] text-[#2D3748] hover:bg-gray-50'
                }`}
              >
                ৩
              </button>
              <span className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-xs text-gray-400">
                ...
              </span>
              <button
                id="page-10"
                onClick={() => setCurrentPage(10)}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                  currentPage === 10
                    ? 'bg-[#0F3E2E] text-white'
                    : 'bg-white border border-[#E5E0D8] text-[#2D3748] hover:bg-gray-50'
                }`}
              >
                ১০
              </button>
              <button
                id="page-next"
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, 10))}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded text-xs font-semibold flex items-center justify-center bg-white border border-[#E5E0D8] text-[#2D3748] hover:bg-gray-50 cursor-pointer"
                aria-label="পরবর্তী পৃষ্ঠা"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </nav>

            {/* Bottom Callout Banner ("আপনার লেখা পাঠান") */}
            <section
              id="submission-banner"
              aria-label="লেখা পাঠানোর আহ্বান"
              className="bg-[#FAF7F0] border border-[#EAE3D4] rounded-xl p-5 sm:p-6 flex flex-col md:flex-row items-center gap-5 sm:gap-6 shadow-2xs"
            >
              {/* Illustration of Vintage Books Stack, Feather Inkpot and Plant */}
              <div className="shrink-0 flex items-center justify-center">
                <div className="relative w-36 h-28 flex items-center justify-center">
                  <svg
                    viewBox="0 0 160 120"
                    className="w-full h-full drop-shadow-xs"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Bottom Book */}
                    <rect x="25" y="85" width="85" height="15" rx="3" fill="#8B4513" />
                    <rect x="23" y="86" width="10" height="13" rx="2" fill="#5C2E0B" />
                    <rect x="33" y="87" width="75" height="11" fill="#FDFBF7" />
                    
                    {/* Middle Book */}
                    <rect x="28" y="70" width="80" height="14" rx="3" fill="#A0522D" />
                    <rect x="26" y="71" width="10" height="12" rx="2" fill="#6B3419" />
                    <rect x="36" y="72" width="70" height="10" fill="#FAF5E8" />
                    
                    {/* Top Book */}
                    <rect x="30" y="56" width="74" height="13" rx="3" fill="#C07248" />
                    <rect x="28" y="57" width="9" height="11" rx="2" fill="#843E1B" />
                    <rect x="37" y="58" width="65" height="9" fill="#FFFDF8" />

                    {/* Glass Inkpot */}
                    <ellipse cx="118" cy="92" rx="14" ry="7" fill="#3B342C" opacity="0.3" />
                    <path
                      d="M108 85 C108 78, 128 78, 128 85 L126 95 C126 98, 110 98, 110 95 Z"
                      fill="#2C241E"
                    />
                    <rect x="113" y="75" width="10" height="4" rx="1" fill="#8B5A2B" />
                    
                    {/* Feather Quill Pen */}
                    <path
                      d="M120 78 C128 50, 142 30, 148 20 C146 32, 138 52, 124 74 Z"
                      fill="#C89666"
                    />
                    <path
                      d="M122 75 L144 24"
                      stroke="#8B5A2B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M136 36 C143 32, 148 38, 142 46 C138 51, 132 58, 127 65"
                      stroke="#E5BA8F"
                      strokeWidth="1"
                      fill="none"
                    />

                    {/* Small plant in clay pot */}
                    <path d="M136 94 L148 94 L145 102 L139 102 Z" fill="#C87D55" />
                    <ellipse cx="142" cy="94" rx="6" ry="2" fill="#8B4513" />
                    <path
                      d="M142 93 Q142 82 146 76 Q149 84 142 89"
                      fill="#6B8E23"
                    />
                    <path
                      d="M142 88 Q136 84 135 78 Q140 80 142 86"
                      fill="#8FBC8F"
                    />
                  </svg>
                </div>
              </div>

              {/* Text content & Action Button */}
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
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#A02D22] text-[#A02D22] hover:bg-[#A02D22] hover:text-white rounded-md text-xs sm:text-[13px] font-serif-bn font-semibold shadow-2xs transition-colors cursor-pointer"
                  >
                    <span>এখানে লেখা পাঠান</span>
                    <Send className="w-3.5 h-3.5 -rotate-12" />
                  </button>
                </div>
              </div>
            </section>
          </main>

          {/* RIGHT SIDEBAR (4 of 12 columns) */}
          <aside className="lg:col-span-3 flex flex-col space-y-2">
            
            {/* 1. Search Widget (লেখা খুঁজুন) */}
            <section
              id="sidebar-search-widget"
              className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] p-4 sm:p-5"
            >
              <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn mb-3">
                লেখা খুঁজুন
              </h3>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center gap-1.5"
              >
                <input
                  type="text"
                  id="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="এখানে লিখে খুঁজুন..."
                  className="flex-1 bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                />
                <button
                  type="submit"
                  id="search-submit-btn"
                  className="bg-[#0F3E2E] hover:bg-[#0A2E22] text-white p-2 sm:p-2.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  aria-label="অনুসন্ধান"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </section>

            {/* 2. Popular Posts Widget (জনপ্রিয় লেখা) */}
            <section
              id="sidebar-popular-widget"
              className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] p-4 sm:p-5"
            >
              <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn mb-3.5">
                জনপ্রিয় লেখা
              </h3>
              <div className="space-y-3.5">
                {POPULAR_ARTICLES.map((item) => (
                  <a
                    key={item.id}
                    href={`#popular-${item.id}`}
                    id={`popular-item-${item.id}`}
                    className="flex items-center gap-3 group cursor-pointer"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-11 h-11 rounded-md object-cover bg-gray-100 shrink-0 group-hover:opacity-90"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs sm:text-[13px] font-bold text-[#13211C] font-serif-bn group-hover:text-[#A02D22] transition-colors truncate">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-1 text-[10.5px] text-[#7C8883] mt-0.5 font-body-bn">
                        <Calendar className="w-3 h-3 text-[#9CA7A2]" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>

            {/* 3. Recent Posts Widget (সাম্প্রতিক লেখা) */}
            <section
              id="sidebar-recent-widget"
              className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] p-4 sm:p-5"
            >
              <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn mb-3">
                সাম্প্রতিক লেখা
              </h3>
              <ul className="space-y-2.5">
                {RECENT_ARTICLES.map((title, idx) => (
                  <li key={idx}>
                    <a
                      href={`#recent-${idx}`}
                      id={`recent-link-${idx}`}
                      className="flex items-start gap-1.5 text-xs text-[#2D3748] hover:text-[#A02D22] transition-colors group leading-snug"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#A02D22] shrink-0 mt-0.5" />
                      <span className="font-body-bn">{title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4. Author / Writer Directory Widget (লেখক পরিচিতি) */}
            <section
              id="sidebar-authors-widget"
              className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] p-4 sm:p-5"
            >
              <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn mb-3">
                লেখক পরিচিতি
              </h3>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E8AF70]/30 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-[#C67D33]" />
                </div>
                <p className="text-xs text-[#55625D] font-body-bn leading-relaxed">
                  বাংলা সাহিত্য-এর সাথে যুক্ত আমাদের লেখকদের পরিচিতি জানতে ক্লিক করুন
                </p>
              </div>

              <button
                id="view-all-authors-btn"
                className="w-full mt-4 bg-[#0F3E2E] hover:bg-[#0A2E22] text-white text-xs font-serif-bn font-semibold py-2 px-4 rounded-md text-center transition-colors cursor-pointer shadow-2xs"
              >
                সব লেখক দেখুন
              </button>
            </section>

          </aside>
        </div>
      </div>
    </div>
  );
}


function BlogHero() {

  return (
    <section className='bg-[#F3F4F6] lg:bg-white w-full'>
      <div>
        <div>
          <img src="/images/bloghero.jpg" alt="Blog"
           className='w-full lg:h-65 object-cover'
          />
        </div>
       </div>
    </section>
  )
}