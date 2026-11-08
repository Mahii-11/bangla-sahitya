// Neutral inline placeholder (no network request, never breaks)
export const PLACEHOLDER_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#EFE8D8"/><g fill="none" stroke="#A02D22" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".55"><path d="M210 140h180v130H210z"/><path d="M300 140v130"/><path d="M210 140c30-14 60-6 90 12 30-18 60-26 90-12"/></g></svg>`
  );

export const handleImgError = (e) => {
  const img = e.currentTarget;
  if (img.dataset.fallback) return; // avoid loops
  img.dataset.fallback = "1";
  img.src = PLACEHOLDER_IMG;
};
