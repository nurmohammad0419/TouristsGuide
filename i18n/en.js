/* UI strings — English. Copy this file to add a new language. */
window.TG_I18N = window.TG_I18N || {};
window.TG_I18N.en = {
  nav: { home: 'Home', countries: 'Countries', overview: 'Overview', divisions: 'Regions', spots: 'Tourist Spots', map: 'Map', travel: 'Travel Info', plan: 'Trip Planner', umrah: 'Umrah Planner' },
  common: {
    explore: 'Explore', exploreCountry: 'Explore the country', comingSoon: 'Coming soon', readMore: 'Read more',
    viewDetails: 'View details', back: 'Back', allRegions: 'All {regions}', allCategories: 'All categories',
    searchPlaceholder: 'Search spots, cities, regions…', noResults: 'No matches found.', results: 'results',
    loadMore: 'Load more spots ({n} more)',
    spots: 'spots', spot: 'spot', province: 'Region', city: 'City', category: 'Category', capital: 'Capital',
    area: 'Area', population: 'Population', governorates: 'Governorates', disputed: 'Verification pending', openMap: 'Open in Google Maps',
    official: 'Official website', bookNow: 'Book tickets', free: 'Free', required: 'Required', partly: 'Partly required', closed: 'Temporarily closed', checkStatus: 'Check status before visiting', notRequired: 'Not required',
    sortBy: 'Sort', sortFeatured: 'Featured', sortAZ: 'A – Z', sortRegion: 'By {region}', unesco: 'UNESCO',
    muslimsOnly: 'Muslims only', muslimSite: 'Muslim sacred site', photos: '{n} photos', photoCredit: 'Photos are openly licensed — open any photo to see its author, licence and source',
    lastReviewed: 'Information last reviewed', disclaimer: 'Opening hours, prices and booking rules change often — always confirm on the official link before you travel.',
    showAll: 'Show all', showLess: 'Show less', copyLink: 'Copy link', copied: 'Link copied!', km2: 'km²', grid: 'Grid', list: 'List',
    saveSpot: 'Save to my trip', savedSpots: 'Saved spots', addedToSaved: 'Added to your saved spots', removedFromSaved: 'Removed from saved spots', noSavedSpots: 'No saved spots yet. Tap the bookmark icon on any spot to shortlist it here.',
    prev: 'Previous', next: 'Next',
    sep: ', ', live: '● Live', onThisPage: 'On this page', openPhoto: 'Open photo {n}', source: 'Source', wikipedia: '(Wikipedia)',
    million: 'M', millionShort: 'M', populationM: 'Population (M)', km: 'km', m: 'm',
    moreLanguages: 'More languages coming soon', rights: 'All rights reserved.', mapOffline: 'Map unavailable offline.', notFound: 'Page not found.', notFoundHelp: 'The address may be old or mistyped. Pick a country, or search for the place.'
  },
  home: {
    pageTitle: 'GoSpotGuide — Explore Countries, Spot by Spot',
    eyebrow: 'Travel guides, spot by spot',
    title: 'Discover the world\'s most remarkable places', titleEm: 'remarkable',
    subtitle: 'Deep, reliable guides for every country: history, faith, photos, opening hours and exactly how to get tickets.',
    countriesTitle: 'Choose a country', countriesSub: '{n} places in {c} countries, with more on the way.', soon: 'Coming soon',
    popularTitle: 'Popular places', popularSub: 'A few well-known places from each country.',
    planTitle: 'Plan your trip', planTrip: 'Trip Planner', planTripText: 'Build a day-by-day route for your trip.', planUmrah: 'Umrah Planner', planUmrahText: 'Steps, rituals and a plan for your Umrah.',
    featureTitle: 'Everything you need for each spot',
    features: [
      ['📜', 'History & story', 'How each place began and why it matters today.'],
      ['🕌', 'Religious significance', 'Respectful context on faith, rituals and etiquette.'],
      ['🖼️', 'Beautiful photos', 'Curated galleries with a full-screen viewer.'],
      ['🕒', 'Opening hours', 'Typical timings, best time of day and season.'],
      ['🎟️', 'Tickets & booking', 'Whether you need to book ahead, prices and official links.'],
      ['🧭', 'How to get there', 'Airports, roads, public transport and tips.']
    ]
  },
  country: {
    pageTitle: '{name} Travel Guide — GoSpotGuide',
    atAGlance: 'At a glance', overviewTitle: 'Country overview', factsTitle: 'Key facts',
    divisionsTitle: 'Administrative divisions', divisionsSub: '{regions} and their {units}',
    provinces: 'Regions', governoratesTotal: 'Governorates', spotsTitle: 'Tourist spots', indexTitle: 'All {n} spots by name', spotsSub: 'Every spot we cover, with full details',
    mapTitle: 'Spots on the map', travelTitle: 'Before you go', unescoTitle: 'UNESCO World Heritage Sites', inThisProvince: '{n} tourist spots in this {region}', nSpots: '{n} Tourist Spots',
    seeGovernorates: 'Show {units}', hideGovernorates: 'Hide {units}', regionalCapital: 'Regional capital',
    inclDisputed: 'incl. {n} pending verification', nDisputed: '{n} pending verification', adminSources: 'Sources',
    populationNote: 'Population figures are approximate (2022 census).', capitalNote: 'Each {region} is also administered from its regional capital, which is not counted as a separate {unit}.',
    disputedNote: 'The total of {total} {units} includes {n} entries ({names}) that some official Saudi sources list and others omit; they are kept and marked “Verification pending” until an official source confirms them.'
  },
  send: {
    button: 'Send your photo', small: 'Been here? Send your photo of this place',
    noPhotoTitle: 'No photo yet', noPhotoText: 'Have you been to {place}? Send a photo you took there. We check every photo before it appears on this page.',
    title: 'Send your photo', of: 'of {place}', pick: 'Choose a photo', pickHint: 'A clear photo you took yourself (JPG, PNG or WebP, up to 20 MB).',
    name: 'Your name (shown under the photo, optional)', namePh: 'e.g. Ahmed K.',
    consent: 'I took this photo myself, and GoSpotGuide may show it on its website and in its videos with my name.',
    note: 'We remove location data from the photo before sending. Photos of people\'s faces or of anything unrelated to the place will not be published.',
    submit: 'Send photo', sending: 'Sending…', cancel: 'Cancel', close: 'Close',
    thanks: 'Thank you! Your photo was sent. It will appear here after we check it.',
    errPick: 'Please choose a photo first.', errType: 'This file is not a photo we can use. Please choose a JPG, PNG or WebP photo.',
    errBig: 'This photo is too large. Please choose one under 20 MB.', errSmall: 'This photo is too small. Please choose a larger one.',
    errConsent: 'Please tick the box to confirm you took the photo.', errBot: 'Please complete the check above the button and try again.',
    errLimit: 'You have sent a lot of photos today. Please try again tomorrow.', errGeneric: 'Something went wrong. Please try again in a few minutes.'
  },
  spot: {
    overview: 'Overview', history: 'History', religious: 'Religious significance', highlights: 'Highlights',
    gallery: 'Photo gallery', visiting: 'Visiting information', hours: 'Opening hours', tickets: 'Tickets',
    ticketRequired: 'Advance booking', price: 'Price', howToBook: 'How to book', gettingThere: 'How to get there',
    nearestAirport: 'Nearest airport', byRoad: 'By road', publicTransport: 'Public transport', tips: 'Travel tips',
    bestTime: 'Best time to visit', duration: 'Time needed', dressCode: 'Dress code & etiquette', location: 'Location',
    morePlaces: 'More places in', related: 'You may also like', nearby: 'Nearby spots', nearbyIn: 'Nearby spots in {place}', quickInfo: 'Quick info', links: 'Useful links',
    nonMuslimNote: 'Access note', noticeTitle: 'Important notice', approxLocation: 'Map pin shows the approximate area',
    partialNote: 'Some details on this page are still in English while we translate them.'
  },
  province: {
    history: 'History', districts: 'Districts & {units}', districtsSub: 'Districts with at least one tourist spot are highlighted below.',
    districtSpots: '{n} spots', districtCapital: 'Regional capital', spotsTitle: 'Tourist Spots By  {name}',
    otherPlaces: 'Other places in {name}',
    area: 'Area', areaNote: 'A development area, not an official governorate'
  },
  plan: {
    keep: { title: 'Keep this plan', mine: 'Your saved plans', update: 'Update saved plan', asNew: 'Save as a new plan', updated: 'Saved plan updated', open: 'Open', openNow: 'Open now', del: 'Delete saved plan', confirm: 'Delete the saved plan “{title}”?', details: 'Places and budget', savedOn: 'Saved on {date}',
      noDate: 'No date yet', past: 'This trip has passed', now: 'Happening now', tomorrow: 'Starts tomorrow', inDays: 'In {n} days', ics: 'Phone calendar', gcal: 'Google Calendar', needDate: 'Choose a start date to add the trip to your calendar.',
      note: 'Saved plans stay in this browser, and some phones clear them when you have not visited for a while. For a trip months away, also add it to your calendar or send it to yourself on WhatsApp. Its link opens the full plan on any phone.' },
    g: { needsQ: 'Anyone who needs extra care? (optional)', needsHint: 'Tick any that fit. We will skip hard climbs, slow the pace where needed and add tips for your group.', perDay: 'Per day', save: 'Save plan', savedToast: 'Plan saved in this browser', saveFailed: 'Could not save here. Use Copy link instead.', deletedToast: 'Saved plan deleted' },
    umrahCta: 'Planning Umrah? The Umrah Planner shows your miqat, a day-by-day plan for Makkah and Madinah, duas and a budget.', umrahBtn: 'Open the Umrah Planner',
    title: 'Plan your trip, step by step',
    metaDescription: 'Build a day-by-day {country} itinerary: a visa check for your nationality, where to land, how to travel between {regions} and what to book in advance.',
    subtitle: 'Answer a few questions and get a complete day-by-day itinerary: visa check, where to land, how to move around, what to book in advance and which spots fit your dates.',
    q: { origin: 'Where will your trip start?', visa: 'Nationality & residence (visa check)', religion: 'Religious status', current: 'Where are you now?', dest: 'Where do you want to go?', dates: 'Travel dates', group: 'Who is travelling?', style: 'Choose your plan style', from: 'Which airport will you fly from?', budget: 'Budget level & travellers', transport: 'How will you get around?', airport: 'Arrival airport', extras: 'Also include', car: 'Do you have a car?' },
    outside: 'Coming from outside {country}', outsideSub: 'Visa check, arrival airport and a full itinerary',
    inside: 'Already inside {country}', insideSub: 'Pick your town, choose a road and see the spots on the way',
    road: {
      modeQ: 'What would you like to do?',
      road: 'Drive from one town to another', roadSub: 'Compare the roads and see the spots along each one',
      near: 'See spots near one town', nearSub: 'Everything close to where you are now',
      prov: 'Plan several {regions} day by day', provSub: 'A full itinerary with dates, budget and style',
      fromQ: 'Where are you starting?', toQ: 'Where are you going?', nearQ: 'Which town are you in?', town: 'Governorate or town', choose: 'Choose…', firstProv: 'Choose the {region} first',
      radiusQ: 'How far do you want to go?', radius: 'Up to {km} km', routeQ: 'Which road will you take?', fastest: 'Fastest road', longer: '{time} longer', about: 'about', via: 'via', direct: 'Direct road', roadN: 'Road {n}',
      spots: '{n} spots on the way', spot1: '1 spot on the way', spot0: 'No spots listed between the two towns yet', ends: '{n} in and around the two towns',
      same: 'Please choose two different towns.', noRoad: 'We have no road between these two places. Islands are reached by ferry or plane.',
      whenQ: 'When, and how many people? (optional)', whenHint: 'No date yet? You can leave this empty, save the plan and add the date later.', dateFrom: 'Start date', dateTo: 'Return date', oneDay: 'One day', days: '{n} days, {nights} night(s)', back: 'I will drive back too', oneWay: 'One way only',
      fuel: 'Fuel', fuelBack: 'about {km} km there and back, own car', fuelOne: 'about {km} km one way, own car', fuelNear: 'about {km} km to your stops and back, own car', hotel: 'Hotel', hotelNote: '{nights} night(s), {rooms} room(s)', food: 'Food & drinks', foodNote: '{ppl} traveller(s), {d} day(s)', tickets: 'Tickets', ticketsNote: '{n} of your stops may charge for entry',
      costNoDate: 'This is for one day. Choose dates to add hotel nights.', costNote: 'Rough estimate for your own car. Car hire and shopping are not included. Prices change, so check again before you travel.', save: 'Save',
      loading: 'Loading the road map…', loadFailed: 'The road map could not load. Check your connection and reload the page.',
      titleRoad: '{from} to {to}', titleNear: 'Spots near {from}', swap: 'Swap start and end',
      onWay: 'On the way', inStart: 'In and around {name}', inEnd: 'In and around {name}', hint: 'Spots are in driving order. Tap “Add stop” on the ones you want, then open the trip in Google Maps.', hintNear: 'Nearest first. Tap “Add stop” on the ones you want, then open the trip in Google Maps.',
      onRoad: 'on the road', offRoad: 'about {km} km off the road', atKm: 'km {km}', away: 'about {km} km away', inTown: 'in town', straight: 'Distances from the road or town are straight-line estimates.',
      add: 'Add stop', added: 'Added', approx: 'Approximate pin', more: 'Show {n} more', none: 'We have no spots listed within {km} km yet. Try a wider distance.',
      mapTitle: 'Your road on the map', mapNear: 'On the map', mapHint: 'Tap a pin for the name. Green pins are the stops you added.',
      picked: '{n} stops added', picked1: '1 stop added', picked0: 'No stops added yet', open: 'Open in Google Maps', openPart: 'Google Maps, part {n}', copy: 'Copy link', clear: 'Clear stops',
      note: 'Distance and time are estimates without stops. Check Google Maps for closures and traffic before you leave, and carry water and fuel on long desert roads.', osm: 'Road data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
    },
    nationality: 'Nationality (passport)', residence: 'Country of residence', sameAsNat: 'Same as nationality',
    visaHolder: 'I hold a valid visa for another country that qualifies', visaHolderHave: 'I hold {doc}', applyEvisa: 'Apply online', nusukUmrah: 'Pilgrimage visa', checkPortal: 'Check visa portal',
    visaDisclaimer: 'Visa rules change — always confirm on the official portal before booking. Last reviewed',
    muslim: 'Muslim', muslimSub: '', nonMuslim: 'Not Muslim', nonMuslimSub: '',
    currentProv: 'Current province', destHint: 'Choose 1–3 {regions}. They will be visited in the order you select.',
    from: 'Arrival date', to: 'Return date', daysTrip: 'day trip', maxDays: 'planner covers up to 30 days', dateError: 'Return date must be after the arrival date.',
    relaxed: 'Relaxed plan', relaxedSub: 'Fewer spots a day, more rest', balanced: 'Balanced plan', balancedSub: 'The recommended pace', packed: 'Packed plan', packedSub: 'See as much as possible',
    solo: 'Solo', couple: 'Couple', family: 'Family with children', familySub: 'Slower pace, easier spots', friends: 'Friends group',
    taxi: 'Taxi & ride-hailing', taxiSub: '', train: 'Trains & taxis', trainSub: '', rentCar: 'Rental car', rentCarSub: '',
    idp: 'I have an International Driving Permit (IDP) with my national licence', idpWarn: 'Visitors need an IDP (or a GCC / recognised licence) to rent a car. Without it, the plan will use taxis and trains.',
    recommended: 'Recommended for your plan', medAlt: 'Alternative start',
    extrasHint: 'The ★ options fit your dates; we ticked a few to start. Tick or untick any.', extrasCoreMuslim: 'Makkah and Madinah are always included.', extrasCoreOther: 'Your arrival city is always included.',
    ownCar: 'Yes, own car', ownCarSub: 'Self-drive routes and desert spots', noCar: 'No car', noCarSub: 'Trains, flights, buses and taxis',
    planReady: 'Your plan is ready',
    bookOn: 'Book on',
    flyingFrom: 'Departure airport', flyingFromHint: 'We pre-selected an airport in your country — change it if you fly from another city. Used for the flight search link.',
    partnerNote: 'Flight and hotel searches open on {name}, our travel partner, with your dates and travellers already filled in. You book and pay on their site.',
    eco: 'Budget', ecoSub: 'Simple hotels, local food', comfort: 'Comfort', comfortSub: '3–4★ hotels, restaurants', lux: 'Luxury', luxSub: '5★ & resorts, fine dining', travellers: 'Number of travellers', travellersLower: 'traveller(s)', perPerson: 'Per person',
    moveUp: 'Move earlier', moveDown: 'Move later', moveToDay: 'Move to day…', movedToast: 'Moved — plan updated',
    stayTitle: 'Where to stay', staySub: 'Area advice per city, estimated room prices and a hotel search for your exact dates.', nights: 'night(s)', perRoomNight: 'per room / night', searchHotels: 'Search hotels',
    budgetTitle: 'Estimated budget', budgetNote: 'Rough planning estimates. Prices swing with the season, holidays and events. Excludes international flights, visa and insurance fees, shopping and tips.',
    remove: 'Skip', removeHint: 'Already visited or not interested? Skip it — the plan re-arranges itself.', removedToast: 'Spot removed — plan updated', addedToast: 'Spot added to your plan', restoredToast: 'Spot restored', undo: 'Undo',
    addedByYou: 'Added by you', addTitle: 'Add a spot to your plan', addSub: 'Pick any place you want to include. Spots near your route are listed first; the days will be re-planned.', add: 'Add', searchSpots: 'Search spots, cities…', removedList: 'Skipped spots — tap to bring back',
    statDays: 'Days', statSpots: 'Spots', statCities: 'Cities', statBookings: 'To book', editHint: 'Tap “✕ Skip” on any spot you have already visited or don’t want; use “Add a spot” below to include more. Everything is saved in the link, so you can share it.',
    yourPlan: 'Your trip plan', daysIn: 'days in', day: 'Day', arrival: 'Arrival', travelDay: 'Travel day', freeDay: 'Free day', print: 'Print / Save PDF', printHelp: 'No print window? This app’s built-in browser can’t print. Open this page in Safari or Chrome (use the ⋯ menu, then Open in browser), then tap Print / Save PDF again.', whatsapp: 'Share on WhatsApp',
    bookTransport: 'Book transport', alternatives: 'Alternatives', visaStatus: 'Visa status', bookings: 'Book in advance', noBookings: 'Nothing needs advance booking.', documents: 'Documents & packing', tips: 'Tips for your trip',
    tip: {
      umrahFirst: 'For Umrah, book your free permit in Nusuk first and enter ihram before the miqat. Ihram is only for Umrah or Hajj in Makkah — not for visiting other places.',
      nonMuslim: 'The city of Makkah is closed to non-Muslims; highway checkpoints divert traffic around it. Madinah city is open, but not the prayer halls of the Prophet\'s Mosque.',
      family: 'We planned 2 spots per day with buffer time. Many sites have strollers-friendly paths; carry water, hats and snacks.',
      rentCar: 'Driving is on the right; speed cameras are everywhere. Non-Muslims cannot drive into Makkah. Fuel is cheap and petrol stations are frequent on highways.',
      taxi: 'Uber and Careem work in all major cities. Agree the fare before using a street taxi outside the apps.',
      noCar: 'Book SAR / Haramain train tickets a few days ahead on weekends and holidays. SAPTCO buses reach most towns.',
      prayer: 'Shops and attractions pause briefly at prayer times; plan meals and museum visits around them.',
      weather: 'October – March is the best season. In summer, visit outdoor spots early morning or after sunset.'
    }
  },
  footer: { useful: 'Useful links', more: 'More', follow: 'Follow us', followText: 'Short videos and full stories about the places in this guide.',
    about: 'GoSpotGuide is an independent travel guide. Content is for planning purposes; always check official sources.',
    made: 'Built with care for travellers.', onSocial: 'GoSpotGuide on {label}'
  },
  about: {
    pageTitle: 'About — GoSpotGuide',
    title: 'About GoSpotGuide',
    eyebrow: 'An independent travel guide project',
    subtitle: 'Deep, honest, spot-by-spot travel information — built to help travellers plan with confidence.',
    missionTitle: 'Our mission',
    mission: 'GoSpotGuide exists to give travellers the depth that most tourism sites skip: not just a name and a photo, but the history, religious significance, how to actually get there, opening hours, ticket details and practical tips for every single spot — including smaller, less-documented destinations that rarely get this level of attention.',
    approachTitle: 'How we work',
    approach: [
      'Every spot is cross-checked against multiple sources (heritage authorities, news coverage, official tourism sites, Wikipedia, and verified visitor-submitted locations) before it is added.',
      'We never invent facts, coordinates or history. When a detail is uncertain or sourcing is thin, the page says so plainly — marked for a visitor to confirm locally — rather than presenting a guess as fact.',
      'Photos are either openly licensed (Wikimedia Commons, Flickr, KartaView, iNaturalist, the Library of Congress and other open collections, plus NASA, Copernicus Sentinel and Satellogic EarthView satellite views, with full attribution and a link to the source) or contributed directly by travellers who have visited the spot.',
      'The site is under continuous expansion — new spots, corrected locations and fresh photos are added as they are verified.'
    ],
    scopeTitle: 'What\'s covered today',
    scope: 'Saudi Arabia (all 13 provinces and their governorates), Türkiye and the United Arab Emirates, with an interactive Trip Planner for building a visa-aware itinerary. More countries are planned.',
    contactTitle: 'Get in touch',
    contact: 'This is an independent, community-built project. If you have a correction, a location to verify, or your own photos to contribute, you can reach us by email at contact@gospotguide.com.',
    contactCta: 'Contact us'
  },
  legal: {
    eyebrow: 'Legal',
    privacy: {
      title: 'Privacy Policy',
      updated: 'Last updated: 15 December 2026',
      intro: 'This policy explains what information GoSpotGuide collects when you visit the site and how it is used.',
      sections: [
        ['Information we collect', [
          'GoSpotGuide does not require an account and does not collect names, addresses or payment details directly. We use Google Analytics to understand, in aggregate, which pages are visited, which country/device/browser visitors use, and how long pages take to load. This is standard, anonymized web analytics — it is not used to identify you personally.',
          'If you use the "Save spot" / Trip Planner features, your saved spots and plan choices are stored only in your own browser (localStorage) and are never sent to our servers.'
        ]],
        ['Cookies', [
          'Google Analytics sets cookies to distinguish repeat visits. You can block or delete these at any time from your browser settings without affecting your ability to use the site.'
        ]],
        ['Third-party links', [
          'Spot pages link out to official ticketing sites, Google Maps, and affiliate partners (tour and hotel booking services — see our Affiliate Disclosure). Once you click through, that third party\'s own privacy policy applies, not this one.'
        ]],
        ['Your choices', [
          'You can browse GoSpotGuide anonymously, with cookies disabled, and with JavaScript-based analytics blocked (e.g. via a browser extension) with no loss of core functionality.'
        ]],
        ['Contact', [
          'Questions about this policy can be sent via the Contact Us page.'
        ]]
      ]
    },
    terms: {
      title: 'Terms of Service',
      updated: 'Last updated: 15 December 2026',
      intro: 'By using GoSpotGuide, you agree to the following terms.',
      sections: [
        ['Informational use only', [
          'GoSpotGuide is an independent travel information resource. Opening hours, ticket prices, entry requirements and site conditions change over time and without notice — always confirm critical details (especially visa/entry rules, religious-access restrictions, and whether a site is temporarily closed) with an official source before you travel.',
          'We work to keep information accurate and clearly mark anything uncertain, but we make no warranty, express or implied, that any page is complete, current or error-free.'
        ]],
        ['No liability', [
          'GoSpotGuide, its operator and contributors are not liable for any loss, cost, missed booking, travel disruption or other damage arising from reliance on information found on this site.'
        ]],
        ['Third-party bookings', [
          'Ticket links, tour bookings and hotel searches on this site may lead to third-party providers (see our Affiliate Disclosure). Any booking, payment or dispute is strictly between you and that provider — GoSpotGuide is not a party to that transaction.'
        ]],
        ['Content and intellectual property', [
          'Site text, design and original photography are © GoSpotGuide unless marked otherwise. Photos from Wikimedia Commons and other open collections are used under their respective open licenses with attribution. Satellite views contain modified Copernicus Sentinel data or Satellogic EarthView imagery (CC BY 4.0), as credited under each picture; NASA images are in the public domain and imply no endorsement. Do not reproduce site text wholesale without permission.'
        ]],
        ['Changes', [
          'These terms may be updated as the site grows; continued use after a change means you accept the updated terms.'
        ]]
      ]
    },
    affiliate: {
      title: 'Affiliate Disclosure',
      updated: 'Last updated: 15 December 2026',
      intro: 'GoSpotGuide is reader-supported. This page explains how that works.',
      sections: [
        ['What this means', [
          'Some links on spot pages — including "Book Guided Tour & Tickets" and "Find Hotels Nearby" buttons, and some official ticket links — are affiliate links. If you book through one of these links, GoSpotGuide may earn a small commission, at no extra cost to you. The price you pay is the same whether or not you use our link.'
        ]],
        ['Why we do this', [
          'This helps fund the research, travel and verification work that keeps every spot\'s information accurate and in depth, without putting the site behind a paywall or relying on intrusive ads.'
        ]],
        ['Editorial independence', [
          'Affiliate relationships never determine which spots we cover or how we describe them. A spot with no affiliate link gets exactly the same depth of research as one that has one.'
        ]]
      ]
    },
    contact: {
      title: 'Contact Us',
      intro: 'Have a correction, a question, a partnership idea, or your own photos to contribute? We would like to hear from you.',
      sections: [
        ['Email', [
          'contact@gospotguide.com'
        ]],
        ['What to include', [
          'For a correction: the page URL and what is wrong.',
          'For a photo contribution: the spot name and whether you took the photo yourself (we credit all contributors).',
          'For partnerships or press: a short note on who you are and what you have in mind.'
        ]]
      ]
    }
  }
};
