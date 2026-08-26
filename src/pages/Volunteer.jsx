import { useEffect, useState } from 'react';
import VolunteerHero from "../components/VolunteerHero";
import {
  Users,
  PenTool,
  Camera,
  Smartphone,
  Palette,
  HeartHandshake,
  Star,
  Award,
  Medal,
  Leaf,
  ChevronDown,
  ArrowRight,
  Mail,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import { getTestimonial, getVolunteerRole, getWhyVolunteer } from '../services/api';
import VolunteerSkeleton from '../loader/VolunteerSkeleton';

// Icon Map with Component, Default Text Color, and Default Background Class
const ICON_MAP = {
  Users: {
    icon: Users,
    iconColor: 'text-[#0F3E2E]',
    bgColor: 'bg-[#EBF3EF]',
    bgClass: 'bg-[#A02D22]'
  },
  PenTool: {
    icon: PenTool,
    iconColor: 'text-[#A02D22]',
    bgColor: 'bg-[#FCEEEB]',
    bgClass: 'bg-[#0F3E2E]'
  },
  Camera: {
    icon: Camera,
    iconColor: 'text-[#0F3E2E]',
    bgColor: 'bg-[#EBF3EF]',
    bgClass: 'bg-[#0F3E2E]'
  },
  Smartphone: {
    icon: Smartphone,
    iconColor: 'text-[#A02D22]',
    bgColor: 'bg-[#FCEEEB]',
    bgClass: 'bg-[#A02D22]'
  },
  Palette: {
    icon: Palette,
    iconColor: 'text-[#0F3E2E]',
    bgColor: 'bg-[#EBF3EF]',
    bgClass: 'bg-[#0F3E2E]'
  },
  HeartHandshake: {
    icon: HeartHandshake,
    iconColor: 'text-[#A02D22]',
    bgColor: 'bg-[#FCEEEB]',
    bgClass: 'bg-[#A02D22]'
  },
  Star: {
    icon: Star,
    iconColor: 'text-[#0F3E2E]',
    bgColor: 'bg-[#EBF3EF]',
    bgClass: 'bg-[#0F3E2E]'
  },
  Award: {
    icon: Award,
    iconColor: 'text-[#0F3E2E]',
    bgColor: 'bg-[#EBF3EF]',
    bgClass: 'bg-[#0F3E2E]'
  },
  Medal: {
    icon: Medal,
    iconColor: 'text-[#A02D22]',
    bgColor: 'bg-[#FCEEEB]',
    bgClass: 'bg-[#A02D22]'
  },
  Leaf: {
    icon: Leaf,
    iconColor: 'text-[#0F3E2E]',
    bgColor: 'bg-[#EBF3EF]',
    bgClass: 'bg-[#0F3E2E]'
  }
};

export default function Volunteer() {
  return (
    <div>
      <VolunteerHero />
      <VolunteerSection />
    </div>
  );
}

function VolunteerSection() {
  const [roles, setRole] = useState([]);
  const [why, setWhy] = useState([]);
  const [testimonials, SetTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVolunteer = async () => {
      try {
        setLoading(true);
        const [roleData, whyData, testimonialsData] = await Promise.all([
          getVolunteerRole(),
          getWhyVolunteer(),
          getTestimonial(),
        ]);
        setRole(roleData);
        setWhy(whyData);
        SetTestimonials(testimonialsData);
      } catch (error) {
        console.error("Error fetching volunteer data", error);
      } finally {
        setLoading(false);
      }
    };

    loadVolunteer();
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    location: '',
    interest: '',
    experience: '',
    reason: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        age: '',
        email: '',
        phone: '',
        location: '',
        interest: '',
        experience: '',
        reason: ''
      });
    }, 3500);
  };

  if (loading) return <VolunteerSkeleton />

  return (
    <section
      id="volunteer"
      aria-label="স্বেচ্ছাসেবক হিসেবে যুক্ত হোন"
      className="bg-[#FBF8F3] text-[#13211C] py-8 sm:py-12 px-4 sm:px-6 md:px-8 font-body-bn selection:bg-[#A02D22] selection:text-white"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT MAIN AREA (8 of 12 columns) */}
          <div className="lg:col-span-8 flex flex-col space-y-10">
            
            {/* SECTION 1: Volunteer Roles */}
            <div>
              <div className="text-center mb-6">
                <h2 className="text-base sm:text-xl md:text-[22px] font-bold text-[#13211C] font-serif-bn">
                  স্বেচ্ছাসেবক হিসেবে যুক্ত হতে পারেন
                </h2>
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  <span className="w-10 h-[1.5px] bg-[#C59B75]/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A02D22]" />
                  <span className="w-10 h-[1.5px] bg-[#C59B75]/60" />
                </div>
              </div>

              {/* Roles Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                {roles.map((role) => {
                  // Fallback handling if icon key comes as string from backend
                  const iconConfig = typeof role.icon === 'string' ? ICON_MAP[role.icon] : null;
                  const IconComponent = iconConfig ? iconConfig.icon : (role.icon || HelpCircle);
                  const iconColor = role.iconColor || iconConfig?.iconColor || 'text-[#0F3E2E]';
                  const bgColor = role.bgColor || iconConfig?.bgColor || 'bg-[#EBF3EF]';

                  return (
                    <div
                      key={role.id || role.title}
                      id={`role-${role.id}`}
                      className="bg-white rounded-xl border border-[#EFEAE1] p-5 shadow-2xs hover:shadow-sm transition-all text-center flex flex-col items-center"
                    >
                      <div className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center mb-3.5`}>
                        <IconComponent className={`w-5 h-5 ${iconColor}`} />
                      </div>
                      <h3 className="text-[15px] sm:text-base font-bold text-[#13211C] font-serif-bn">
                        {role.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#55625D] font-body-bn leading-relaxed">
                        {role.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECTION 2: Why Volunteer? */}
            <div>
              <div className="text-center mb-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#13211C] font-serif-bn">
                  কেন স্বেচ্ছাসেবক হবেন?
                </h2>
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  <span className="w-8 h-[1.5px] bg-[#C59B75]/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A02D22]" />
                  <span className="w-8 h-[1.5px] bg-[#C59B75]/60" />
                </div>
              </div>

              {/* 5-Column Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
                {why.map((item) => {
                  const iconConfig = typeof item.icon === 'string' ? ICON_MAP[item.icon] : null;
                  const IconComponent = iconConfig ? iconConfig.icon : (item.icon || HelpCircle);
                  const bgClass = item.bgClass || iconConfig?.bgClass || 'bg-[#0F3E2E]';

                  return (
                    <div
                      key={item.id || item.title}
                      id={`benefit-${item.id}`}
                      className="bg-white rounded-xl border border-[#EFEAE1] p-4 text-center flex flex-col items-center shadow-2xs"
                    >
                      <div className={`w-10 h-10 rounded-full ${bgClass} flex items-center justify-center text-white mb-3 shadow-xs`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs sm:text-[13px] font-bold text-[#13211C] font-serif-bn">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] text-[#63706A] font-body-bn leading-snug">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECTION 3: Volunteer Testimonials */}
            <div>
              <div className="text-center mb-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#13211C] font-serif-bn">
                  স্বেচ্ছাসেবকদের কথা
                </h2>
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  <span className="w-8 h-[1.5px] bg-[#C59B75]/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A02D22]" />
                  <span className="w-8 h-[1.5px] bg-[#C59B75]/60" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    id={`testimonial-card-${t.id}`}
                    className="bg-white rounded-xl border border-[#EFEAE1] p-4.5 shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-2xl font-serif text-[#A02D22] leading-none block select-none">
                        “
                      </span>
                      <p className="text-xs text-[#55625D] font-body-bn leading-relaxed mt-1">
                        {t.quote}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 mt-4 pt-3 border-t border-[#F2ECE1]">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-8 h-8 rounded-full object-cover bg-gray-100 shrink-0"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#13211C] font-serif-bn truncate">
                          {t.name}
                        </h4>
                        <p className="text-[10px] text-[#7C8883] font-body-bn truncate">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-1.5 mt-4">
                <span className="w-2 h-2 rounded-full bg-[#A02D22]" />
                <span className="w-2 h-2 rounded-full bg-gray-300" />
                <span className="w-2 h-2 rounded-full bg-gray-300" />
                <span className="w-2 h-2 rounded-full bg-gray-300" />
              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR: APPLICATION FORM */}
          <aside className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-[#EFEAE1] p-5 sm:p-6 shadow-xs">
              
              <div className="text-center mb-5">
                <h3 className="text-lg sm:text-xl font-bold text-[#13211C] font-serif-bn">
                  আবেদন ফরম
                </h3>
                <div className="flex items-center justify-center gap-1 mt-1.5">
                  <span className="w-6 h-[1.5px] bg-[#C59B75]/60" />
                  <span className="w-1 h-1 rounded-full bg-[#A02D22]" />
                  <span className="w-6 h-[1.5px] bg-[#C59B75]/60" />
                </div>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#0F3E2E] mx-auto animate-bounce" />
                  <h4 className="text-base font-bold font-serif-bn text-[#0F3E2E]">
                    আবেদন সফলভাবে গ্রহণ করা হয়েছে!
                  </h4>
                  <p className="text-xs text-[#55625D] font-body-bn leading-relaxed px-4">
                    ধন্যবাদ। আমাদের টিম শীঘ্রই আপনার সাথে ইমেইল ও ফোনে যোগাযোগ করবে।
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  
                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
                      নাম <span className="text-[#A02D22]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="আপনার পূর্ণ নাম লিখুন"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
                      বয়স <span className="text-[#A02D22]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="আপনার বয়স লিখুন"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
                      ইমেইল <span className="text-[#A02D22]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="আপনার ইমেইল লিখুন"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
                      মোবাইল নম্বর <span className="text-[#A02D22]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="আপনার মোবাইল নম্বর লিখুন"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
                      অবস্থান <span className="text-[#A02D22]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="আপনার শহর / এলাকা লিখুন"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
                      আগ্রহের ক্ষেত্র <span className="text-[#A02D22]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] appearance-none focus:outline-none focus:border-[#0F3E2E] cursor-pointer"
                      >
                        <option value="">একটি ক্ষেত্র নির্বাচন করুন</option>
                        <option value="event">ইভেন্ট ম্যানেজমেন্ট</option>
                        <option value="writing">কনটেন্ট রাইটিং</option>
                        <option value="media">ফটোগ্রাফি ও ভিডিও</option>
                        <option value="social">সোশ্যাল মিডিয়া</option>
                        <option value="design">গ্রাফিক ডিজাইন</option>
                        <option value="outreach">কমিউনিটি আউটরিচ</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
                      অভিজ্ঞতা (যদি থাকে)
                    </label>
                    <input
                      type="text"
                      placeholder="আপনার অভিজ্ঞতা লিখুন"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
                      আপনি কেন আমাদের সঙ্গে যুক্ত হতে চান? <span className="text-[#A02D22]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="আপনার উত্তর লিখুন"
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-volunteer-application"
                    className="w-full mt-2 bg-[#0F3E2E] hover:bg-[#0A2E22] active:bg-[#072017] text-[#FFFFFF] py-2.5 px-4 rounded-lg font-serif-bn font-semibold text-xs sm:text-[13px] flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                  >
                    <span>আবেদন করুন</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              <div className="mt-5 pt-4 border-t border-[#F2ECE1] flex items-start gap-3 bg-[#FAF8F5] p-3 rounded-lg">
                <div className="p-1.5 bg-[#FCEEEB] text-[#A02D22] rounded-md shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#13211C] font-serif-bn">
                    প্রশ্ন আছে?
                  </h4>
                  <p className="text-[11px] text-[#55625D] font-body-bn mt-0.5">
                    আমাদের লিখুন:{' '}
                    <a
                      href="mailto:volunteer@banglasahitya.org"
                      className="text-[#A02D22] hover:underline font-medium break-all"
                    >
                      volunteer@banglasahitya.org
                    </a>
                  </p>
                </div>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}