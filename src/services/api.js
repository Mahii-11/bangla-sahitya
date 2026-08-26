const BASE_URL = "https://sahittoapi.bdtechdemo.online/api";

// 🔹 Base Normalizer (Strip Wrappers)
const normalizeData = (res) => {
  if (res === null || res === undefined) return null;
  if (res?.data?.data && res?.data?.meta) {
    return { items: res.data.data, meta: res.data.meta, links: res.data.links };
  }
  if (res?.data?.data !== undefined) return res.data.data;
  if (res?.data !== undefined) return res.data;
  return res;
};

// 🔹 Universal Fetch Function
export const fetchData = async (endpoint, options = {}, isSingle = false) => {
  const { method = "GET", body, headers = {}, raw = false, isFormData = false } = options;

  const reqHeaders = isFormData
    ? { ...headers }
    : { "Content-Type": "application/json", ...headers };

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: reqHeaders,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  if (!res.ok) {
    let message = "Something went wrong";
    try {
      const errorData = await res.json();
      message = errorData?.message || errorData?.error || message;
    } catch (e) {
        console.error("Error parsing error response:", e);
    }
    throw new Error(message);
  }

  const json = await res.json();
  if (raw) return json;

  const data = normalizeData(json);

  // 🎯 MAGIC HERE: ব্যাকএন্ড যাই দিক, isSingle থাকলে সেটিকে Single Object বানিয়ে দেবে
  if (isSingle) {
    return Array.isArray(data) ? (data[0] || null) : data;
  }

  // 🎯 লিস্ট টাইপ ডেটা ব্যাকএন্ড Object হিসেবে ভুল পাঠালেও Array গ্যারান্টি করবে 
  return Array.isArray(data) ? data : (data ? [data] : []);
};


// 🔹 API Endpoints
export const getHomeHero = () => fetchData("/hero-section-data", {}, true);
export const getAboutHero = () => fetchData("/about-hero-data", {}, true);
export const getBlogHero = () => fetchData("/blog-hero-data", {}, true);
export const getFeature = () => fetchData("/feature-data");
export const getMainEvent = () => fetchData("/main-event-data", {}, true);
export const getSettings = () => fetchData("/contact-info-data", {}, true);
export const getAboutTop = () => fetchData("/about-section-data");
export const getAboutValue = () => fetchData("/value-list");
export const getAboutTeam = () => fetchData("/team-member-list");
export const getAbountFooter = () => fetchData("/about-footer-hero-data");
export const getSponsorShipPack = () => fetchData("/sponsorship-package-list");
export const getBenefitList = () => fetchData("/benefit-list");
export const getPartnerLogo = () => fetchData("/partner-logo-list");
export const getVolunteerRole = () => fetchData("/volunteer-role-list");
export const getWhyVolunteer = () => fetchData("/why-volunteer-list");
export const getTestimonial = () => fetchData("/testimonial-list");
export const getCategory = () => fetchData("/category-data");
export const getPopularBlogPost = () => fetchData("/popular-blog-post-data");
export const getBlogPost = () => fetchData("/blog-post-data");
export const getRecentBlogPost = () => fetchData("/recent-blog-post-data");


export const getLeaderShip = () => fetchData("/leader-ship-index-api");
export const getResearch = () => fetchData("/research-index-api");
export const getBlog = () => fetchData("/blog-index-api");



  




// 🔹 Video Fetch (With Error Safety)
export const fetchVideos = async () => {
  try {
    const data = await fetchData("/video-gallery-data");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching videos:", error);
    return [];
  }
};

// 🔹 Contact Form Submission (FormData)
export const submitContactForm = async (formData) => {
  return fetchData("/store-contact", {
    method: "POST",
    body: formData,
    isFormData: true, 
    raw: true, 
  });
};