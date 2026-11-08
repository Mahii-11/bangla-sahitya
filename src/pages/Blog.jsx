import { useEffect, useState } from 'react';
import {
  Search,
  Calendar,
  Eye,
  User,
  ChevronRight,
  Users,
} from 'lucide-react';
import BlogHero from '../components/BlogHero';
import {
  getCategory,
  getBlogPost,
  getPopularBlogPost,
  getRecentBlogPost,
} from '../services/api';
import BannerSection from '../components/BannerSection';
import {Link} from "react-router";
import { handleImgError } from "../utils/imageFallback";

// ==========================================
// SKELETON LOADERS
// ==========================================

function CategorySkeleton() {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1.5 animate-pulse">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="h-8 w-16 sm:w-20 bg-gray-200 rounded-lg shrink-0" />
      ))}
    </div>
  );
}

function ArticleCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-[#EFEBE3] p-3 flex flex-col justify-between animate-pulse">
      <div>
        <div className="w-full h-[155px] bg-gray-200 rounded-lg mb-3" />
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-3" />
        <div className="h-3 bg-gray-200 rounded w-full mb-1" />
        <div className="h-3 bg-gray-200 rounded w-4/5" />
      </div>
      <div className="mt-4 pt-2.5 border-t border-gray-100 flex justify-between">
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-3 bg-gray-200 rounded w-1/4" />
      </div>
    </div>
  );
}

function PopularArticleSkeleton() {
  return (
    <div className="flex items-center gap-3 animate-pulse">
      <div className="w-11 h-11 bg-gray-200 rounded-md shrink-0" />
      <div className="flex-1 space-y-1.5">
        <div className="h-3 bg-gray-200 rounded w-5/6" />
        <div className="h-2.5 bg-gray-200 rounded w-1/2" />
      </div>
    </div>
  );
}

function RecentArticleSkeleton() {
  return (
    <div className="flex items-center gap-2 animate-pulse">
      <div className="w-3.5 h-3.5 bg-gray-200 rounded-xs shrink-0" />
      <div className="h-3 bg-gray-200 rounded w-4/5" />
    </div>
  );
}

// ==========================================
// MAIN BLOG PAGE COMPONENT
// ==========================================

export default function Blog() {
    const scrollToForm = () => {
    const formElement = document.getElementById("send-message");
    if (formElement) {
      formElement.scrollIntoView({ 
        behavior: "smooth", 
        block: "start",
        inline: "nearest"
      });
    }
  };



  return (
    <div>
      <BlogHero onEnterestContact={scrollToForm}/>
      <BlogPage sectionId="send-message" />
    </div>
  );
}

function BlogPage({sectionId}) {
  // States for Data
  const [categories, setCategories] = useState(['সব']);
  const [articles, setArticles] = useState([]);
  const [popularArticles, setPopularArticles] = useState([]);
  const [recentArticles, setRecentArticles] = useState([]);

  // Loading States
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingArticles, setLoadingArticles] = useState(true);
  const [loadingPopular, setLoadingPopular] = useState(true);
  const [loadingRecent, setLoadingRecent] = useState(true);

  // Filter and Search States
  const [selectedCategory, setSelectedCategory] = useState('সব');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const res = await getCategory();
        const categoryList = res?.data?.data || res?.data || res || [];

        if (Array.isArray(categoryList)) {
          const fetchedNames = categoryList
            .map((item) => (typeof item === 'object' ? item.name : item))
            .filter((name) => name !== 'সব');

          setCategories(['সব', ...fetchedNames]);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Fetch Blog Posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoadingArticles(true);
        const res = await getBlogPost();
        const postsList = res?.data?.data || res?.data || res || [];
        setArticles(postsList);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
      } finally {
        setLoadingArticles(false);
      }
    };

    fetchPosts();
  }, []);

  // Fetch Popular Posts
  useEffect(() => {
    const fetchPopularPosts = async () => {
      try {
        setLoadingPopular(true);
        const res = await getPopularBlogPost();
        const popularList = res?.data?.data || res?.data || res || [];
        setPopularArticles(popularList);
      } catch (error) {
        console.error('Error fetching popular posts:', error);
      } finally {
        setLoadingPopular(false);
      }
    };

    fetchPopularPosts();
  }, []);

  // Fetch Recent Posts
  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        setLoadingRecent(true);
        const res = await getRecentBlogPost();
        const recentList = res?.data?.data || res?.data || res || [];
        setRecentArticles(recentList);
      } catch (error) {
        console.error('Error fetching recent posts:', error);
      } finally {
        setLoadingRecent(false);
      }
    };

    fetchRecentPosts();
  }, []);

  // Filter Articles Logic
  const filteredArticles = articles.filter((article) => {
    const categoryName = article.category?.name || article.category || '';
    const title = article.title || '';
    const excerpt = article.excerpt || article.content || '';

    const matchesCategory =
      selectedCategory === 'সব' || categoryName === selectedCategory;
    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#13211C] p-4 sm:p-6 md:p-8 lg:p-10 font-body-bn selection:bg-[#A02D22] selection:text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* MAIN CONTENT AREA */}
          <main className="lg:col-span-9 flex flex-col space-y-6">
            
            {/* Category Filter Pills */}
            <nav id="category-nav" aria-label="বিভাগসমূহ">
              {loadingCategories ? (
                <CategorySkeleton />
              ) : (
                <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
                  {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        id={`cat-btn-${cat}`}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-[12px] font-medium font-serif-bn transition-colors whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-[#0F3E2E] text-white shadow-xs'
                            : 'bg-[#FAF8F5] hover:bg-white text-[#2D3748] border border-[#E5E0D8]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              )}
            </nav>

            {/* Articles Grid */}
            <section id="articles-grid" aria-label="নিবন্ধ তালিকা">
              {loadingArticles ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <ArticleCardSkeleton key={n} />
                  ))}
                </div>
              ) : filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredArticles.map((article) => {
                    const categoryName = article.category?.name || article.category || 'সাধারণ';
                    return (
                      <article
                        key={article.id}
                        id={`article-card-${article.id}`}
                        className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow duration-200"
                      >
                        <div className="p-3">
                          <div className="relative w-full h-[200px] rounded-lg overflow-hidden bg-gray-100">
                            <img loading="lazy" decoding="async"
                              src={article.imageUrl || article.image}
                              onError={handleImgError}
                              alt={article.title}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <span className="absolute bottom-2 left-2 bg-[#0F3E2E] text-white text-[11px] font-medium font-serif-bn px-2.5 py-0.5 rounded-xs shadow-xs">
                              {categoryName}
                            </span>
                          </div>

                          <h3 className="mt-3 text-[14px] sm:text-[15px] font-bold text-[#13211C] font-serif-bn leading-snug line-clamp-1">
                            {article.title}
                          </h3>

                          <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-[#55625D]">
                            <User className="w-3.5 h-3.5 text-[#55625D]" />
                            <span className="font-medium">
                              {article.author?.name || article.author || 'অজ্ঞাত লেখক'}
                            </span>
                          </div>

                          <p className="mt-2 text-[12px] text-[#55625D] font-body-bn leading-relaxed line-clamp-2">
                            {article.excerpt || article.content}
                          </p>
                        </div>

                        <div className="px-3 py-2.5 mt-2 border-t border-[#F2ECE1] flex items-center justify-between text-[11px] text-[#6B7772]">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#85928C]" />
                              {article.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="w-3.5 h-3.5 text-[#85928C]" />
                              {article.views || 0}
                            </span>
                          </div>

                         <Link
                              to={`/blog/${article.slug || article.id}`}
                              id={`read-more-${article.id}`}
                              className="text-[#A02D22] font-semibold flex items-center gap-0.5 hover:underline"
                            >
                        <span>বিস্তারিত পড়ুন</span>
                         <span className="text-[10px] leading-none">→</span>
                              </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-xl border border-[#EFEBE3]">
                  <p className="text-gray-500 font-serif-bn">কোনো পোস্ট পাওয়া যায়নি।</p>
                </div>
              )}
            </section>

            {/* Pagination */}
            <nav
              id="pagination-nav"
              aria-label="পৃষ্ঠা পরিবর্তন"
              className="flex items-center justify-center gap-1.5 pt-2"
            >
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  id={`page-${page}`}
                  onClick={() => setCurrentPage(page)}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                    currentPage === page
                      ? 'bg-[#0F3E2E] text-white'
                      : 'bg-white border border-[#E5E0D8] text-[#2D3748] hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <span className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-xs text-gray-400">
                ...
              </span>
              <button
                id="page-next"
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded text-xs font-semibold flex items-center justify-center bg-white border border-[#E5E0D8] text-[#2D3748] hover:bg-gray-50 cursor-pointer"
                aria-label="পরবর্তী পৃষ্ঠা"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </nav>

            <BannerSection id={sectionId} />
          </main>

          {/* RIGHT SIDEBAR */}
          <aside className="lg:col-span-3 flex flex-col space-y-4">
            
            {/* Search Widget */}
            <section id="sidebar-search-widget" className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] p-4 sm:p-5">
              <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn mb-3">
                লেখা খুঁজুন
              </h3>
              <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-1.5">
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

            {/* Popular Posts Widget */}
            <section id="sidebar-popular-widget" className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] p-4 sm:p-5">
              <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn mb-3.5">
                জনপ্রিয় লেখা
              </h3>
              <div className="space-y-3.5">
                {loadingPopular ? (
                  [1, 2, 3, 4].map((n) => <PopularArticleSkeleton key={n} />)
                ) : popularArticles.length > 0 ? (
                  popularArticles.map((item) => (
                    <a
                      key={item.id}
                      href={`/blog/${item.slug || item.id}`}
                      id={`popular-item-${item.id}`}
                      className="flex items-center gap-3 group cursor-pointer"
                    >
                      <img loading="lazy" decoding="async"
                        src={item.imageUrl || item.image}
                        onError={handleImgError}
                        alt={item.title}
                        className="w-14 h-14 rounded-md object-cover bg-gray-100 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs sm:text-[13px] font-bold text-[#13211C] font-serif-bn group-hover:text-[#A02D22] transition-colors truncate">
                          {item.title}
                        </h4>
                        <div className="flex items-center gap-1 text-[10.5px] text-[#7C8883] mt-0.5 font-body-bn">
                          <Calendar className="w-3 h-3 text-[#9CA7A2]" />
                          <span>{item.date || item.created_at}</span>
                        </div>
                      </div>
                    </a>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 font-body-bn">কোনো জনপ্রিয় লেখা পাওয়া যায়নি</p>
                )}
              </div>
            </section>

            {/* Recent Posts Widget */}
            <section id="sidebar-recent-widget" className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] p-4 sm:p-5">
              <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn mb-3">
                সাম্প্রতিক লেখা
              </h3>
              <ul className="space-y-2.5">
                {loadingRecent ? (
                  [1, 2, 3, 4].map((n) => <RecentArticleSkeleton key={n} />)
                ) : recentArticles.length > 0 ? (
                  recentArticles.map((item, idx) => {
                    const title = typeof item === 'string' ? item : item.title;
                    const id = item.id || idx;
                    return (
                      <li key={id}>
                        <a
                          href={`/blog/${item.slug || id}`}
                          id={`recent-link-${id}`}
                          className="flex items-start gap-1.5 text-xs text-[#2D3748] hover:text-[#A02D22] transition-colors group leading-snug"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-[#A02D22] shrink-0 mt-0.5" />
                          <span className="font-body-bn line-clamp-1">{title}</span>
                        </a>
                      </li>
                    );
                  })
                ) : (
                  <p className="text-xs text-gray-400 font-body-bn">কোনো সাম্প্রতিক লেখা পাওয়া যায়নি</p>
                )}
              </ul>
            </section>

            {/* Author Directory Widget */}
            <section id="sidebar-authors-widget" className="bg-white rounded-xl shadow-xs border border-[#EFEBE3] p-4 sm:p-5">
              <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn mb-3">
                লেখক পরিচিতি
              </h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E8AF70]/30 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-[#C67D33]" />
                </div>
                <p className="text-xs text-[#55625D] font-body-bn leading-relaxed">
                  আমাদের প্ল্যাটফর্মের লেখকদের পরিচিতি এবং তাদের লেখা দেখতে পারেন।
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