import { useEffect, useState } from 'react';
import { getSettings, getSocials, submitContactForm } from '../services/api';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Send,
  CheckCircle2,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Loader2
} from 'lucide-react';
import ContactHero from '../components/ContactHero';
import ContactSectionSkeleton from '../loader/ContactSectionSkeleton';

// 1. Icon Component Mapping
const socialIconMap = {
  Facebook: {
    icon: Facebook,
    bgClass: "bg-[#3b5998]",
    svgClass: "fill-current"
  },
  Instagram: {
    icon: Instagram,
    bgClass: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
    svgClass: ""
  },
  Youtube: {
    icon: Youtube,
    bgClass: "bg-[#FF0000]",
    svgClass: "fill-current"
  },
  Twitter: {
    icon: Twitter,
    bgClass: "bg-[#1DA1F2]",
    svgClass: "fill-current"
  }
};

export default function Contact() {
  const scrollToForm = () => {
    const formElement = document.getElementById("contact-form");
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
      <ContactHero onEnterestContact={scrollToForm} />    
      <ContactSection />
    </div>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [settings, setSettings] = useState(null);
  const [socials, setSocials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const [data, res ] = await Promise.all([getSettings(), getSocials()]);
        setSettings(data);
        setSocials(res);
      } catch (error) {
        console.error("Error loading Settings Data", error);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  // Strict Validation Rules
  const validatePhone = (phone) => {
    if (!phone) return ''; // Phone field is optional
    const bdPrefixRegex = /^01[3-9]\d{8}$/;
    if (!bdPrefixRegex.test(phone)) {
      return 'সঠিক ১১ ডিজিটের বাংলাদেশী ফোন নম্বর দিন (যেমন: 017XXXXXXXX)';
    }
    return '';
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !email.trim()) return 'ইমেইল আবশ্যক';
    if (!emailRegex.test(email.trim())) {
      return 'সঠিক ইমেইল এড্রেস প্রদান করুন (যেমন: example@domain.com)';
    }
    return '';
  };

  const validateName = (name) => {
    if (!name || !name.trim()) return 'আপনার নাম আবশ্যক';
    return '';
  };

  const validateMessage = (message) => {
    if (!message || !message.trim()) return 'বার্তার বিষয়বস্তু আবশ্যক';
    return '';
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 11);
    setFormData((prev) => ({ ...prev, phone: value }));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: validatePhone(value) }));
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, email: value }));
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
    }
  };

  const handleMessageSubmit = async (e) => {
    e.preventDefault();

    // Perform complete validation before submit
    const nameErr = validateName(formData.name);
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone);
    const messageErr = validateMessage(formData.message);

    if (nameErr || emailErr || phoneErr || messageErr) {
      setErrors({
        name: nameErr,
        email: emailErr,
        phone: phoneErr,
        message: messageErr
      });
      return;
    }

    setErrors({});

    try {
      setIsSubmitting(true);
      const res = await submitContactForm(formData);

      if (res?.status) {
        setMessageSent(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });

        setTimeout(() => {
          setMessageSent(false);
        }, 4000);
      }
    } catch (error) {
      console.error("Error submitting contact form:", error.message);
      alert("বার্তা পাঠাতে সমস্যা হয়েছে, আবার চেষ্টা করুন।");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const emailErr = validateEmail(newsletterEmail);
    if (emailErr) {
      setNewsletterError(emailErr);
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 3500);
  };

  if (loading) return <ContactSectionSkeleton />;

  return (
    <section
      id="contact"
      aria-label="যোগাযোগ"
      className="bg-[#FBF8F3] text-[#13211C] py-8 sm:py-12 px-4 sm:px-6 md:px-8 font-body-bn selection:bg-[#A02D22] selection:text-white"
    >
      <div className="max-w-[1320px] mx-auto space-y-10 sm:space-y-12">
        
        {/* TOP SECTION: Contact Details (Left) + Contact Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Contact Details (4 of 12 cols) */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#13211C] font-serif-bn">
              আমাদের সাথে যোগাযোগের উপায়
            </h2>

            {/* Contact Details Card */}
            <div className="bg-white rounded-2xl border border-[#EFEAE1] p-5 sm:p-6 shadow-2xs space-y-5">
              
              {/* 1. Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#0F3E2E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-[#13211C] font-serif-bn">
                    ঠিকানা
                  </h3>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    {settings?.address}
                  </p>
                </div>
              </div>

              {/* 2. Phone */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#0F3E2E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-[#13211C] font-serif-bn">
                    ফোন
                  </h3>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    <a href={`tel:${settings?.phone}`} className="hover:text-[#A02D22] transition-colors">
                      {settings?.phone}
                    </a>
                  </p>
                  {settings?.alternative_phone && (
                    <p className="text-xs text-[#55625D] font-body-bn">
                      <a href={`tel:${settings?.alternative_phone}`} className="hover:text-[#A02D22] transition-colors">
                        {settings?.alternative_phone}
                      </a>
                    </p>
                  )}
                </div>
              </div>

              {/* 3. Email */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#0F3E2E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-[#13211C] font-serif-bn">
                    ইমেইল
                  </h3>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    <a href={`mailto:${settings?.email}`} className="hover:text-[#A02D22] transition-colors">
                      {settings?.email}
                    </a>
                  </p>
                  {settings?.alternative_email && (
                    <p className="text-xs text-[#55625D] font-body-bn">
                      <a href={`mailto:${settings?.alternative_email}`} className="hover:text-[#A02D22] transition-colors">
                        {settings?.alternative_email}
                      </a>
                    </p>
                  )}
                </div>
              </div>

              {/* 4. Website */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#0F3E2E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-[#13211C] font-serif-bn">
                    ওয়েবসাইট
                  </h3>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    <a
                      href={settings?.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#A02D22] transition-colors"
                    >
                      {settings?.website}
                    </a>
                  </p>
                </div>
              </div>

            </div>

            {/* Social Follow Dynamic Section */}
            {socials?.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs sm:text-[13px] font-bold text-[#13211C] font-serif-bn">
                  আমাদের অনুসরণ করুন
                </h4>
                <div className="flex items-center gap-3">
                  {socials.map((item) => {
                    const iconConfig = socialIconMap[item.icon];
                    if (!iconConfig) return null;

                    const IconComponent = iconConfig.icon;

                    return (
                      <a
                        key={item.id}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.icon}
                        className={`w-9 h-9 rounded-full ${iconConfig.bgClass} text-white flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity`}
                      >
                        <IconComponent className={`w-4 h-4 ${iconConfig.svgClass}`} />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN: Send Us a Message Form (8 of 12 cols) */}
          <div className="lg:col-span-8 xl:col-span-8 " id="contact-form">
            <div className="bg-white rounded-2xl border border-[#EFEAE1] p-6 sm:p-8 shadow-xs">
              
              {/* Form Heading & Divider */}
              <div className="text-center mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#13211C] font-serif-bn">
                   আমাদেরকে বার্তা পাঠান
                </h2>
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  <span className="w-10 h-[1.5px] bg-[#C59B75]/60" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#A02D22]" />
                  <span className="w-10 h-[1.5px] bg-[#C59B75]/60" />
                </div>
              </div>

              {messageSent ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#0F3E2E] mx-auto animate-bounce" />
                  <h3 className="text-lg font-bold font-serif-bn text-[#0F3E2E]">
                    আপনার বার্তা সফলভাবে পাঠানো হয়েছে!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55625D] font-body-bn max-w-md mx-auto">
                    আমাদের সাথে যোগাযোগের জন্য ধন্যবাদ। আমরা দ্রুত আপনার বার্তার উত্তর দেব।
                  </p>
                </div>
              ) : (
                <form onSubmit={handleMessageSubmit} noValidate className="space-y-4">
                  
                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                        আপনার নাম <span className="text-[#A02D22]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="আপনার পূর্ণ নাম লিখুন"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: validateName(e.target.value) });
                        }}
                        className={`w-full bg-[#FAF8F5] border ${errors.name ? 'border-[#A02D22]' : 'border-[#E2DDD3]'} rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-[#A02D22] mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                        ইমেইল <span className="text-[#A02D22]">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="আপনার ইমেইল লিখুন"
                        value={formData.email}
                        onChange={handleEmailChange}
                        className={`w-full bg-[#FAF8F5] border ${errors.email ? 'border-[#A02D22]' : 'border-[#E2DDD3]'} rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-[#A02D22] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Phone & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                        ফোন নম্বর
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={11}
                        placeholder="017XXXXXXXX"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        className={`w-full bg-[#FAF8F5] border ${errors.phone ? 'border-[#A02D22]' : 'border-[#E2DDD3]'} rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-[#A02D22] mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                        বিষয়
                      </label>
                      <input
                        type="text"
                        placeholder="বিষয় লিখুন"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                      />
                    </div>
                  </div>

                  {/* Row 3: Message Textarea */}
                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                      বার্তার বিষয়বস্তু <span className="text-[#A02D22]">*</span>
                    </label>
                    <textarea
                      rows={5}
                      placeholder="আপনার বার্তা লিখুন..."
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: validateMessage(e.target.value) });
                      }}
                      className={`w-full bg-[#FAF8F5] border ${errors.message ? 'border-[#A02D22]' : 'border-[#E2DDD3]'} rounded-lg p-3.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E] resize-none`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-[#A02D22] mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="submit-contact-message"
                    className="w-full bg-[#0F3E2E] hover:bg-[#0A2E22] active:bg-[#072017] disabled:opacity-70 text-white py-3 px-6 rounded-lg font-serif-bn font-semibold text-xs sm:text-[14px] flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>পাঠানো হচ্ছে...</span>
                      </>
                    ) : (
                      <>
                        <span>বার্তা পাঠান</span>
                        <Send className="w-4 h-4 -rotate-12" />
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

        {/* MIDDLE SECTION: Interactive Real Google Maps View with Floating Location Card */}
        <div className="relative rounded-2xl overflow-hidden border border-[#EFEAE1] shadow-xs bg-[#E5E3DF] min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
          <iframe
            title="বাংলা সাহিত্য সাংস্কৃতিক ফোরাম ধানমন্ডি অবস্থান"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14608.036952777086!2d90.36672322055663!3d23.747051939103986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhanmondi%2C%20Dhaka%201205!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
            width="100%"
            height="100%"
            className="w-full h-[380px] sm:h-[440px] border-0"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 max-w-[280px] sm:max-w-[310px] bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100 p-4 sm:p-5 pointer-events-auto">
            <div className="flex flex-col items-center text-center space-y-1.5">
              <div className="w-8 h-8 rounded-full bg-[#A02D22] text-white flex items-center justify-center mb-1 shadow-xs">
                <MapPin className="w-4 h-4 fill-white" />
              </div>
              <h3 className="text-[14.5px] sm:text-base font-bold text-[#13211C] font-serif-bn leading-tight">
                বাংলা সাহিত্য সাংস্কৃতিক ফোরাম
              </h3>
              <p className="text-xs text-[#55625D] font-body-bn">
                বাড়ি # ১২, রোড # ৭, ধানমন্ডি
              </p>
              <p className="text-xs text-[#55625D] font-body-bn">
                ঢাকা-১২০৫, বাংলাদেশ
              </p>
              
              <a
                href="https://maps.google.com/?q=Dhanmondi+Road+7,Dhaka,Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-xs font-semibold font-serif-bn text-[#A02D22] hover:text-[#7f2017] hover:underline inline-flex items-center gap-1 transition-colors"
              >
                <span>বড় মানচিত্র দেখুন</span>
                <span className="text-sm">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Newsletter Subscribe Banner */}
        <div className="bg-[#FAF7F0] border border-[#EAE3D4] rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
          
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#0F3E2E]/10 flex items-center justify-center shrink-0">
              <div className="w-11 h-11 rounded-full bg-[#0F3E2E] text-white flex items-center justify-center shadow-xs">
                <Mail className="w-5 h-5 text-amber-200" />
              </div>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#13211C] font-serif-bn leading-tight">
                নতুন লেখা ও আয়োজনের খবর পেতে
              </h3>
              <p className="text-xs sm:text-sm text-[#A02D22] text-left font-semibold font-serif-bn mt-0.5">
                আমাদের সাথে থাকুন
              </p>
            </div>
          </div>

          <div className="w-full md:w-auto md:min-w-[360px] lg:min-w-[400px]">
            {subscribed ? (
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#0F3E2E] bg-white py-2.5 px-4 rounded-lg border border-[#0F3E2E]/20">
                <CheckCircle2 className="w-4 h-4" />
                <span>ধন্যবাদ! সাবস্ক্রিপশন সম্পন্ন হয়েছে।</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                <div className="w-full sm:flex-1">
                  <input
                    type="email"
                    placeholder="আপনার ইমেইল লিখুন"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError(validateEmail(e.target.value));
                    }}
                    className={`w-full bg-white border ${newsletterError ? 'border-[#A02D22]' : 'border-[#E2DDD3]'} rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#A02D22]`}
                  />
                  {newsletterError && (
                    <p className="text-[11px] text-[#A02D22] mt-1">{newsletterError}</p>
                  )}
                </div>
                <button
                  type="submit"
                  id="newsletter-subscribe-btn"
                  className="w-full sm:w-auto bg-[#9B1C1C] hover:bg-[#831818] active:bg-[#681313] text-white py-2.5 px-4 rounded-lg font-serif-bn font-semibold text-xs sm:text-[13px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  <span>সাবস্ক্রাইব করুন</span>
                  <Send className="w-3.5 h-3.5 -rotate-12" />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}