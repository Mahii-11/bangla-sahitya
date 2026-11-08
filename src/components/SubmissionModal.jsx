import { useState } from 'react';
import { X, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { submitBlogPostForm } from '../services/api'; 

export default function SubmissionModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    category_id: '',
    snippet: '',
    content: '',
    image: null,
    name: '',
    designation: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleClose = () => {
    setErrorMessage('');
    setSuccessMessage('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const payload = new FormData();
      payload.append('title', formData.title);
      payload.append('category_id', formData.category_id);
      payload.append('snippet', formData.snippet);
      payload.append('content', formData.content);
      payload.append('name', formData.name);
      payload.append('designation', formData.designation);

      if (formData.image) {
        payload.append('image', formData.image);
      }

      await submitBlogPostForm(payload);

      // সফল বার্তা সেট করা
      setSuccessMessage('আপনার লেখাটি সফলভাবে জমা দেওয়া হয়েছে! ধন্যবাদ।');

      // ফর্ম রিসেট
      setFormData({
        title: '',
        category_id: '',
        snippet: '',
        content: '',
        image: null,
        name: '',
        designation: ''
      });

      // ৩ সেকেন্ড পর মোডাল বন্ধ হবে
      setTimeout(() => {
        handleClose();
      }, 3000);

    } catch (error) {
      console.error('Submission Error:', error);
      setErrorMessage(error?.response?.data?.msg || 'লেখাটি জমা দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4">
      <div className="relative w-full max-w-xl max-h-[90vh] flex flex-col bg-[#FAF7F0] border border-[#D4C8B0] rounded-2xl shadow-2xl font-serif-bn overflow-hidden">
        
        {/* Header */}
        <div className="relative border-b border-[#EAE3D4] p-4 sm:p-5 text-center bg-[#FAF7F0] z-10 shrink-0">
          <button 
            type="button"
            onClick={handleClose}
            disabled={isLoading}
            className="absolute top-4 right-4 text-[#8B4513] hover:text-[#A02D22] p-1 rounded-full hover:bg-[#EAE3D4]/50 transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
          <h2 className="text-xl sm:text-2xl font-bold text-[#A02D22]">আপনার লেখা জমা দিন</h2>
          <p className="text-xs text-[#55625D] mt-1 font-body-bn">
            আপনার সাহিত্যকর্ম বা চিন্তাভাবনা আমাদের ব্লগে প্রকাশ করার জন্য নিচের ফর্মটি পূরণ করুন।
          </p>
        </div>

        {/* Form Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4 text-sm font-body-bn">
          
          {/* Error Message Alert */}
          {errorMessage && (
            <div className="p-3 text-xs text-red-700 bg-red-100 border border-red-300 rounded-lg flex items-center gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Success Message Alert */}
          {successMessage && (
            <div className="p-3 text-xs text-emerald-800 bg-emerald-100 border border-emerald-300 rounded-lg flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMessage}</span>
            </div>
          )}

          <form id="submission-form" onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-[#2C241E] mb-1.5">শিরোনাম *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                required
                placeholder="লেখার শিরোনাম লিখুন"
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#EAE3D4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A02D22]/20 focus:border-[#A02D22] text-[#2C241E] transition-all"
              />
            </div>

            {/* Category & Snippet */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#2C241E] mb-1.5">ক্যাটাগরি *</label>
                <select
                  name="category_id"
                  value={formData.category_id}
                  required
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#EAE3D4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A02D22]/20 focus:border-[#A02D22] text-[#2C241E] transition-all"
                >
                  <option value="">ক্যাটাগরি নির্বাচন করুন</option>
                  <option value="1">কবিতা</option>
                  <option value="2">গল্প</option>
                  <option value="3">প্রবন্ধ</option>
                  <option value="4">ভ্রমণকাহিনী</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C241E] mb-1.5">ক্যাপশন</label>
                <input
                  type="text"
                  name="snippet"
                  value={formData.snippet}
                  placeholder="সংক্ষিপ্ত ক্যাপশন"
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#EAE3D4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A02D22]/20 focus:border-[#A02D22] text-[#2C241E] transition-all"
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <label className="block text-xs font-semibold text-[#2C241E] mb-1.5">মূল বিবরণ/লেখা *</label>
              <textarea
                name="content"
                rows="3"
                value={formData.content}
                required
                placeholder="আপনার সম্পূর্ণ লেখাটি এখানে লিখুন..."
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#EAE3D4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A02D22]/20 focus:border-[#A02D22] text-[#2C241E] resize-y min-h-20 transition-all"
              ></textarea>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-xs font-semibold text-[#2C241E] mb-1.5">ছবি আপলোড (Image)</label>
              <label className="flex flex-col items-center justify-center w-full h-16 border-2 border-dashed border-[#D4C8B0] rounded-lg cursor-pointer bg-[#FFFDF8] hover:bg-[#F5EFE0] transition-colors">
                <div className="flex items-center gap-2">
                  <Upload className="w-4 h-4 text-[#8B4513]" />
                  <span className="text-xs text-[#55625D] truncate max-w-[200px] sm:max-w-xs">
                    {formData.image ? formData.image.name : 'ছবি নির্বাচন করতে ক্লিক করুন'}
                  </span>
                </div>
                <input type="file" name="image" accept="image/*" onChange={handleChange} className="hidden" />
              </label>
            </div>

            {/* Name & Designation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#2C241E] mb-1.5">আপনার নাম (Name) *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  required
                  placeholder="আপনার পূর্ণ নাম"
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#EAE3D4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A02D22]/20 focus:border-[#A02D22] text-[#2C241E] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C241E] mb-1.5">পদবী/পরিচয় (Designation)</label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  placeholder="যেমন: লেখক, শিক্ষার্থী"
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#EAE3D4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A02D22]/20 focus:border-[#A02D22] text-[#2C241E] transition-all"
                />
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="border-t border-[#EAE3D4] p-4 bg-[#FAF7F0] flex justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={handleClose}
            disabled={isLoading}
            className="px-4 py-2 border border-[#EAE3D4] text-[#55625D] hover:bg-[#EAE3D4]/50 rounded-lg text-xs font-medium cursor-pointer transition-colors disabled:opacity-50"
          >
            বাতিল করুন
          </button>
          <button
            type="submit"
            form="submission-form"
            disabled={isLoading}
            className="px-5 py-2 bg-[#A02D22] hover:bg-[#85231A] text-white rounded-lg text-xs font-medium transition-colors cursor-pointer shadow-sm disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                জমা হচ্ছে...
              </>
            ) : (
              'জমা দিন'
            )}
          </button>
        </div>

      </div>
    </div>
  );
}