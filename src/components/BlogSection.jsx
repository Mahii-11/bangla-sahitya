import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { getHomeBlogPost } from '../services/api';
import { Link } from 'react-router';
import BlogSkeleton from '../loader/BlogSkeleton';

import { handleImgError } from "../utils/imageFallback";
export const BlogSection = ({ onPostSelect }) => {

  const [blog, setBlog] = useState([]);
  const [loading, setLoading] = useState(true);
   
  useEffect(() => {
      const loadHero = async () => {
        try {
          setLoading(true);
          const data = await getHomeBlogPost();
          setBlog(data);
        } catch (error) {
          console.error("Error loading About Hero data", error);
        } finally {
          setLoading(false);
        }
      };
  
      loadHero();
    }, []);




    if (loading) return <BlogSkeleton />



  return (
    <section id="blog" className="py-10 sm:py-12 bg-white/40 border-t border-[#13211C]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex justify-between items-end mb-6 pb-2 border-b border-[#13211C]/10">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif-bn font-bold text-[#13211C] inline-block relative pb-1">
              আমাদের সাম্প্রতিক লেখা
              <span className="absolute bottom-[-9px] left-0 w-16 h-[2px] bg-[#A02D22]" />
            </h2>
          </div>

          {/* View All Link */}
          <Link to="/blogs">
            <button
            id="view-all-blogs-link"
            className="text-xs sm:text-sm font-bold text-[#A02D22] hover:opacity-80 transition-opacity cursor-pointer"
          >
            সবগুলো দেখুন →
          </button>
          </Link>
        </div>

        {/* 4 Cards Grid in Geometric Balance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {blog.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              onClick={() => onPostSelect(post)}
              className="bg-white rounded-sm border border-[#13211C]/10 p-3.5 sm:p-4 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col cursor-pointer group"
            >
              {/* Card Image Thumbnail */}
              <div className="h-[180px] sm:h-[190px] w-full bg-[#13211C]/5 rounded-xs overflow-hidden mb-3 relative">
                <img loading="lazy" decoding="async"
                  src={post.image}
                  onError={handleImgError}
                  alt={post.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-grow text-left">
                {/* Category Badge */}
                <span className="text-[10px] font-bold text-[#A02D22] uppercase tracking-wider mb-1 font-body-bn">
                  {post.category}
                </span>

                {/* Post Title */}
                <h3 className="text-xs sm:text-[13px] font-bold font-serif-bn text-[#13211C] group-hover:text-[#A02D22] transition-colors leading-snug line-clamp-2 min-h-[2rem]">
                  {post.title}
                </h3>

                {/* Post Snippet */}
                <p className="text-[10px] sm:text-[11px] opacity-70 leading-relaxed font-body-bn line-clamp-2 mt-1 flex-grow text-[#13211C]">
                  {post.snippet}
                </p>

                {/* Card Footer: Date & Read More */}
                <div className="mt-3 pt-2 border-t border-[#13211C]/10 flex items-center justify-between text-[10px] text-[#13211C]/60 font-body-bn">
                 <Link
                              to={`/blog/${post.slug || post.id}`}
                              id={`read-more-${post.id}`}
                              className="text-[#A02D22] font-semibold flex items-center gap-0.5 hover:underline"
                            >
                            <span className='text-[12px]'>বিস্তারিত পড়ুন</span>
                             <span className="text-[10px] leading-none">→</span>
                              </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};