/**
 * The "hk." wordmark: Geist SemiBold at -0.075em tracking, outlined to paths
 * so it renders identically everywhere (navbar, preloader, favicon, OG image).
 * The full stop is a true square, nudged clear of the k's leg.
 */
export const LOGO = {
  width: 120.5,
  height: 71,
  h: "M12.80 71L0 71L0 0L12.80 0L12.80 29.80L11.20 29.80Q12 25.20 14.40 22.25Q16.80 19.30 20.30 17.85Q23.80 16.40 28 16.40Q33.90 16.40 37.95 18.95Q42 21.50 44.05 26.10Q46.10 30.70 46.10 36.70L46.10 71L33.30 71L33.30 39.80Q33.30 33.30 31.10 30.05Q28.90 26.80 24.20 26.80Q19 26.80 15.90 30.20Q12.80 33.60 12.80 40.10Z",
  k: "M64.80 71L52 71L52 0L64.80 0L64.80 41.70L86.70 17.60L102.50 17.60L81.60 39.80L103.20 71L88.80 71L73.20 47.40L64.80 56.30Z",
  dot: { x: 106.5, y: 57, size: 14 }
} as const;

export const LOGO_VIEWBOX = `0 0 ${LOGO.width} ${LOGO.height}`;
