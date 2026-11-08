import  { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Calendar, Clock, User, ArrowLeft, Loader2 } from 'lucide-react';
import { getBlogPostDetails } from '../services/api'; 

const BlogPostDetails = () => {
  const { id, slug } = useParams(); 
  const postId = slug || id;
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPostDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // API Call
        const res = await getBlogPostDetails(postId); 
        const data = res?.data?.data || res?.data || res;

        if (data) {
          setPost(data);
        } else {
          setError('পোস্টটি পাওয়া যায়নি।');
        }
      } catch (err) {
        console.error('Error fetching blog details:', err);
        setError('পোস্টটি লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
      } finally {
        setLoading(false);
      }
    };

    if (postId) {
      fetchPostDetails();
    }
  }, [postId]);

  // Loading State (Skeleton or Spinner)
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center text-[#1A1A1A]">
        <Loader2 className="w-10 h-10 animate-spin text-[#A02D22] mb-3" />
        <p className="font-serif text-gray-600">ব্লগ পোস্ট লোড হচ্ছে...</p>
      </div>
    );
  }

  // Error State
  if (error || !post) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold font-serif text-gray-800 mb-2">{error || 'পোস্ট পাওয়া যায়নি!'}</h2>
        <button
          onClick={() => navigate('/blog')}
          className="mt-4 bg-[#0F3E2E] text-white px-5 py-2 rounded-md font-sans text-sm hover:bg-[#0A2E22] transition-colors"
        >
          ব্লগ তালিকায় ফিরে যান
        </button>
      </div>
    );
  }

  // API Data Extraction with Fallbacks
  const title = post.title || '';
  const categoryName = post.category?.name || post.category || 'সাধারণ';
  const categoryColor = post.category_color || 'bg-[#A02D22] text-white';
  const snippet = post.snippet || post.excerpt || '';
  const content = post.content || '';
  const authorName = post.author?.name || post.author || 'অজ্ঞাত লেখক';
  const date = post.date || post.created_at || '';
  const readTime = post.read_time || '৩ মিনিট পাঠ';
  const image = post.imageUrl || post.image || '/images/placeholder.jpg';

  return (
    <article className="bg-[#FAF9F6] min-h-screen text-[#1A1A1A] font-serif py-10 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation / Back Button */}
        <div className="mb-6 flex items-center justify-between border-b border-gray-300 pb-4">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-sm font-sans font-semibold text-gray-700 hover:text-[#A02D22] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> ফিরে যান
          </button>
         {/*  <div className="flex items-center gap-4 text-gray-600">
            <button className="hover:text-[#A02D22] transition-colors" title="Share"><Share2 className="w-5 h-5" /></button>
            <button className="hover:text-[#A02D22] transition-colors" title="Save"><Bookmark className="w-5 h-5" /></button>
          </div> */}
        </div>

        {/* Category Badge */}
        <div className="text-center mb-3">
          <span className={`inline-block text-xs font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-sm ${categoryColor}`}>
            {categoryName}
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl md:text-5xl font-black text-center text-[#111] leading-tight md:leading-snug mb-4 max-w-4xl mx-auto">
          {title}
        </h1>

        {/* Snippet / Sub-heading */}
        {snippet && (
          <p className="text-lg md:text-xl text-center text-gray-600 italic max-w-3xl mx-auto mb-6 leading-relaxed">
            "{snippet}"
          </p>
        )}

        {/* Author & Date Header */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 border-y border-gray-300 py-3 mb-8 text-sm font-sans text-gray-600">
          <div className="flex items-center gap-1.5 font-medium text-gray-900">
            <User className="w-4 h-4 text-[#A02D22]" />
            <span>{authorName}</span>
          </div>
          <span className="hidden md:inline text-gray-300">•</span>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span>{date}</span>
          </div>
          <span className="hidden md:inline text-gray-300">•</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-gray-500" />
            <span>{readTime}</span>
          </div>
        </div>

        {/* Main Featured Image */}
        <div className="mb-10">
          <div className="relative overflow-hidden rounded-sm border border-gray-200 shadow-sm">
            <img fetchPriority="high" decoding="async" 
              src={image} 
              alt={title} 
              className="w-full max-h-[500px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Article Content */}
          <div className="lg:col-span-8">
            <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed font-serif text-lg md:text-xl space-y-6">
              {content.split('\n\n').map((paragraph, index) => (
                <p 
                  key={index} 
                  className={index === 0 ? "first-letter:float-left first-letter:text-6xl first-letter:font-bold first-letter:text-[#A02D22] first-letter:mr-3 first-letter:leading-none" : ""}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Newspaper Sidebar */}
          <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-gray-300 pt-8 lg:pt-0 lg:pl-8 font-sans">
            
            {/* Author Card */}
            <div className="bg-white p-5 rounded border border-gray-200 mb-8 shadow-sm">
              <h3 className="font-bold text-gray-900 border-b pb-2 mb-3 font-serif text-lg">লেখক পরিচিতি</h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#A02D22] text-white flex items-center justify-center text-xl font-bold">
                  {authorName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{authorName}</h4>
                  <p className="text-xs text-gray-500">নিয়মিত লেখক ও কলামিস্ট</p>
                </div>
              </div>
            </div>

          </aside>
        </div>

      </div>
    </article>
  );
};

export default BlogPostDetails;