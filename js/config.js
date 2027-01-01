/*
 * GoSpotGuide configuration
 * ---------------------------------------------------------------
 * HOW TO ADD A NEW LANGUAGE
 *   1. Copy i18n/en.js to i18n/<code>.js and translate the strings.
 *   2. Add the language below (dir: 'rtl' for Arabic, Urdu, ...), with the
 *      countries that have pages in it. Its pages live under /<code>/...;
 *      links to any other country go to that country's English pages.
 *   3. Translate the country text: i18n/text/<country>/<code>/*.json maps each
 *      English string to its translation. tools/translate.js merges them at
 *      build time; a string that is missing (or whose English has changed
 *      since) is shown in English until it is translated again.
 *
 * HOW TO ADD A NEW COUNTRY
 *   1. Create data/<country-id>/en.js (copy saudi-arabia/en.js as a template).
 *   2. Optionally create data/<country-id>/media.js for photos.
 *   3. Add an entry to TG_CONFIG.countries below with status: 'live'.
 *      The home page picks it up by itself: a card with its number of spots, a
 *      button, and its `top` spots under "Popular places" (without `top`: its
 *      first featured spots that have a photo). coverTall is an upright photo
 *      for the top of the home page, which shows the first three countries.
 */
window.TG_CONFIG = {
  defaultLang: 'en',

  // Affiliate CTA buttons shown on every spot page. {query} is replaced with
  // the spot's name + city + country, URL-encoded, so the link lands on a
  // relevant search results page without needing a deep link per spot.
  // Set `enabled: false` to hide a button site-wide.
  affiliates: {
    tours: {
      label: 'Book Guided Tour & Tickets', labels: { ar: 'احجز جولة مع مرشد وتذاكر' },
      // Klook search: works for Saudi Arabia and Türkiye spots (checked Dec 2026).
      urlTemplate: 'https://www.klook.com/search/result/?query={query}',
      enabled: true
    },
    hotels: {
      label: 'Find Hotels Nearby', labels: { ar: 'ابحث عن فنادق قريبة' },
      urlTemplate: 'https://www.booking.com/searchresults.html?ss={query}',
      enabled: true
    }
  },

  // Travelpayouts (app.travelpayouts.com) tracks the clicks so bookings earn
  // commission. For each program, join it under the "Gospotguide" project
  // (ID 618212), then on the Links page make one link to any page of that
  // brand with the short-link option OFF and paste the whole long link
  // below. The site keeps that link's partner ID, project and program, and
  // only swaps the page it opens. While a sample link is empty, the button
  // opens the brand's page directly (works for visitors, earns nothing).
  travelpayouts: {
    project: '618212',
    sampleLinks: {
      tours: 'https://tp.media/r?campaign_id=137&marker=799437&p=4110&trs=618212&u=https%3A%2F%2Fklook.com',   // Klook long link
      hotels: ''   // Booking.com long link (program under review)
    }
  },

  // GoSpotGuide's own pages: shown in the footer, on About and Contact, and given to search engines
  social: [
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/gospotguide' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@gospotguide' },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@gospotguide' }
  ],

  languages: [
    { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
    { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl', countries: ['saudi-arabia', 'uae', 'turkey', 'egypt'] }
    // { code: 'bn', label: 'বাংলা', short: 'BN', dir: 'ltr', countries: [] },
  ],

  countries: [
    {
      id: 'saudi-arabia',
      name: 'Saudi Arabia',
      flag: '🇸🇦',
      region: 'Middle East',
      status: 'live',
      tagline: 'Holy cities, Nabataean tombs, coral seas and endless dunes.',
      ar: { name: 'السعودية', tagline: 'مدن مقدسة ومقابر نبطية وبحار مرجانية وكثبان بلا نهاية.' },
      umrah: true, // Umrah Planner at /saudi-arabia/umrah/ (data/saudi-arabia/umrah/)
      cover: 'assets/photos/hegra/1.webp',
      coverTall: 'assets/photos/hegra/1-tall.webp', // upright crop, for the top of the home page
      top: ['masjid-al-haram', 'hegra', 'historic-jeddah', 'masjid-an-nabawi']
    },
    {
      id: 'turkey',
      name: 'Türkiye',
      flag: '🇹🇷',
      region: 'Europe / Asia',
      status: 'live',
      tagline: 'Two continents, ten thousand years of cities, and a coastline that never ends.',
      ar: { name: 'تركيا', tagline: 'قارتان وعشرة آلاف عام من المدن وساحل لا ينتهي.' },
      cover: 'assets/photos/cappadocia-goreme/e1.webp',
      coverTall: 'assets/photos/cappadocia-goreme/e2-tall.webp',
      top: ['cappadocia-goreme', 'hagia-sophia', 'pamukkale', 'ephesus']
    },
    {
      id: 'uae',
      name: 'United Arab Emirates',
      flag: '🇦🇪',
      region: 'Middle East',
      status: 'live',
      tagline: 'Desert forts, oasis farms and the tallest towers on Earth.',
      ar: { name: 'الإمارات العربية المتحدة', tagline: 'حصون صحراوية وواحات وأعلى أبراج العالم.' },
      cover: 'assets/photos/burj-al-arab/2.webp',
      coverTall: 'assets/photos/burj-al-arab/1-tall.webp',
      top: ['sheikh-zayed-grand-mosque', 'burj-khalifa', 'museum-of-the-future', 'al-ain-oasis']
    },
    {
      id: 'egypt',
      name: 'Egypt',
      flag: '🇪🇬',
      region: 'Africa',
      status: 'live',
      tagline: 'Pharaohs, the Nile and the Red Sea.',
      ar: { name: 'مصر', tagline: 'الفراعنة والنيل والبحر الأحمر.' },
      cover: 'assets/photos/giza-pyramids/3.webp',
      coverTall: 'assets/photos/giza-pyramids/3-tall.webp',
      top: ['giza-pyramids', 'karnak-temple', 'abu-simbel', 'grand-egyptian-museum']
    },
    { id: 'malaysia', name: 'Malaysia', flag: '🇲🇾', region: 'Southeast Asia', status: 'soon', tagline: 'Rainforests, islands and skylines.', ar: { name: 'ماليزيا', tagline: 'غابات مطيرة وجزر وأفق من الأبراج.' } },
    { id: 'bangladesh', name: 'Bangladesh', flag: '🇧🇩', region: 'South Asia', status: 'soon', tagline: 'Rivers, mangroves and the longest beach.', ar: { name: 'بنغلاديش', tagline: 'أنهار وغابات مانغروف وأطول شاطئ.' } }
  ],

  // "Send your photo" on spot pages. Photos go to the gospotguide-photos
  // Cloudflare Worker, wait there until the owner approves them by email,
  // and only approved photos are shown. Set enabled: false to hide it.
  sendPhoto: {
    enabled: true,
    api: '/api/photos',
    turnstileSiteKey: '0x4AAAAAAG0hMDFNfZgMcY-L'
  }
};

// Wraps a brand URL in the Travelpayouts tracking link for that program
// (see TG_CONFIG.travelpayouts). Returns the plain URL when no sample link
// is set, or the sample link doesn't carry its target in a `u` parameter.
window.TG_CONFIG.affLink = function (key, url) {
  const tp = this.travelpayouts || {};
  const sample = ((tp.sampleLinks || {})[key] || '').trim();
  if (!sample) return url;
  try {
    const u = new URL(sample);
    if (!u.searchParams.has('u')) return url;
    u.searchParams.set('u', url);
    return u.toString();
  } catch (e) { return url; }
};
