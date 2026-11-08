import { useEffect, useState } from 'react';
import VolunteerHero from "../components/VolunteerHero";
import {
  Users, PenTool, Camera, Smartphone, Palette, HeartHandshake,
  Star, Award, Medal, Leaf, ChevronDown, ArrowRight, 
  CheckCircle2, HelpCircle, Loader2, Upload, AlertCircle, X, FileText
} from 'lucide-react';
import { getTestimonial, getVolunteerRole, getWhyVolunteer, submitVolunteerForm } from '../services/api';
import VolunteerSkeleton from '../loader/VolunteerSkeleton';

const ICON_MAP = {
  Users: { icon: Users, iconColor: 'text-[#0F3E2E]', bgColor: 'bg-[#EBF3EF]', bgClass: 'bg-[#A02D22]' },
  PenTool: { icon: PenTool, iconColor: 'text-[#A02D22]', bgColor: 'bg-[#FCEEEB]', bgClass: 'bg-[#0F3E2E]' },
  Camera: { icon: Camera, iconColor: 'text-[#0F3E2E]', bgColor: 'bg-[#EBF3EF]', bgClass: 'bg-[#0F3E2E]' },
  Smartphone: { icon: Smartphone, iconColor: 'text-[#A02D22]', bgColor: 'bg-[#FCEEEB]', bgClass: 'bg-[#A02D22]' },
  Palette: { icon: Palette, iconColor: 'text-[#0F3E2E]', bgColor: 'bg-[#EBF3EF]', bgClass: 'bg-[#0F3E2E]' },
  HeartHandshake: { icon: HeartHandshake, iconColor: 'text-[#A02D22]', bgColor: 'bg-[#FCEEEB]', bgClass: 'bg-[#A02D22]' },
  Star: { icon: Star, iconColor: 'text-[#0F3E2E]', bgColor: 'bg-[#EBF3EF]', bgClass: 'bg-[#0F3E2E]' },
  Award: { icon: Award, iconColor: 'text-[#0F3E2E]', bgColor: 'bg-[#EBF3EF]', bgClass: 'bg-[#0F3E2E]' },
  Medal: { icon: Medal, iconColor: 'text-[#A02D22]', bgColor: 'bg-[#FCEEEB]', bgClass: 'bg-[#A02D22]' },
  Leaf: { icon: Leaf, iconColor: 'text-[#0F3E2E]', bgColor: 'bg-[#EBF3EF]', bgClass: 'bg-[#0F3E2E]' }
};

export default function Volunteer() {
  const scrollToForm = () => {
    const formElement = document.getElementById("volunteer-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div>
      <VolunteerHero onJoinClick={scrollToForm}/>
      <VolunteerSection />
    </div>
  );
}

function VolunteerSection() {
  const [roles, setRole] = useState([]);
  const [why, setWhy] = useState([]);
  const [testimonials, SetTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [fileError, setFileError] = useState('');

  useEffect(() => {
    const loadVolunteer = async () => {
      try {
        setLoading(true);
        const [roleData, whyData, testimonialsData] = await Promise.all([
          getVolunteerRole(),
          getWhyVolunteer(),
          getTestimonial(),
        ]);
        setRole(roleData || []);
        setWhy(whyData || []);
        SetTestimonials(testimonialsData || []);
      } catch (error) {
        console.error("Error fetching volunteer data", error);
      } finally {
        setLoading(false);
      }
    };

    loadVolunteer();
  }, []);

  // ✅ CV সহ Initial State
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    mobile: '',
    location: '',
    interest_area: '',
    experience: '',
    cv: null 
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mobileError, setMobileError] = useState('');

  // মোবাইল নম্বর ইনপুট হ্যান্ডলার (শুধুমাত্র সংখ্যা এবং ১১ ডিজিট চেক)
  const handleMobileChange = (e) => {
    const value = e.target.value;
    const numericValue = value.replace(/\D/g, '');

    if (numericValue.length > 11) {
      setMobileError('মোবাইল নম্বর ১১ ডিজিটের বেশি হতে পারবে না।');
    } else {
      setMobileError('');
    }

    setFormData({ ...formData, mobile: numericValue });
  };

  // ফাইল সিলেক্ট হ্যান্ডলার উইথ ভ্যালিডেশন
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFileError('');

    if (!selectedFile) return;

    // ফাইল টাইপ ও সাইজ চেক (উদাহরণ: PDF/DOCX এবং সর্বোচ্চ 5MB)
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSizeInBytes = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(selectedFile.type)) {
      setFileError('শুধুমাত্র PDF অথবা Word (.doc/.docx) ফাইল আপলোড করতে পারবেন।');
      setFormData({ ...formData, cv: null });
      return;
    }

    if (selectedFile.size > maxSizeInBytes) {
      setFileError('ফাইল সাইজ সর্বোচ্চ 5MB হতে পারবে।');
      setFormData({ ...formData, cv: null });
      return;
    }

    setFormData({ ...formData, cv: selectedFile });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    if (formData.mobile.length !== 11) {
      setMobileError('অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।');
      return;
    }

    if (!formData.cv) {
      setFileError("অনুগ্রহ করে আপনার সিভি (PDF/Doc) আপলোড করুন।");
      return;
    }

    try {
      setIsSubmitting(true);

      const payload = new FormData();
      payload.append('title', `Volunteer Application - ${formData.name}`); 
      payload.append('name', formData.name);
      payload.append('age', formData.age);
      payload.append('email', formData.email);
      payload.append('mobile', formData.mobile);
      payload.append('location', formData.location);
      payload.append('interest_area', formData.interest_area);
      payload.append('experience', formData.experience);
      payload.append('cv', formData.cv);

      const res = await submitVolunteerForm(payload);

      if (res?.status === 200 || res?.status === true || res?.success) {
        setSubmitted(true);
        setFormData({
          name: '',
          age: '',
          email: '',
          mobile: '',
          location: '',
          interest_area: '',
          experience: '',
          cv: null
        });
        setMobileError('');
        setFileError('');

        setTimeout(() => setSubmitted(false), 4000);
      } else {
        setErrorMessage(res?.message || "আবেদন পাঠাতে সমস্যা হয়েছে, আবার চেষ্টা করুন।");
      }
    } catch (error) {
      console.error("Error submitting volunteer form:", error);
      setErrorMessage("নেটওয়ার্ক সমস্যা অথবা সার্ভারে কোনো জটিলতা তৈরি হয়েছে।");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (errorMessage) {
      const timer = setTimeout(() => setErrorMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);

  if (loading) return <VolunteerSkeleton />;

  return (
    <section id="volunteer" className="bg-[#FBF8F3] text-[#13211C] py-8 sm:py-12 px-4 sm:px-6 md:px-8 font-body-bn">
      
      {/* 🔔 Modern Floating Toast Notification for Global Errors */}
      {errorMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-white border-l-4 border-[#A02D22] shadow-2xl rounded-r-xl p-4 max-w-md animate-slide-in">
          <div className="p-2 bg-[#FCEEEB] rounded-full text-[#A02D22] shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h5 className="text-xs font-bold text-[#13211C]">ত্রুটি ঘটেছে!</h5>
            <p className="text-xs text-[#55625D] mt-0.5">{errorMessage}</p>
          </div>
          <button onClick={() => setErrorMessage(null)} className="text-gray-400 hover:text-gray-600 p-1">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE CONTENT */}
          <div className="lg:col-span-8 flex flex-col space-y-10">
            {/* Roles */}
            <div>
              <div className="text-center mb-6">
                <h2 className="text-base sm:text-xl md:text-[22px] font-bold text-[#13211C]">স্বেচ্ছাসেবক হিসেবে যুক্ত হতে পারেন</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {roles.map((role) => {
                  const iconConfig = typeof role.icon === 'string' ? ICON_MAP[role.icon] : null;
                  const IconComponent = iconConfig ? iconConfig.icon : (role.icon || HelpCircle);
                  return (
                    <div key={role.id || role.title} className="bg-white rounded-xl border border-[#EFEAE1] p-5 text-center flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-full ${iconConfig?.bgColor || 'bg-[#EBF3EF]'} flex items-center justify-center mb-3.5`}>
                        <IconComponent className={`w-5 h-5 ${iconConfig?.iconColor || 'text-[#0F3E2E]'}`} />
                      </div>
                      <h3 className="text-[15px] font-bold">{role.title}</h3>
                      <p className="mt-1.5 text-xs text-[#55625D]">{role.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Why Join */}
            <div>
              <div className="text-center mb-6">
                <h2 className="text-lg sm:text-xl font-bold">কেন স্বেচ্ছাসেবক হবেন?</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
                {why.map((item) => {
                  const iconConfig = typeof item.icon === 'string' ? ICON_MAP[item.icon] : null;
                  const IconComponent = iconConfig ? iconConfig.icon : (item.icon || HelpCircle);
                  return (
                    <div key={item.id || item.title} className="bg-white rounded-xl border border-[#EFEAE1] p-4 text-center flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full ${iconConfig?.bgClass || 'bg-[#0F3E2E]'} flex items-center justify-center text-white mb-3`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-bold">{item.title}</h3>
                      <p className="mt-1 text-[11px] text-[#63706A]">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Testimonials */}
            <div>
              <div className="text-center mb-6">
                <h2 className="text-lg sm:text-xl font-bold">স্বেচ্ছাসেবকদের কথা</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {testimonials.map((t) => (
                  <div key={t.id} className="bg-white rounded-xl border border-[#EFEAE1] p-4.5 flex flex-col justify-between">
                    <p className="text-xs text-[#55625D]">“{t.quote}”</p>
                    <div className="flex items-center gap-2.5 mt-4 pt-3 border-t border-[#F2ECE1]">
                      <img loading="lazy" decoding="async" src={t.image} alt={t.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <h4 className="text-xs font-bold">{t.name}</h4>
                        <p className="text-[10px] text-[#7C8883]">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR: FORM */}
          <aside className="lg:col-span-4" id="volunteer-form">
            <div className="bg-white rounded-2xl border border-[#EFEAE1] p-5 sm:p-6 shadow-sm">
              <h3 className="text-lg font-bold text-center mb-5">আবেদন ফরম</h3>

              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#0F3E2E] mx-auto animate-bounce" />
                  <h4 className="text-base font-bold text-[#0F3E2E]">আবেদন সফলভাবে গ্রহণ করা হয়েছে!</h4>
                  <p className="text-xs text-[#55625D]">ধন্যবাদ। আমাদের টিম শীঘ্রই যোগাযোগ করবে।</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold mb-1">নাম *</label>
                    <input
                      type="text" required placeholder="আপনার পূর্ণ নাম"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">বয়স *</label>
                    <input
                      type="number" required placeholder="আপনার বয়স"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">ইমেইল *</label>
                    <input
                      type="email" required placeholder="আপনার ইমেইল"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  {/* মোবাইল নম্বর ইনপুট ও রেড টেক্সট এরর */}
                  <div>
                    <label className="block text-xs font-semibold mb-1">মোবাইল নম্বর *</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      placeholder="আপনার ১১ ডিজিটের মোবাইল নম্বর"
                      value={formData.mobile}
                      onChange={handleMobileChange}
                      className={`w-full bg-[#FAF8F5] border rounded-lg px-3 py-2 text-xs focus:outline-none transition-colors ${
                        mobileError ? 'border-[#A02D22] focus:border-[#A02D22]' : 'border-[#E2DDD3] focus:border-[#0F3E2E]'
                      }`}
                    />
                    {mobileError && (
                      <p className="text-[11px] text-[#A02D22] mt-1 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{mobileError}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">ঠিকানা *</label>
                    <input
                      type="text" required placeholder="আপনার এলাকা"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">আগ্রহের ক্ষেত্র *</label>
                    <div className="relative">
                      <select
                        required
                        value={formData.interest_area}
                        onChange={(e) => setFormData({ ...formData, interest_area: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs appearance-none focus:outline-none focus:border-[#0F3E2E]"
                      >
                        <option value="">একটি ক্ষেত্র নির্বাচন করুন</option>
                        <option value="Education">Education</option>
                        <option value="Event Management">Event Management</option>
                        <option value="Content Writing">Content Writing</option>
                        <option value="Photography & Media">Photography & Media</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Graphic Design">Graphic Design</option>
                        <option value="Community Outreach">Community Outreach</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">অভিজ্ঞতা (যদি থাকে)</label>
                    <input
                      type="text" placeholder="আপনার অভিজ্ঞতা"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0F3E2E]"
                    />
                  </div>

                  {/* 📄 Modern CV Upload Box with Clear Error Display */}
                  <div>
                    <label className="block text-xs font-semibold mb-1">সিভি আপলোড করুন (PDF/Doc) *</label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                        id="cv-upload"
                      />
                      <label
                        htmlFor="cv-upload"
                        className={`w-full bg-[#FAF8F5] border rounded-lg px-3 py-2 text-xs flex items-center justify-between cursor-pointer transition-all ${
                          fileError 
                            ? 'border-[#A02D22] bg-[#FCEEEB]/30' 
                            : formData.cv 
                            ? 'border-[#0F3E2E] bg-[#EBF3EF]/40' 
                            : 'border-[#E2DDD3] hover:bg-[#f4efe8]'
                        }`}
                      >
                        <span className={`truncate ${formData.cv ? 'text-[#0F3E2E] font-medium' : 'text-gray-500'}`}>
                          {formData.cv ? formData.cv.name : "সিভি ফাইল নির্বাচন করুন"}
                        </span>
                        {formData.cv ? (
                          <FileText className="w-4 h-4 text-[#0F3E2E] shrink-0 ml-2" />
                        ) : (
                          <Upload className="w-4 h-4 text-gray-400 shrink-0 ml-2" />
                        )}
                      </label>
                    </div>

                    {/* মডার্ন ফাইল এরর মেসেজ */}
                    {fileError && (
                      <p className="text-[11px] text-[#A02D22] mt-1 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{fileError}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !!mobileError}
                    className="w-full mt-2 bg-[#0F3E2E] hover:bg-[#0A2E22] text-[#FFFFFF] py-2.5 px-4 rounded-lg font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>আবেদন জমা হচ্ছে...</span>
                      </>
                    ) : (
                      <>
                        <span>আবেদন করুন</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}