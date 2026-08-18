import  { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, CheckCircle2, Clock, User } from 'lucide-react';
import { MAIN_EVENT_DATA } from '../data/content';

export const JoinModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('অংশগ্রহণকারী');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-lg bg-[#FAF9F5] rounded-sm border border-[#13211C]/20 shadow-xl p-6 sm:p-7 z-10 font-body-bn text-left overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-sm hover:bg-[#13211C]/10 text-[#13211C]/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-6 text-center flex flex-col items-center">
                <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-serif-bn text-[#13211C] mb-1">
                  ধন্যবাদ, {name}!
                </h3>
                <p className="text-xs text-[#13211C]/70 font-body-bn max-w-xs">
                  আপনার রেজিস্ট্রেশন সফল হয়েছে। উৎসবের সব আপডেট আপনার ইমেইলে পাঠিয়ে দেওয়া হবে।
                </p>
              </div>
            ) : (
              <>
                <div className="mb-5 border-b border-[#13211C]/10 pb-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-1.5 h-1.5 bg-[#A02D22] rounded-full" />
                    <span className="text-[11px] font-bold text-[#A02D22] uppercase tracking-wider">
                      বাংলা সাহিত্য উৎসব ২০২৭
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-serif-bn text-[#13211C]">
                    উৎসবে যোগ দিন
                  </h3>
                  <p className="text-xs text-[#13211C]/70 mt-0.5">
                    ওয়াশিংটন ডিসিতে বাংলা সাহিত্যের মিলনমেলায় অংশ নিতে ফর্মটি পূরণ করুন।
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] mb-1">
                      আপনার নাম *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="উদা: আব্দুল্লাহ আল মামুন"
                      className="w-full bg-white border border-[#13211C]/20 rounded-sm px-3 py-2 text-xs text-[#13211C] focus:outline-none focus:border-[#A02D22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] mb-1">
                      ইমেইল ঠিকানা *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@example.com"
                      className="w-full bg-white border border-[#13211C]/20 rounded-sm px-3 py-2 text-xs text-[#13211C] focus:outline-none focus:border-[#A02D22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] mb-1">
                      অংশগ্রহণের ভূমিকা
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-white border border-[#13211C]/20 rounded-sm px-3 py-2 text-xs text-[#13211C] focus:outline-none focus:border-[#A02D22]"
                    >
                      <option value="অংশগ্রহণকারী">সাধারণ দর্শক / অংশগ্রহণকারী</option>
                      <option value="লেখক/কবি">লেখক / কবি / বক্তা</option>
                      <option value="স্বেচ্ছাসেবী">স্বেচ্ছাসেবী (Volunteer)</option>
                      <option value="স্পন্সর">স্পন্সর / পৃষ্ঠপোষক</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#A02D22] hover:bg-[#882218] text-white py-2.5 rounded-sm font-semibold text-xs shadow-xs transition-colors cursor-pointer uppercase tracking-wider"
                    >
                      নিবন্ধন সম্পন্ন করুন
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const SaveDateModal = ({ isOpen, onClose }) => {
  const handleAddToCalendar = () => {
    const title = encodeURIComponent('বাংলা সাহিত্য উৎসব ২০২৭ - ওয়াশিংটন ডিসি');
    const details = encodeURIComponent('তিন দিনব্যাপী বাংলা সাহিত্য, সংস্কৃতি ও সম্প্রদায়ের মহা সম্মেলন।');
    const location = encodeURIComponent('Washington DC, USA');
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270518T140000Z/20270520T220000Z&details=${details}&location=${location}`;
    window.open(gCalUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-md bg-[#FAF9F5] rounded-sm border border-[#13211C]/20 shadow-xl p-6 z-10 font-body-bn text-left"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-sm hover:bg-[#13211C]/10 text-[#13211C]/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-10 h-10 rounded-full bg-[#A02D22]/10 text-[#A02D22] flex items-center justify-center mb-3">
              <Calendar className="w-5 h-5" />
            </div>

            <h3 className="text-lg font-bold font-serif-bn text-[#13211C]">
              তারিখটি ক্যালেন্ডারে রাখুন
            </h3>
            <p className="text-xs text-[#13211C]/70 mt-0.5 mb-4">
              ১৮, ১৯, ২০ মে ২০২৭ | ওয়াশিংটন ডিসি, যুক্তরাষ্ট্র
            </p>

            <div className="bg-white p-3.5 rounded-sm space-y-1.5 mb-5 border border-[#13211C]/10 text-xs text-[#13211C]">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#A02D22]" />
                <span className="font-semibold">তারিখ: ১৮-২০ মে ২০২৭</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#A02D22]" />
                <span>স্থান: কনভেনশন সেন্টার, ওয়াশিংটন ডিসি</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleAddToCalendar}
                className="w-full bg-[#A02D22] hover:bg-[#882218] text-white py-2 rounded-sm font-semibold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Google Calendar-এ যোগ করুন</span>
              </button>
              <button
                onClick={onClose}
                className="w-full bg-white border border-[#13211C]/20 text-[#13211C] hover:bg-[#13211C]/5 py-2 rounded-sm font-semibold text-xs transition-colors cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const EventDetailsModal = ({ isOpen, onClose, onJoinClick }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF9F5] rounded-sm border border-[#13211C]/20 shadow-xl p-6 sm:p-7 z-10 font-body-bn text-left"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-sm hover:bg-[#13211C]/10 text-[#13211C]/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-bold text-[#A02D22] uppercase tracking-wider">
              {MAIN_EVENT_DATA.badge}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif-bn text-[#13211C] mt-1">
              {MAIN_EVENT_DATA.title}
            </h2>
            <p className="text-xs font-semibold text-[#13211C]/70 mt-0.5">
              {MAIN_EVENT_DATA.fullLocation} | {MAIN_EVENT_DATA.dates}
            </p>

            <div className="mt-4 space-y-3 text-xs text-[#13211C]/80 leading-relaxed">
              <p>
                {MAIN_EVENT_DATA.description}
              </p>
              
              <div className="border-t border-[#13211C]/10 pt-3">
                <h4 className="font-bold text-sm font-serif-bn text-[#13211C] mb-2.5">
                  উৎসবের প্রধান আকর্ষণসমূহ:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 bg-white rounded-sm border border-[#13211C]/10">
                    <div className="font-bold text-[#A02D22]">দিন ১: উদ্বোধনী ও কবিতা সন্ধ্যা</div>
                    <div className="text-[#13211C]/70 mt-0.5">দেশ-বিদেশের খ্যাতনামা কবিদের কবিতা পাঠ ও বিশেষ আলোচনা।</div>
                  </div>
                  <div className="p-2.5 bg-white rounded-sm border border-[#13211C]/10">
                    <div className="font-bold text-[#A02D22]">দিন ২: বইমেলা ও সাহিত্য সেমিনার</div>
                    <div className="text-[#13211C]/70 mt-0.5">নতুন বইয়ের মোড়ক উন্মোচন, কথাসাহিত্যের সমসাময়িক ধারা ও পাঠচক্র।</div>
                  </div>
                  <div className="p-2.5 bg-white rounded-sm border border-[#13211C]/10">
                    <div className="font-bold text-[#A02D22]">দিন ৩: সাংস্কৃতিক সন্ধ্যা ও সম্মাননা</div>
                    <div className="text-[#13211C]/70 mt-0.5">রবীন্দ্র-নজরুল সঙ্গীত, আবৃত্তি নাটক ও সাহিত্যরত্ন পুরস্কার প্রদান।</div>
                  </div>
                  <div className="p-2.5 bg-white rounded-sm border border-[#13211C]/10">
                    <div className="font-bold text-[#A02D22]">শিশু-কিশোর কর্ণার</div>
                    <div className="text-[#13211C]/70 mt-0.5">নতুন প্রজন্মের জন্য বাংলা বর্ণমালা কর্মশালা, ছড়া প্রতিযোগিতা ও চিত্রাঙ্কন।</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[#13211C]/10 flex items-center justify-between gap-4">
              <button
                onClick={() => {
                  onClose();
                  onJoinClick();
                }}
                className="bg-[#A02D22] hover:bg-[#882218] text-white px-5 py-2 rounded-sm font-semibold text-xs shadow-xs transition-colors cursor-pointer"
              >
                এখনই নিবন্ধন করুন
              </button>
              <button
                onClick={onClose}
                className="text-xs font-semibold text-[#13211C]/70 hover:text-[#13211C] transition-colors"
              >
                ফিরে যান
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const BlogDetailModal = ({ post, onClose }) => {
  return (
    <AnimatePresence>
      {post && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#FAF9F5] rounded-sm border border-[#13211C]/20 shadow-xl p-6 sm:p-7 z-10 font-body-bn text-left"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-sm hover:bg-[#13211C]/10 text-[#13211C]/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-3">
              <span className="text-[10px] font-bold text-[#A02D22] uppercase tracking-wider font-body-bn">
                {post.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-serif-bn text-[#13211C] mt-1 leading-tight">
                {post.title}
              </h2>
              <div className="flex items-center gap-4 text-[11px] text-[#13211C]/60 mt-2 pt-2 border-t border-[#13211C]/10">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-[#A02D22]" />
                  <span>{post.date}</span>
                </div>
                {post.author && (
                  <div className="flex items-center gap-1.5">
                    <User className="w-3 h-3 text-[#A02D22]" />
                    <span>লেখক: {post.author}</span>
                  </div>
                )}
                {post.readTime && (
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-[#A02D22]" />
                    <span>{post.readTime}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="text-xs text-[#13211C]/85 leading-relaxed space-y-3 pt-2 font-body-bn">
              <p className="font-medium text-[#13211C] italic border-l-2 border-[#A02D22] pl-3 py-1 bg-white">
                "{post.snippet}"
              </p>
              <p>{post.content}</p>
              <p>
                বাংলা সাহিত্যের গভীরতা ও এর মাধুর্য আমাদের প্রবাস জীবনেও স্বদেশের অনুভূতি জাগিয়ে রাখে। উৎসবের মঞ্চে এমন বহু গবেষণামূলক ও নান্দনিক রচনার ওপর বিশেষ অধিবেশন অনুষ্ঠিত হবে।
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-[#13211C]/10 flex justify-end">
              <button
                onClick={onClose}
                className="bg-[#13211C] hover:bg-[#1E332C] text-white px-5 py-1.5 rounded-sm font-semibold text-xs transition-colors cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};