import  { useState } from 'react';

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
  Twitter
} from 'lucide-react';
import ContactHero from '../components/ContactHero';





export default function Contact() {
  return (
      <div>
      <ContactHero />    
      <ContactSection />
    </div>
  )
}



function ContactSection () {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleMessageSubmit = (e) => {
    e.preventDefault();
    setMessageSent(true);
    setTimeout(() => {
      setMessageSent(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 4000);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 3500);
  };

  return (
    <section
      id="contact"
      aria-label="যোগাযোগ"
      className="bg-[#FBF8F3] text-[#13211C] py-8 sm:py-12 px-4 sm:px-6 md:px-8 font-body-bn selection:bg-[#A02D22] selection:text-white"
    >
      <div className="max-w-[1320px] mx-auto space-y-10 sm:space-y-12">
        
        {/* TOP SECTION: Contact Details (Left) + Contact Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Contact Details (5 of 12 cols) */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#13211C] font-serif-bn">
              আমাদের সাথে যোগাযোগের উপায়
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
                  <p className="text-xs text-[#55625D] font-medium font-body-bn">
                    বাংলা সাহিত্য সাংস্কৃতিক ফোরাম
                  </p>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    বাড়ি # ১২, রোড # ৭, ধানমন্ডি
                  </p>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    ঢাকা-১২০৫, বাংলাদেশ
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
                    <a href="tel:+8801234567890" className="hover:text-[#A02D22] transition-colors">
                      +880 1234-567890
                    </a>
                  </p>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    <a href="tel:+8809876543210" className="hover:text-[#A02D22] transition-colors">
                      +880 9876-543210
                    </a>
                  </p>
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
                    <a href="mailto:info@banglasahitto.org" className="hover:text-[#A02D22] transition-colors">
                      info@banglasahitto.org
                    </a>
                  </p>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    <a href="mailto:contact@banglasahitto.org" className="hover:text-[#A02D22] transition-colors">
                      contact@banglasahitto.org
                    </a>
                  </p>
                </div>
              </div>

              {/* 4. Website */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#0F3E2E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-[#13211C] font-serif-bn">
                    ওয়েবসাইট
                  </h3>
                  <p className="text-xs text-[#55625D] font-body-bn">
                    <a
                      href="https://www.banglasahitto.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#A02D22] transition-colors"
                    >
                      www.banglasahitto.org
                    </a>
                  </p>
                </div>
              </div>

            </div>

            {/* Social Follow */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs sm:text-[13px] font-bold text-[#13211C] font-serif-bn">
                আমাদের অনুসরণ করুন
              </h4>
              <div className="flex items-center gap-3">
                {/* Facebook */}
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-[#3b5998] text-white flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity"
                >
                  <Facebook className="w-4 h-4 fill-current" />
                </a>
                {/* Instagram */}
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                {/* YouTube */}
                <a
                  href="#youtube"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity"
                >
                  <Youtube className="w-4 h-4 fill-current" />
                </a>
                {/* Twitter */}
                <a
                  href="#twitter"
                  aria-label="Twitter"
                  className="w-9 h-9 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity"
                >
                  <Twitter className="w-4 h-4 fill-current" />
                </a>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Send Us a Message Form (8 of 12 cols) */}
          <div className="lg:col-span-8 xl:col-span-8">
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
                    আপনার বার্তা সফলভাবে পাঠানো হয়েছে!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55625D] font-body-bn max-w-md mx-auto">
                    আমাদের সাথে যোগাযোগের জন্য ধন্যবাদ। আমরা দ্রুত আপনার বার্তার উত্তর দেব।
                  </p>
                </div>
              ) : (
                <form onSubmit={handleMessageSubmit} className="space-y-4">
                  
                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                        আপনার নাম <span className="text-[#A02D22]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="আপনার পূর্ণ নাম লিখুন"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                        ইমেইল <span className="text-[#A02D22]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="আপনার ইমেইল লিখুন"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                        ফোন নম্বর
                      </label>
                      <input
                        type="tel"
                        placeholder="আপনার ফোন নম্বর লিখুন"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                        বিষয়
                      </label>
                      <input
                        type="text"
                        placeholder="বিষয় লিখুন"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E]"
                      />
                    </div>
                  </div>

                  {/* Row 3: Message Textarea */}
                  <div>
                    <label className="block text-xs font-semibold text-[#13211C] font-serif-bn mb-1.5">
                      বার্তার বিষয়বস্তু <span className="text-[#A02D22]">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="আপনার বার্তা লিখুন..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD3] rounded-lg p-3.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#0F3E2E] resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="submit-contact-message"
                    className="w-full bg-[#0F3E2E] hover:bg-[#0A2E22] active:bg-[#072017] text-white py-3 px-6 rounded-lg font-serif-bn font-semibold text-xs sm:text-[14px] flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                  >
                    <span>বার্তা পাঠান</span>
                    <Send className="w-4 h-4 -rotate-12" />
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

        {/* MIDDLE SECTION: Interactive Real Google Maps View with Floating Location Card */}
        <div className="relative rounded-2xl overflow-hidden border border-[#EFEAE1] shadow-xs bg-[#E5E3DF] min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
          
          {/* Real Interactive Google Map */}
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

          {/* Floating Location Information Card (Top-Left on Map) */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 max-w-[280px] sm:max-w-[310px] bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100 p-4 sm:p-5 pointer-events-auto">
            <div className="flex flex-col items-center text-center space-y-1.5">
              <div className="w-8 h-8 rounded-full bg-[#A02D22] text-white flex items-center justify-center mb-1 shadow-xs">
                <MapPin className="w-4 h-4 fill-white" />
              </div>
              <h3 className="text-[14.5px] sm:text-base font-bold text-[#13211C] font-serif-bn leading-tight">
                বাংলা সাহিত্য সাংস্কৃতিক ফোরাম
              </h3>
              <p className="text-xs text-[#55625D] font-body-bn">
                বাড়ি # ১২, রোড # ৭, ধানমন্ডি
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
                <span>বড় মানচিত্র দেখুন</span>
                <span className="text-sm">→</span>
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: Newsletter Subscribe Banner */}
        <div className="bg-[#FAF7F0] border border-[#EAE3D4] rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
          
          {/* Left Art & Text */}
          <div className="flex items-center gap-4 text-center md:text-left">
            {/* Illustrated Mail Art */}
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#0F3E2E]/10 flex items-center justify-center shrink-0">
              <div className="w-11 h-11 rounded-full bg-[#0F3E2E] text-white flex items-center justify-center shadow-xs">
                <Mail className="w-5 h-5 text-amber-200" />
              </div>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#13211C] font-serif-bn leading-tight">
                নতুন লেখা ও আয়োজনের খবর পেতে
              </h3>
              <p className="text-xs sm:text-sm text-[#A02D22] font-semibold font-serif-bn mt-0.5">
                আমাদের সাথে থাকুন
              </p>
            </div>
          </div>

          {/* Right Newsletter Form */}
          <div className="w-full md:w-auto md:min-w-[360px] lg:min-w-[400px]">
            {subscribed ? (
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#0F3E2E] bg-white py-2.5 px-4 rounded-lg border border-[#0F3E2E]/20">
                <CheckCircle2 className="w-4 h-4" />
                <span>ধন্যবাদ! সাবস্ক্রিপশন সম্পন্ন হয়েছে।</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  placeholder="আপনার ইমেইল লিখুন"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 bg-white border border-[#E2DDD3] rounded-lg px-3.5 py-2.5 text-xs font-body-bn text-[#13211C] placeholder-gray-400 focus:outline-none focus:border-[#A02D22]"
                />
                <button
                  type="submit"
                  id="newsletter-subscribe-btn"
                  className="bg-[#9B1C1C] hover:bg-[#831818] active:bg-[#681313] text-white py-2.5 px-4 rounded-lg font-serif-bn font-semibold text-xs sm:text-[13px] flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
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
};

