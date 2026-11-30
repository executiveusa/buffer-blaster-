/** @param {string | undefined} value @returns {string | null} */
export function mediaLink(value) {
  if (!value || typeof value !== "string") return null;
  try {
    const url = new URL(value);
    const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.protocol !== "https:" && !(url.protocol === "http:" && loopback)) return null;
    if (url.username || url.password || url.search || url.hash) return null;
    return url.href;
  } catch { return null; }
}
