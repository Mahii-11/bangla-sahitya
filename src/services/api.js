const BASE_URL = "https://api.banglalitfest.org/api";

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

// 🔹 GET Response Cache (memory + sessionStorage) + in-flight request dedupe
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const STORAGE_PREFIX = "api-cache:";
const memoryCache = new Map(); // url -> { time, json }
const inflight = new Map(); // url -> Promise<json>

const readStored = (url) => {
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + url);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeStored = (url, entry) => {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + url, JSON.stringify(entry));
  } catch {
    // storage full / unavailable — ignore
  }
};

const getCached = (url) => {
  let entry = memoryCache.get(url);
  if (!entry) {
    entry = readStored(url);
    if (entry) memoryCache.set(url, entry);
  }
  return entry && Date.now() - entry.time < CACHE_TTL ? entry.json : null;
};

const requestJson = async (url, reqOptions) => {
  const res = await fetch(url, reqOptions);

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
  return res.json();
};

const getJson = (url, reqOptions) => {
  const cached = getCached(url);
  if (cached) return Promise.resolve(cached);

  if (inflight.has(url)) return inflight.get(url);

  const promise = requestJson(url, reqOptions)
    .then((json) => {
      const entry = { time: Date.now(), json };
      memoryCache.set(url, entry);
      writeStored(url, entry);
      return json;
    })
    .finally(() => inflight.delete(url));

  inflight.set(url, promise);
  return promise;
};

// Warm the cache in the background (e.g. on link hover / app start)
export const prefetch = (fns) => {
  fns.forEach((fn) => fn().catch(() => {}));
};

// 🔹 Universal Fetch Function
export const fetchData = async (endpoint, options = {}, isSingle = false) => {
  const { method = "GET", body, headers = {}, raw = false, isFormData = false } = options;

  const reqHeaders = isFormData
    ? { ...headers }
    : { "Content-Type": "application/json", ...headers };

  const url = `${BASE_URL}${endpoint}`;
  const reqOptions = {
    method,
    headers: reqHeaders,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  };

  // Only GET requests are cached; POST (forms) always hit the network
  const json = method === "GET" ? await getJson(url, reqOptions) : await requestJson(url, reqOptions);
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
export const getContactHero = () => fetchData("/contact-hero-data", {}, true);
export const getSponsorHero = () => fetchData("/sponsor-hero-data", {}, true);
export const getBlogHero = () => fetchData("/blog-hero-data", {}, true);
export const getVolunteerHero = () => fetchData("/volunteer-hero-data", {}, true);
export const getFeature = () => fetchData("/feature-data");
export const getMainEvent = () => fetchData("/main-event-data", {}, true);
// 🔹 Event Details Fetching By Slug
export const getEventDetails = (slug) => fetchData(`/event-details/${slug}`, {}, true);
export const getAllEvent = () => fetchData("/main-event-data");
export const getSettings = () => fetchData("/contact-info-data", {}, true);
export const getAboutTop = () => fetchData("/about-section-data");
export const getAboutValue = () => fetchData("/value-list");
export const getAboutTeam = () => fetchData("/team-member-list");
export const getAboutFooter = () => fetchData("/about-footer-hero-data", {}, true);
export const getSponsorShipPack = () => fetchData("/sponsorship-package-list");
export const getBenefitList = () => fetchData("/benefit-list");
export const getPartnerLogo = () => fetchData("/partner-logo-list");
export const getVolunteerRole = () => fetchData("/volunteer-role-list");
export const getWhyVolunteer = () => fetchData("/why-volunteer-list");
export const getTestimonial = () => fetchData("/testimonial-list");
export const getCategory = () => fetchData("/category-data");
export const getPopularBlogPost = () => fetchData("/popular-blog-post-data");
export const getBlogPost = () => fetchData("/blog-post-data");
export const getHomeBlogPost = () => fetchData("/home-blog-post-data");
export const getSocials = () => fetchData("/social-list");
export const getBlogPostDetails = async (idOrSlug) => {
  try {
    const res = await getBlogPost();
    const postsList = res?.data?.data || res?.data || res || [];
    const matchedPost = Array.isArray(postsList)
      ? postsList.find((item) => String(item.id) === String(idOrSlug) || item.slug === idOrSlug)
      : null;

    return matchedPost;
  } catch (error) {
    console.error("Error fetching blog details:", error);
    throw error;
  }
};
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

// 🔹 Contact Form Submission 
export const submitContactForm = async (data) => {
  let bodyData = data;

  if (!(data instanceof FormData)) {
    bodyData = new FormData();
    Object.keys(data).forEach((key) => {
      if (data[key] !== undefined && data[key] !== null) {
        bodyData.append(key, data[key]);
      }
    });
  }

  return fetchData("/store-contact", {
    method: "POST",
    body: bodyData,
    isFormData: true,
    raw: true, 
  });
};



// 🔹 Sponsor Contact Form Submission
export const submitSponsorForm = async (data) => {
  let bodyData = data;

  if (!(data instanceof FormData)) {
    bodyData = new FormData();
    Object.keys(data).forEach((key) => {
      if (data[key] !== undefined && data[key] !== null) {
        bodyData.append(key, data[key]);
      }
    });
  }

  return fetchData("/sponsor-contact", {
    method: "POST",
    body: bodyData,
    isFormData: true,
    raw: true,
  });
};



// 🔹 Volunteer Application Form Submission
export const submitVolunteerForm = async (data) => {
  let bodyData = data;

  if (!(data instanceof FormData)) {
    bodyData = new FormData();
    Object.keys(data).forEach((key) => {
      if (data[key] !== undefined && data[key] !== null) {
        bodyData.append(key, data[key]);
      }
    });
  }

  return fetchData("/volunteer-application", {
    method: "POST",
    body: bodyData,
    isFormData: true,
    raw: true,
  });
};


//// Blog send post


export const submitBlogPostForm = async (data) => {
  let bodyData = data;

  if (!(data instanceof FormData)) {
    bodyData = new FormData();
    Object.keys(data).forEach((key) => {
      if (data[key] !== undefined && data[key] !== null) {
        bodyData.append(key, data[key]);
      }
    });
  }


  
  return fetchData("/store-blog", {
    method: "POST",
    body: bodyData,
    isFormData: true,
    raw: true,
  });
};