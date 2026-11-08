import { useEffect, useState } from 'react';
import {
  Handshake,
  Star,
  Crown,
  Gem,
  Check,
  Users,
  Megaphone,
  Award,
  Heart,
  TrendingUp,
  ChevronDown,
  Send,
  CheckCircle2,
  HelpCircle,
  Loader2,
  X,
  AlertCircle
} from 'lucide-react';
import SponsorHero from '../components/SponsorHero';
import PartnerLogos from '../components/PartnerLogos';
import { getBenefitList, getSponsorShipPack, submitSponsorForm } from '../services/api';
import SponsorSkeleton from "../loader/SponsorSkeleton";

const ICON_MAP = {
  Handshake,
  Star,
  Crown,
  Gem,
  Users,
  Megaphone,
  Award,
  Heart,
  TrendingUp,
};

const PACKAGE_THEMES = [
  {
    headerBg: 'bg-[#0E4331]',
    badgeBg: 'bg-[#0E4331]',
    checkColor: 'text-[#0E4331]',
    btnBg: 'bg-[#0E4331] hover:bg-[#093023]',
  },
  {
    headerBg: 'bg-[#1D4ED8]',
    badgeBg: 'bg-[#1D4ED8]',
    checkColor: 'text-[#1D4ED8]',
    btnBg: 'bg-[#1D4ED8] hover:bg-[#1E40AF]',
  },
  {
    headerBg: 'bg-[#A02D22]',
    badgeBg: 'bg-[#A02D22]',
    checkColor: 'text-[#A02D22]',
    btnBg: 'bg-[#A02D22] hover:bg-[#831818]',
  },
  {
    headerBg: 'bg-[#D97706]',
    badgeBg: 'bg-[#D97706]',
    checkColor: 'text-[#D97706]',
    btnBg: 'bg-[#D97706] hover:bg-[#B45309]',
  },
];

const INITIAL_FORM_STATE = {
  name: '',
  organization_name: '',
  email: '',
  mobile: '',
  sponsorship_type: '',
  message: ''
};

const validateEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(String(email).toLowerCase().trim());
};

const validateMobile = (mobile) => {
  const mobileRegex = /^01[3-9]\d{8}$/;
  return mobileRegex.test(String(mobile).trim());
};

// Modal-er jonno localized Compact Toast Banner
function FormToast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="bg-[#9B1C1C] text-white px-3.5 py-2.5 rounded-xl shadow-md border border-red-700 font-body-bn flex items-center justify-between gap-2 animate-fadeIn transition-all mb-3">
      <div className="flex items-center gap-2">
        <AlertCircle className="w-4 h-4 shrink-0 text-red-200" />
        <span className="text-xs font-medium leading-tight">{message}</span>
      </div>
      <button 
        type="button"
        onClick={onClose} 
        className="hover:bg-white/20 p-1 rounded-md transition-colors shrink-0 cursor-pointer"
      >
        <X className="w-3.5 h-3.5 text-white" />
      </button>
    </div>
  );
}

export default function Sponsor() {
  const scrollToForm = () => {
    const formElement = document.getElementById("sponsor-form");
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
      <SponsorHero onEnterestSponsor={scrollToForm} />
      <SponsorSection />
    </div>
  );
}

function SponsorFormFields({ formData, setFormData, errors, setErrors, onSubmit, isSubmitting, packages }) {
  const handleEmailChange = (val) => {
    setFormData((prev) => ({ ...prev, email: val }));
    setErrors((prev) => ({
      ...prev,
      email: val && !validateEmail(val) ? 'সঠিক ইমেইল ঠিকানা প্রদান করুন (যেমন: example@domain.com)' : ''
    }));
  };

  const handleMobileChange = (val) => {
    setFormData((prev) => ({ ...prev, mobile: val }));
    setErrors((prev) => ({
      ...prev,
      mobile: val && !validateMobile(val) ? 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017xxxxxxxx)' : ''
    }));
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <div>
        <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
          নাম <span className="text-[#9B1C1C]">*</span>
        </label>
        <input
          type="text"
          required
          placeholder="আপনার পূর্ণ নাম লিখুন"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#9B1C1C]"
        />
      </div>

    
      <div>
        <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
          ইমেইল <span className="text-[#9B1C1C]">*</span>
        </label>
        <input
          type="email"
          required
          placeholder="আপনার ইমেইল লিখুন"
          value={formData.email}
          onChange={(e) => handleEmailChange(e.target.value)}
          className={`w-full bg-[#FAF8F5] border ${errors.email ? 'border-red-500' : 'border-[#E2DDD3]'} rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#9B1C1C]`}
        />
        {errors.email && (
          <p className="text-[11px] text-red-600 mt-1 font-body-bn">{errors.email}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
          মোবাইল নম্বর <span className="text-[#9B1C1C]">*</span>
        </label>
        <input
          type="tel"
          required
          placeholder="আপনার মোবাইল নম্বর লিখুন (যেমন: 017xxxxxxxx)"
          value={formData.mobile}
          onChange={(e) => handleMobileChange(e.target.value)}
          className={`w-full bg-[#FAF8F5] border ${errors.mobile ? 'border-red-500' : 'border-[#E2DDD3]'} rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#9B1C1C]`}
        />
        {errors.mobile && (
          <p className="text-[11px] text-red-600 mt-1 font-body-bn">{errors.mobile}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
          স্পনসরশিপ টাইপ
        </label>
        <div className="relative">
          <select
            value={formData.sponsorship_type}
            onChange={(e) => setFormData({ ...formData, sponsorship_type: e.target.value })}
            className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] appearance-none focus:outline-none focus:border-[#9B1C1C] cursor-pointer"
          >
            <option value="">একটি অপশন নির্বাচন করুন</option>
            {packages.map((pkg, idx) => (
              <option key={pkg.id || idx} value={pkg.name}>
                {pkg.name} ({pkg.price})
              </option>
            ))}
            <option value="Custom Sponsor">কাস্টম স্পনসরশিপ</option>
          </select>
          <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1">
          বার্তা
        </label>
        <textarea
          rows={3}
          placeholder="আপনার বার্তা লিখুন"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3 py-2 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#9B1C1C] resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-2 bg-[#9B1C1C] hover:bg-[#831818] active:bg-[#681313] disabled:opacity-70 text-white py-2.5 px-4 rounded-lg font-serif-bn font-semibold text-xs sm:text-[13px] flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>পাঠানো হচ্ছে...</span>
          </>
        ) : (
          <>
            <span>বার্তা পাঠান</span>
            <Send className="w-3.5 h-3.5 -rotate-12" />
          </>
        )}
      </button>
    </form>
  );
}

function SponsorSection() {
  const [packages, setPackages] = useState([]);
  const [benefits, setBenefits] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Page level Toast and Modal level Toast states
  const [toastMessage, setToastMessage] = useState('');
  const [modalToastMessage, setModalToastMessage] = useState('');

  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({ email: '', mobile: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [modalFormData, setModalFormData] = useState(INITIAL_FORM_STATE);
  const [modalErrors, setModalErrors] = useState({ email: '', mobile: '' });
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [isModalSubmitting, setIsModalSubmitting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  useEffect(() => {
    const loadSponsorData = async () => {
      try {
        setLoading(true);
        const [benefitsData, packageData] = await Promise.all([
          getBenefitList(),
          getSponsorShipPack()
        ]);
        setPackages(packageData || []);
        setBenefits(benefitsData || []);
      } catch (error) {
        console.error("Error fetching Sponsor Data", error);
      } finally {
        setLoading(false);
      }
    };

    loadSponsorData();
  }, []);

  const executeSubmit = async (data, setSubmittingState, setSuccessState, resetForm, setErrorsState, setToast) => {
    let emailErr = !validateEmail(data.email) ? 'সঠিক ইমেইল ঠিকানা প্রদান করুন' : '';
    let mobileErr = !validateMobile(data.mobile) ? 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন' : '';

    if (emailErr || mobileErr) {
      setErrorsState({ email: emailErr, mobile: mobileErr });
      return false;
    }

    try {
      setSubmittingState(true);
      const res = await submitSponsorForm(data);

      if (res?.status) {
        setSuccessState(true);
        setErrorsState({ email: '', mobile: '' });
        resetForm();
        return true;
      }
    } catch (error) {
      console.error("Error submitting sponsor form:", error.message);
      setToast("স্পনসর অনুরোধ পাঠাতে সমস্যা হয়েছে, আবার চেষ্টা করুন।");
    } finally {
      setSubmittingState(false);
    }
    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await executeSubmit(
      formData,
      setIsSubmitting,
      setSubmitted,
      () => setFormData(INITIAL_FORM_STATE),
      setErrors,
      setToastMessage
    );
    if (success) {
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    const success = await executeSubmit(
      modalFormData,
      setIsModalSubmitting,
      setModalSubmitted,
      () => setModalFormData(INITIAL_FORM_STATE),
      setModalErrors,
      setModalToastMessage
    );
    if (success) {
      setTimeout(() => {
        setModalSubmitted(false);
        setIsModalOpen(false);
      }, 2500);
    }
  };

  const handlePackageClick = (pkgName) => {
    setModalFormData({ ...INITIAL_FORM_STATE, sponsorship_type: pkgName });
    setModalErrors({ email: '', mobile: '' });
    setModalToastMessage('');
    setIsModalOpen(true);
  };

  if (loading) {
    return <SponsorSkeleton />;
  }

  return (
    <section
      id="sponsor"
      aria-label="আমাদের স্পনসরের প্যাকেজ"
      className="bg-[#FBF8F3] text-[#13211C] py-8 sm:py-12 px-4 sm:px-6 md:px-8 font-body-bn selection:bg-[#A02D22] selection:text-white relative"
    >
      <div className="max-w-[1320px] mx-auto space-y-12 sm:space-y-16">
        <div>
          <div className="text-center mb-12">
            <h2 className="text-xl sm:text-2xl md:text-[26px] font-bold text-[#13211C] font-serif-bn">
              আমাদের স্পনসরের প্যাকেজ
            </h2>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="w-12 h-[1.5px] bg-[#C59B75]/70" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#921B1B]" />
              <span className="w-12 h-[1.5px] bg-[#C59B75]/70" />
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {packages.map((pkg, index) => {
              const IconComponent = typeof pkg.icon === 'string' ? (ICON_MAP[pkg.icon] || Gem) : (pkg.icon || Gem);
              const theme = PACKAGE_THEMES[index % PACKAGE_THEMES.length];

              return (
                <div
                  key={pkg.id || pkg._id || index}
                  className="bg-[#FAF8F5] rounded-2xl border border-[#E8E2D5] shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200 relative group"
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">
                    <div className={`w-12 h-12 rounded-full ${theme.badgeBg} border-2 border-white shadow-md flex items-center justify-center text-white transition-transform group-hover:scale-105`}>
                      <IconComponent className="w-5 h-5 stroke-[2.2]" />
                    </div>
                  </div>

                  <div>
                    <div className={`${theme.headerBg} text-white pt-9 pb-5 px-4 text-center rounded-t-2xl`}>
                      <h3 className="text-lg sm:text-[19px] font-bold font-serif-bn tracking-tight">
                        {pkg.name}
                      </h3>
                      <div className="mt-1.5">
                        <span className="text-xl sm:text-[22px] font-bold font-serif-bn tracking-tight">
                          {pkg.price}
                        </span>
                        {pkg.period && (
                          <span className="text-[12px] font-serif-bn font-normal text-white/90 block mt-0.5">
                            {pkg.period}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="px-5 py-6 space-y-3.5 font-body-bn">
                      {(pkg.features || []).map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[12.5px] sm:text-[13px] font-medium text-[#2D3748] leading-snug"
                        >
                          <Check className={`w-4 h-4 ${theme.checkColor} shrink-0 mt-0.5 stroke-[2.8]`} />
                          <span>{typeof feature === 'string' ? feature : feature.title || feature.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 sm:p-5 pt-0 mt-auto">
                    <button
                      onClick={() => handlePackageClick(pkg.name)}
                      className={`w-full ${theme.btnBg} text-white py-2.5 px-4 rounded-lg font-serif-bn font-semibold text-xs sm:text-[13.5px] shadow-2xs transition-all cursor-pointer text-center active:scale-[0.98]`}
                    >
                      {pkg.btnText || `${pkg.name} হোন`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="text-left">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#13211C] font-serif-bn">
                কেন আমাদের সাথে যুক্ত হবেন?
              </h2>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="w-8 h-[1.5px] bg-[#C59B75]/60" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A02D22]" />
                <span className="w-8 h-[1.5px] bg-[#C59B75]/60" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {benefits.map((benefit, index) => {
                const IconComponent = typeof benefit.icon === 'string' ? (ICON_MAP[benefit.icon] || HelpCircle) : (benefit.icon || HelpCircle);

                return (
                  <div
                    key={benefit.id || benefit._id || index}
                    className="bg-white rounded-xl border border-[#EFEAE1] p-4.5 text-center flex flex-col items-center shadow-2xs hover:shadow-sm transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#EBE3D5] flex items-center justify-center mb-3">
                      <IconComponent className="w-5 h-5 text-[#0F3E2E]" />
                    </div>
                    <h3 className="text-xs sm:text-[13.5px] font-bold text-[#13211C] font-serif-bn">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] text-[#63706A] font-body-bn leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-5" id="sponsor-form">
            <div className="bg-white rounded-2xl border border-[#EFEAE1] p-5 sm:p-6 shadow-xs">
              <div className="text-center mb-5">
                <h3 className="text-lg sm:text-xl font-bold text-[#13211C] font-serif-bn">
                  স্পনসর হতে যোগাযোগ করুন
                </h3>
                <div className="flex items-center justify-center gap-1 mt-1.5">
                  <span className="w-6 h-[1.5px] bg-[#C59B75]/60" />
                  <span className="w-1 h-1 rounded-full bg-[#A02D22]" />
                  <span className="w-6 h-[1.5px] bg-[#C59B75]/60" />
                </div>
              </div>

              {/* Main Form Toast Alert */}
              {toastMessage && (
                <FormToast message={toastMessage} onClose={() => setToastMessage('')} />
              )}

              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#9B1C1C] mx-auto animate-bounce" />
                  <h4 className="text-base font-bold font-serif-bn text-[#9B1C1C]">
                    আপনার বার্তা পাঠানো হয়েছে!
                  </h4>
                  <p className="text-xs text-[#55625D] font-body-bn leading-relaxed px-4">
                    ধন্যবাদ। আমাদের স্পনসরশিপ টিম শীঘ্রই আপনার সাথে প্রস্তাবনাসহ যোগাযোগ করবে।
                  </p>
                </div>
              ) : (
                <SponsorFormFields
                  formData={formData}
                  setFormData={setFormData}
                  errors={errors}
                  setErrors={setErrors}
                  onSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                  packages={packages}
                />
              )}
            </div>
          </aside>
        </div>

        <PartnerLogos />
      </div>

      {/* POPUP MODAL FORM FOR PACKAGES */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="bg-white w-full max-w-lg rounded-2xl border border-[#EFEAE1] p-5 sm:p-6 shadow-2xl relative max-h-[90vh] flex flex-col overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors z-10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-4 pr-6 shrink-0">
              <h3 className="text-lg sm:text-xl font-bold text-[#13211C] font-serif-bn">
                স্পনসর হতে যোগাযোগ করুন
              </h3>
              <div className="flex items-center justify-center gap-1 mt-1.5">
                <span className="w-6 h-[1.5px] bg-[#C59B75]/60" />
                <span className="w-1 h-1 rounded-full bg-[#A02D22]" />
                <span className="w-6 h-[1.5px] bg-[#C59B75]/60" />
              </div>
            </div>

            <div className="overflow-y-auto pr-1 flex-1">
              {/* Modal Popup-er moddhe floating dynamic alert */}
              {modalToastMessage && (
                <FormToast message={modalToastMessage} onClose={() => setModalToastMessage('')} />
              )}

              {modalSubmitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#9B1C1C] mx-auto animate-bounce" />
                  <h4 className="text-base font-bold font-serif-bn text-[#9B1C1C]">
                    আপনার বার্তা পাঠানো হয়েছে!
                  </h4>
                  <p className="text-xs text-[#55625D] font-body-bn leading-relaxed px-4">
                    ধন্যবাদ। আমাদের স্পনসরশিপ টিম শীঘ্রই আপনার সাথে প্রস্তাবনাসহ যোগাযোগ করবে।
                  </p>
                </div>
              ) : (
                <SponsorFormFields
                  formData={modalFormData}
                  setFormData={setModalFormData}
                  errors={modalErrors}
                  setErrors={setModalErrors}
                  onSubmit={handleModalSubmit}
                  isSubmitting={isModalSubmitting}
                  packages={packages}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}