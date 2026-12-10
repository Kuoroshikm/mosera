/**
 * Centralized Whitelabel Configuration (ES Module)
 * Shared directly by both React Frontend (/client) and Express Backend (/server).
 */

export const appConfig = {
  brand: {
    name: 'Classical Art Museum',
    shortName: 'CAM',
    tagline: 'Preserving history, celebrating timeless beauty.',
    foundedYear: 1894,
    city: 'Florence Wing & Grand Atrium',
    address: '140 Galleria Boulevard, Cultural District',
    email: 'curatorial@classicalartmuseum.org',
    phone: '+1 (555) 284-1894',
    copyright: 'Classical Art Museum. All archival rights reserved.',
  },

  theme: {
    colors: {
      primaryGold: '#CA8A04',
      goldHover: '#DAA520',
      goldActive: '#B8780A',
      secondaryRed: '#991B1B',
      tertiaryPurple: '#581C87',
      background: '#1A0F0A',
      surfaceDefault: '#2C1A10',
      surfaceElevated: '#3D2517',
      borderDefault: '#5C3D2E',
      borderSubtle: '#3D2517',
      textPrimary: '#F5E6D3',
      textMuted: '#BFA98A',
      success: '#22C55E',
      warning: '#CA8A04',
      error: '#991B1B',
      info: '#581C87',
    },
    typography: {
      headlineFont: 'Cinzel',
      bodyFont: 'Spectral',
      monoFont: 'Fira Code',
    },
    spacing: {
      baseUnitPx: 8,
      radiusButton: '4px',
      radiusModal: '6px',
      radiusTag: '2px',
    },
  },

  navigation: {
    topBarLinks: [
      { id: 'about', label: 'About Us' },
      { id: 'exhibitions', label: 'Exhibitions' },
      { id: 'collections', label: 'Collections' },
      { id: 'artists', label: 'Artist' },
      { id: 'contact', label: 'Contact' },
    ],
    primaryAction: {
      id: 'visit',
      label: 'Visit Us',
    },
    sitemap: [
      {
        id: 'about',
        label: 'About Us',
        subSections: ['Our Story', 'History', 'Vision & Mission'],
      },
      {
        id: 'exhibitions',
        label: 'Exhibitions',
        subSections: ['Current Exhibitions', 'Upcoming Exhibitions', 'Past Exhibitions'],
      },
      {
        id: 'collections',
        label: 'Collections',
        subSections: ['Greek Art', 'Roman Art', 'Renaissance Art'],
      },
      {
        id: 'visit',
        label: 'Visit Us',
        subSections: ['Opening Hours', 'Ticket Prices', 'Location & Directions'],
      },
      {
        id: 'contact',
        label: 'Contact',
        subSections: ['Contact Information'],
      },
      {
        id: 'artists',
        label: 'Artist',
        subSections: ['Artist Directory', 'Artist Biography', 'Artist Artwork'],
      },
    ],
  },

  hero: {
    eyebrow: 'Permanent Collection & Seasonal Galleries',
    headline: 'Classical Art Museum',
    subheadline:
      'Preserving history, celebrating timeless beauty across Greek, Roman, Renaissance, and Baroque halls.',
    primaryCtaLabel: 'Explore Exhibition',
    secondaryCtaLabel: 'About Museum',
    image: '/assets/aistudio/hero_header_image_dc543d35.jpg',
    imageAlt: 'Grand Salon Gallery wall with gilded frames inside the Classical Art Museum',
    caption: 'Fig. 1 — East Rotunda Salon Installation, Permanent Collection',
  },

  aboutDialog: {
    title: 'About Classical Art Museum',
    statement:
      'Classical Art Museum is a space dedicated to preserving and showcasing the timeless beauty of classical art. Featuring masterpieces from Greek, Roman, Renaissance, and Baroque periods, our museum connects art, history, and culture through simplicity and elegance.',
    tagline: 'Preserving history, celebrating timeless beauty.',
    introSectionTitle: 'Museum Introduction',
    introImage: '/assets/aistudio/renaissance_art_artist_e3f63d34.jpg',
    introImageAlt: 'Self-Portrait at the Easel by Renaissance master Sofonisba Anguissola',
    introImageCaption: 'Fig. 2 — Renaissance Portraiture Study, North Gallery',
    ourStory: {
      title: 'Our Story',
      lead: 'Founded in 1894 as a civic sanctuary for antiquity and humanist craft, the Classical Art Museum curates works that trace the lineage of Western visual form.',
      paragraphs: [
        'From Attic amphorae painted in fired slip to luminous Renaissance panels and dramatic Baroque canvases, every gallery room is composed to invite quiet contemplation without distraction.',
        'Our curatorial mandate pairs rigorous provenance conservation with accessible public scholarship, ensuring future generations encounter classical works in warm, faithful light.',
      ],
    },
    history: {
      title: 'History',
      milestones: [
        {
          year: '1894',
          title: 'Foundation of the Grand Rotunda',
          detail: 'Opened with forty-two Mediterranean antiquities and civic patron bequests.',
        },
        {
          year: '1938',
          title: 'Pompeian & Roman Fresco Wing',
          detail: 'Added climate-stabilized plaster conservation vaults and dedicated Roman halls.',
        },
        {
          year: '1976',
          title: 'Renaissance & Baroque Expansion',
          detail: 'Established the gilded salon wing housing Italian tempera and portrait masterpieces.',
        },
        {
          year: '2026',
          title: 'Archival Digital Monograph Initiative',
          detail: 'Unified public catalog access with provenance documentation across all collections.',
        },
      ],
    },
    visionMission: {
      title: 'Vision & Mission',
      vision:
        'To serve as an enduring bridge between ancient craftsmanship and contemporary reflection through clarity, restraint, and scholarly stewardship.',
      missionPoints: [
        'Preserve delicate classical ceramics, frescoes, and tempera panels under archival standards.',
        'Present exhibitions that illuminate cross-cultural dialogue from Athens and Rome to Florence.',
        'Offer open educational fellowships, restorative symposia, and welcoming gallery access.',
      ],
    },
  },

  featuredExhibitions: {
    sectionTitle: 'Featured Exhibitions',
    primary: {
      id: 'ex-renaissance-rebirth',
      title: 'Myth & Humanism: The Florentine Renaissance',
      status: 'current',
      period: 'Renaissance Art',
      dates: 'October 14, 2026 — March 28, 2027',
      galleryRoom: 'Gallery IV · Grand Medici Hall',
      summary:
        'An intimate examination of allegory, tempera luminosity, and proportion in early Italian Renaissance painting.',
      description:
        'Bringing together landmark mythological panels and artist studio portraits, this exhibition traces how Florentine masters revived classical antiquity through poetic harmony, botanical precision, and balanced perspective.',
      image: '/assets/aistudio/renaissance_art_6291ce07.jpg',
      imageAlt: 'The Birth of Venus Renaissance painting displayed in Featured Exhibitions',
      linkedArtworkId: 'art-renaissance-venus',
    },
    items: [
      {
        id: 'ex-renaissance-rebirth',
        title: 'Myth & Humanism: The Florentine Renaissance',
        status: 'current',
        period: 'Renaissance Art',
        dates: 'Oct 14, 2026 — Mar 28, 2027',
        galleryRoom: 'Gallery IV · Grand Medici Hall',
        summary:
          'Allegory, tempera luminosity, and humanist proportion anchored by iconic Renaissance panel painting.',
        image: '/assets/aistudio/renaissance_art_6291ce07.jpg',
        imageAlt: 'The Birth of Venus Renaissance painting',
        linkedArtworkId: 'art-renaissance-venus',
      },
      {
        id: 'ex-atelier-portraits',
        title: 'Women of the Renaissance Atelier',
        status: 'current',
        period: 'Renaissance Art',
        dates: 'Nov 02, 2026 — Apr 19, 2027',
        galleryRoom: 'Gallery III · Portrait Cabinet',
        summary:
          'Examining self-fashioning, studio tools, and devotional commissions in sixteenth-century Northern Italy.',
        image: '/assets/aistudio/renaissance_art_artist_e3f63d34.jpg',
        imageAlt: 'Renaissance artist painting at an easel',
        linkedArtworkId: 'art-renaissance-artist',
      },
      {
        id: 'ex-greek-hoplite',
        title: 'Bronze, Slip & Myth: Archaic Greek Vase Painting',
        status: 'upcoming',
        period: 'Greek Art',
        dates: 'Jan 18, 2027 — Jun 12, 2027',
        galleryRoom: 'Gallery I · Hellenic Wing',
        summary:
          'Exploring narrative heroics, geometric key borders, and black-figure firing mastery in Attica.',
        image: '/assets/aistudio/greek_art_picture_931afe9e.jpg',
        imageAlt: 'Greek black-figure pottery depiction of hoplite warriors',
        linkedArtworkId: 'art-greek-warriors',
      },
      {
        id: 'ex-pompeii-walls',
        title: 'Pigment Beneath Ash: Roman Frescoes of Campania',
        status: 'upcoming',
        period: 'Roman Art',
        dates: 'Feb 09, 2027 — Jul 30, 2027',
        galleryRoom: 'Gallery II · Imperial Atrium',
        summary:
          'Restored domestic wall paintings illuminating divine myth, architectural illusionism, and mineral pigments.',
        image: '/assets/aistudio/roman_art_picture_2244dbbb.jpg',
        imageAlt: 'Roman Pompeian fresco of mythological figures',
        linkedArtworkId: 'art-roman-fresco',
      },
      {
        id: 'ex-baroque-chiaroscuro',
        title: 'Light & Shadow in the Grand Salon',
        status: 'past',
        period: 'Baroque & Salon',
        dates: 'Mar 04, 2026 — Sep 21, 2026',
        galleryRoom: 'East Rotunda · Salon Wall',
        summary:
          'A retrospective of gilded salon hanging traditions, dramatic chiaroscuro portraits, and maritime oils.',
        image: '/assets/aistudio/hero_header_image_dc543d35.jpg',
        imageAlt: 'Salon wall installation with gilded framed paintings',
        linkedArtworkId: 'art-salon-rotunda',
      },
    ],
  },

  upcomingEvents: {
    sectionTitle: 'Upcoming Event',
    items: [
      {
        id: 'evt-greek-symposium',
        title: 'Hellenic Black-Figure Symposium',
        date: 'January 24, 2027 · 14:00',
        location: 'Gallery I · Hellenic Wing',
        period: 'Greek Art',
        summary:
          'Curatorial lecture and kiln demonstration examining Attic iron-rich slip and incised warrior motifs.',
        image: '/assets/aistudio/greek_art_picture_931afe9e.jpg',
        imageAlt: 'Greek black-figure warriors frieze',
        linkedArtworkId: 'art-greek-warriors',
      },
      {
        id: 'evt-roman-fresco-evening',
        title: 'Pompeian Fresco Conservation Evening',
        date: 'February 12, 2027 · 18:30',
        location: 'Gallery II · Imperial Atrium',
        period: 'Roman Art',
        summary:
          'After-hours guided viewing detailing buon fresco lime plaster layering and Egyptian blue pigment analysis.',
        image: '/assets/aistudio/roman_art_picture_2244dbbb.jpg',
        imageAlt: 'Roman fresco conservation showcase',
        linkedArtworkId: 'art-roman-fresco',
      },
    ],
  },

  collections: {
    categories: ['All', 'Greek Art', 'Roman Art', 'Renaissance Art'],
    items: [
      {
        id: 'art-greek-warriors',
        accessionNumber: 'ACC. 1894.01.08',
        title: 'Hoplite Duel & Gorgon Shield Frieze',
        artistId: 'artist-exekias-tradition',
        artistName: 'Attic Black-Figure Master (Exekias Circle)',
        year: 'c. 530 BCE',
        period: 'Greek Art',
        medium: 'Terracotta with iron-rich black slip and incised detail',
        dimensions: '44.5 × 68.0 cm (unrolled vessel register)',
        galleryRoom: 'Gallery I · Hellenic Wing',
        provenance: 'Excavated Attica, 1882; Founding Bequest of 1894',
        image: '/assets/aistudio/greek_art_picture_931afe9e.jpg',
        imageAlt: 'Greek black-figure pottery frieze showing four hoplite warriors with spears and gorgon shield',
        description:
          'Framed by an upper meander key band and lotus-bud lower register, four Corinthian-helmeted hoplites converge around a central Gorgoneion shield emblem with crisp incised musculature.',
      },
      {
        id: 'art-roman-fresco',
        accessionNumber: 'ACC. 1938.04.12',
        title: 'Mythological Assembly of the House of the Vettii Tradition',
        artistId: 'artist-pompeian-master',
        artistName: 'Imperial Campanian Workshop',
        year: 'c. 62–79 CE',
        period: 'Roman Art',
        medium: 'Buon fresco mineral pigment on lime plaster',
        dimensions: '148.0 × 136.0 cm',
        galleryRoom: 'Gallery II · Imperial Atrium',
        provenance: 'Campania Archaeological Transfer, 1938',
        image: '/assets/aistudio/roman_art_picture_2244dbbb.jpg',
        imageAlt: 'Roman wall fresco depicting mythological figures in rich ochre, cinnabar, and cerulean pigments',
        description:
          'Executed in luminous Campanian Fourth Style mineral pigments, the composition balances heroic nudity, enthroned nobility, and cerulean architectural recession.',
      },
      {
        id: 'art-renaissance-venus',
        accessionNumber: 'ACC. 1976.02.01',
        title: 'The Birth of Venus (Archival Study Edition)',
        artistId: 'artist-botticelli',
        artistName: 'Sandro Botticelli (Workshop & School)',
        year: 'c. 1485',
        period: 'Renaissance Art',
        medium: 'Tempera on fine woven canvas',
        dimensions: '172.5 × 278.5 cm',
        galleryRoom: 'Gallery IV · Grand Medici Hall',
        provenance: 'Medici Villa Provenance Study; Acquired 1976',
        image: '/assets/aistudio/renaissance_art_6291ce07.jpg',
        imageAlt: 'Renaissance tempera painting of Venus arriving upon a scalloped shell flanked by Zephyr and Hora',
        description:
          'Floating shoreward upon a golden-rimmed shell, Venus embodies Florentine Neoplatonic grace, framed between Zephyr’s wind-swept drapery and the floral brocade cloak offered by Spring.',
      },
      {
        id: 'art-renaissance-artist',
        accessionNumber: 'ACC. 1978.09.04',
        title: 'Self-Portrait at the Easel',
        artistId: 'artist-anguissola',
        artistName: 'Sofonisba Anguissola',
        year: 'c. 1556',
        period: 'Renaissance Art',
        medium: 'Oil on canvas',
        dimensions: '66.0 × 57.0 cm',
        galleryRoom: 'Gallery III · Portrait Cabinet',
        provenance: 'Cremona Noble Collection; Museum Acquisition 1978',
        image: '/assets/aistudio/renaissance_art_artist_e3f63d34.jpg',
        imageAlt: 'Renaissance oil painting showing Sofonisba Anguissola holding brush and palette before a devotional canvas',
        description:
          'Looking directly toward the viewer while painting a tender Madonna and Child, Anguissola asserts both technical mastery of the brush and intellectual nobility within the Renaissance studio.',
      },
      {
        id: 'art-salon-rotunda',
        accessionNumber: 'ACC. 1902.11.19',
        title: 'East Rotunda Gilded Salon Ensemble',
        artistId: 'artist-botticelli',
        artistName: 'Nineteenth-Century & Classical Curatorial Ensemble',
        year: '1880–1912',
        period: 'Renaissance Art',
        medium: 'Oil on canvas in carved giltwood frames',
        dimensions: 'Full Wall Installation · 420.0 × 310.0 cm',
        galleryRoom: 'East Rotunda · Salon Wall',
        provenance: 'Permanent Institutional Collection',
        image: '/assets/aistudio/hero_header_image_dc543d35.jpg',
        imageAlt: 'Warm burgundy museum wall hung salon-style with gilded framed classical portraits and landscapes',
        description:
          'Installed in classical tier-hung salon fashion against deep terracotta plaster, pairing full-length portraiture, coastal studies, and relief medallions.',
      },
    ],
  },

  artists: [
    {
      id: 'artist-anguissola',
      name: 'Sofonisba Anguissola',
      lifespan: 'c. 1532 – 1625',
      origin: 'Cremona, Italy',
      period: 'Renaissance Art',
      specialty: 'Court Portraiture & Self-Portraiture',
      portraitImage: '/assets/aistudio/renaissance_art_artist_e3f63d34.jpg',
      biography:
        'Trained in Cremona under Bernardino Campi, Sofonisba Anguissola achieved international renown as court painter to Queen Elisabeth of Valois in Madrid. Her intimate self-portraits revolutionized the depiction of the Renaissance artist as a contemplative, autonomous intellectual.',
      featuredWorkIds: ['art-renaissance-artist'],
    },
    {
      id: 'artist-botticelli',
      name: 'Sandro Botticelli',
      lifespan: 'c. 1445 – 1510',
      origin: 'Florence, Italy',
      period: 'Renaissance Art',
      specialty: 'Mythological Tempera & Humanist Allegory',
      portraitImage: '/assets/aistudio/renaissance_art_6291ce07.jpg',
      biography:
        'A central figure of the Florentine Golden Age under Medici patronage, Alessandro di Mariano di Vanni Filipepi—known as Botticelli—synthesized linear grace, classical mythology, and luminous tempera surfaces.',
      featuredWorkIds: ['art-renaissance-venus', 'art-salon-rotunda'],
    },
    {
      id: 'artist-exekias-tradition',
      name: 'Attic Black-Figure Master',
      lifespan: 'Active c. 550 – 525 BCE',
      origin: 'Athens, Attica',
      period: 'Greek Art',
      specialty: 'Black-Figure Amphorae & Heroic Friezes',
      portraitImage: '/assets/aistudio/greek_art_picture_931afe9e.jpg',
      biography:
        'Working in the Kerameikos potters’ quarter of Athens, masters of the Exekias tradition elevated black-figure ceramic painting through razor-fine incision lines, balanced heraldic duels, and dramatic stillness.',
      featuredWorkIds: ['art-greek-warriors'],
    },
    {
      id: 'artist-pompeian-master',
      name: 'Imperial Campanian Workshop',
      lifespan: 'Active 1st Century CE',
      origin: 'Pompeii & Campania',
      period: 'Roman Art',
      specialty: 'Fourth Style Mythological Wall Frescoes',
      portraitImage: '/assets/aistudio/roman_art_picture_2244dbbb.jpg',
      biography:
        'Roman fresco workshops combined Hellenistic narrative drama with vibrant mineral pigments applied directly onto wet lime plaster, transforming domestic peristyles into theatrical portals of myth.',
      featuredWorkIds: ['art-roman-fresco'],
    },
  ],

  visit: {
    utilityRibbon:
      'Open Tuesday–Sunday 10:00–18:00 · Friday Late Hours until 21:00 · 140 Galleria Boulevard',
    openingHours: [
      { days: 'Tuesday – Thursday', hours: '10:00 – 18:00', note: 'Last entry 17:15' },
      { days: 'Friday (Evening Salon)', hours: '10:00 – 21:00', note: 'Curatorial talks at 18:30' },
      { days: 'Saturday – Sunday', hours: '09:30 – 18:30', note: 'Guided tours every hour' },
      { days: 'Monday', hours: 'Closed', note: 'Conservation & archival maintenance' },
    ],
    ticketPrices: [
      { id: 'general', label: 'General Admission', price: 18, currency: 'USD', detail: 'Permanent galleries & featured exhibition' },
      { id: 'student', label: 'Student & Scholar', price: 10, currency: 'USD', detail: 'Valid academic identification' },
      { id: 'senior', label: 'Senior (65+)', price: 12, currency: 'USD', detail: 'Includes audio monograph guide' },
      { id: 'patron', label: 'Patron All-Access Pass', price: 32, currency: 'USD', detail: 'Includes evening salon & catalog booklet' },
    ],
    timeSlots: ['10:00 AM', '12:00 PM', '02:30 PM', '04:30 PM'],
    locationDirections: {
      address: '140 Galleria Boulevard, Cultural District',
      transit: 'Metro Line B to Academy Station (3-minute walk north through Monument Square).',
      parking: 'Underground Museum Garage accessible via East Promenade Lane.',
      accessibility: 'Step-free elevator access to all four gallery wings, tactile relief stations, and wheelchair loans at the Atrium Desk.',
    },
  },

  contact: {
    intro:
      'Reach our curatorial desk, archival library, or visitor services team for private study appointments, press inquiries, and group tours.',
    departments: [
      { name: 'Visitor Services & Tickets', email: 'tickets@classicalartmuseum.org', hours: 'Tue–Sun, 09:30–17:30' },
      { name: 'Curatorial & Provenance Archive', email: 'curatorial@classicalartmuseum.org', hours: 'Tue–Fri, 10:00–16:00' },
      { name: 'Academic Fellowships & Tours', email: 'education@classicalartmuseum.org', hours: 'Mon–Fri, 09:00–17:00' },
    ],
  },

  validation: {
    maxTicketsPerBooking: 10,
    minMessageLength: 10,
  },

  api: {
    baseUrl: '/api',
    endpoints: {
      config: '/api/config',
      catalog: '/api/catalog',
      reservations: '/api/reservations',
      contact: '/api/contact',
    },
  },
};

export default appConfig;
