// Lifestyle (জীবনধারা) page data.
// Apatoto static. Pore API ready hole shudhu `getLifestyleItems` ar `getLifestyleCategories`
// function duto fetchData("/lifestyle-...") diye replace korlei hobe; page-er code bodlate hobe na.
//
// Item fields: id, category, title, description, price (number), image (url)

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=800`;

export const LIFESTYLE_CATEGORIES = [
  { key: 'perfume', label: 'পারফিউম' },
  { key: 'beauty', label: 'বিউটি' },
  { key: 'wellness', label: 'ওয়েলনেস' },
];

export const LIFESTYLE_ITEMS = [
  // ---------- পারফিউম ----------
  {
    id: 1, category: 'perfume',
    title: 'আতর ও অ্যাটার কালেকশন',
    description: 'ঐতিহ্যবাহী প্রাকৃতিক উপাদানে তৈরি অ্যালকোহল-মুক্ত আতর, সারাদিন থাকে সুবাস।',
    price: 1200,
    image: img('photo-1541643600914-78b084683601'),
  },
  {
    id: 2, category: 'perfume',
    title: 'বাংলার ফুল — সিগনেচার পারফিউম',
    description: 'বকুল, কামিনী ও জুঁইয়ের নরম সুবাসে তৈরি বিশেষ সংগ্রহ।',
    price: 2500,
    image: img('photo-1523293182086-7651a899d37f'),
  },
  {
    id: 3, category: 'perfume',
    title: 'গিফট সেট — সুবাস উপহার',
    description: 'উৎসব ও আপনজনদের জন্য সুন্দর প্যাকেজিংয়ের পারফিউম গিফট বক্স।',
    price: 3500,
    image: img('photo-1592945403244-b3fbafd7f539'),
  },
  {
    id: 4, category: 'perfume',
    title: 'পকেট পারফিউম মিনি সেট',
    description: 'ভ্রমণ ও ব্যাগে রাখার উপযোগী ছোট সাইজের ৩টি সুবাসের সেট।',
    price: 900,
    image: img('photo-1594035910387-fea47794261f'),
  },
  // ---------- বিউটি ----------
  {
    id: 5, category: 'beauty',
    title: 'প্রাকৃতিক স্কিনকেয়ার',
    description: 'হলুদ, চন্দন ও অ্যালোভেরা-ভিত্তিক ক্রিম ও ফেস প্যাক, ত্বকের জন্য কোমল।',
    price: 800,
    image: img('photo-1556228720-195a672e8a03'),
  },
  {
    id: 6, category: 'beauty',
    title: 'হারবাল হেয়ার অয়েল',
    description: 'নারকেল, আমলকী ও ভৃঙ্গরাজের মিশ্রণে চুলের যত্নে ঘরোয়া ঐতিহ্য।',
    price: 600,
    image: img('photo-1535585209827-a15fcdbc4c2d'),
  },
  {
    id: 7, category: 'beauty',
    title: 'হাতে তৈরি সাবান ও বডি কেয়ার',
    description: 'কেমিক্যাল-মুক্ত, হাতে তৈরি সাবান ও বডি বাটার।',
    price: 450,
    image: img('photo-1600857544200-b2f666a9a2ec'),
  },
  {
    id: 8, category: 'beauty',
    title: 'লিপ ও ফেস কেয়ার কিট',
    description: 'ন্যাচারাল লিপ বাম, ফেস মিস্ট ও সিরামের কমপ্যাক্ট কিট।',
    price: 1350,
    image: img('photo-1596462502278-27bfdc403348'),
  },
  // ---------- ওয়েলনেস ----------
  {
    id: 9, category: 'wellness',
    title: 'অ্যারোমা ক্যান্ডেল ও ডিফিউজার',
    description: 'পড়ার ঘর বা বিকেলের আড্ডায় শান্ত পরিবেশ তৈরির সুগন্ধি মোমবাতি।',
    price: 900,
    image: img('photo-1602874801007-bd458bb1b8b6'),
  },
  {
    id: 10, category: 'wellness',
    title: 'হারবাল চা ও ওয়েলনেস টি',
    description: 'তুলসী, আদা ও লেমনগ্রাসের মিশ্রণে তৈরি স্বাস্থ্যকর চা।',
    price: 500,
    image: img('photo-1564890369478-c89ca6d9cde9'),
  },
  {
    id: 11, category: 'wellness',
    title: 'এসেনশিয়াল অয়েল সেট',
    description: 'ল্যাভেন্ডার, ইউক্যালিপটাস ও পিপারমিন্ট — মন ও শরীরের প্রশান্তির জন্য।',
    price: 1800,
    image: img('photo-1608571423902-eed4a5ad8108'),
  },
  {
    id: 12, category: 'wellness',
    title: 'ইয়োগা ও মেডিটেশন কিট',
    description: 'নন-স্লিপ ম্যাট, ব্লক ও স্ট্র্যাপসহ সম্পূর্ণ কিট।',
    price: 2800,
    image: img('photo-1544367567-0f2fcb009e0b'),
  },
];

// Pore: return fetchData("/lifestyle-list")
export const getLifestyleItems = async () => LIFESTYLE_ITEMS;
// Pore: return fetchData("/lifestyle-category-list")
export const getLifestyleCategories = async () => LIFESTYLE_CATEGORIES;
