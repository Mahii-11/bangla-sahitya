import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Flower2, Leaf, Sparkles } from 'lucide-react';
import { getLifestyleItems, getLifestyleCategories } from '../data/lifestyle';
import { handleImgError } from '../utils/imageFallback';

const CATEGORY_ICONS = {
  perfume: Flower2,
  beauty: Sparkles,
  wellness: Leaf,
};

const formatPrice = (n) => `৳ ${Number(n).toLocaleString('bn-BD')}`;

function LifestyleSkeleton() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
        <div key={n} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
          <div className="aspect-square bg-stone-200" />
          <div className="p-3 sm:p-4 space-y-3">
            <div className="h-4 bg-stone-200 rounded w-3/4" />
            <div className="h-3 bg-stone-100 rounded w-full" />
            <div className="h-9 bg-stone-200 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LifestylePage() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [list, cats] = await Promise.all([getLifestyleItems(), getLifestyleCategories()]);
        if (cancelled) return;
        setItems(Array.isArray(list) ? list : []);
        setCategories(Array.isArray(cats) ? cats : []);
      } catch (error) {
        console.error('Error loading Lifestyle data', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const categoryLabel = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.key, c.label])),
    [categories]
  );

  const visible = active === 'all' ? items : items.filter((i) => i.category === active);
  const tabs = [{ key: 'all', label: 'সব' }, ...categories];

  return (
    <div className="min-h-screen bg-[#F8F5F0] font-body-bn">
      {/* Hero */}
      <section className="bg-[#FDF9F0] border-b border-[#13211C]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 text-center space-y-3">
          <p className="text-[#C81E1E] text-xs font-bold uppercase tracking-widest">
            সুবাস · সৌন্দর্য · সুস্থতা
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif-bn font-bold text-[#0d4722] leading-tight">
            জীবনধারা
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed">
            পারফিউম, বিউটি ও ওয়েলনেস — বাংলা সাহিত্য উৎসবের বিশেষ সংগ্রহ, যা আপনার প্রতিদিনের জীবনে এনে দেবে সুবাস ও প্রশান্তি।
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-8">
        {/* Category tabs */}
        <nav
          aria-label="বিভাগসমূহ"
          className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 scrollbar-none"
        >
          {tabs.map((tab) => {
            const Icon = CATEGORY_ICONS[tab.key];
            const isActive = active === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-[13px] font-medium font-serif-bn transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#0F3E2E] text-white shadow-xs'
                    : 'bg-white hover:bg-[#FAF8F5] text-[#2D3748] border border-[#E5E0D8]'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Grid */}
        {loading ? (
          <LifestyleSkeleton />
        ) : visible.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-sm">কোনো আইটেম পাওয়া যায়নি।</div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {visible.map((item, index) => {
                            return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(index, 8) * 0.04 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col group"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={item.image}
                      alt={item.title}
                      onError={handleImgError}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-3 sm:p-4 flex-1 flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-[#A02D22] tracking-wider">
                      {categoryLabel[item.category] || item.category}
                    </span>
                    <h3 className="text-[13px] sm:text-[15px] font-serif-bn font-bold text-gray-900 leading-snug line-clamp-2 min-h-[2.4em]">
                      {item.title}
                    </h3>
                    <p className="hidden sm:block text-xs text-gray-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                                        <div className="flex items-baseline gap-2 mt-auto pt-1">
                      <span className="text-sm sm:text-base font-bold text-[#A02D22]">
                        {formatPrice(item.price)}
                      </span>
                                          </div>

                    <Link
                      to="/contact"
                      className="w-full mt-1 inline-flex items-center justify-center gap-1.5 border border-[#0F3E2E] text-[#0F3E2E] hover:bg-[#0F3E2E] hover:text-white py-2.5 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors"
                    >
                      বিস্তারিত জানুন
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
