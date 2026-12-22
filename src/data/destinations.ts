import type { Destination } from "@/types/travel";

export const DESTINATIONS: Destination[] = [
  {
    id: "dest-jaipur",
    slug: "jaipur-pink-city",
    name: "Jaipur",
    state: "Rajasthan",
    region: "rajasthan",
    regionLabel: "Rajasthan",
    tagline: "Rose-terracotta palaces, astronomical marvels & living craft bazaars",
    summary:
      "The royal capital of Rajasthan opens the Golden Triangle with Amber Fort, Hawa Mahal, block-print ateliers, and intimate heritage havelis.",
    description:
      "Jaipur balances regal Rajput architecture with warm everyday life. Wake early to see Hawa Mahal catch first rose light before heading uphill to Amber Fort's mirrored halls. Afternoons unfold slowly among hand-block printers in Bagru, gemstone cutters in the walled city, and lantern-lit courtyards overlooking the Aravalli hills.",
    image: "/images/dest-golden-triangle.jpg",
    gallery: [
      "/images/dest-golden-triangle.jpg",
      "/images/dest-rajasthan.jpg",
      "/images/about-hospitality.jpg",
    ],
    bestTime: "October to March",
    idealDuration: "2 – 3 Nights",
    nearestHub: "Jaipur International Airport (JAI)",
    themes: ["Heritage & Palaces", "Golden Triangle", "Tribal & Craft Trails"],
    highlights: [
      "Private sunrise walk around Hawa Mahal and Johari Bazaar",
      "Amber Fort courtyard tour with historian guide",
      "Jantar Mantar astronomical observatory & City Palace museums",
      "Hands-on natural dye & block-printing workshop with master artisans",
    ],
    experiences: [
      {
        title: "Old City Dawn Walk",
        detail: "Explore flower markets, temple bells, and quiet stepwells before the city wakes.",
      },
      {
        title: "Jawai Leopard Detour",
        detail: "Pair Jaipur with dramatic granite hills and conservation-led leopard tracking.",
      },
    ],
    travelTip:
      "Plan Amber Fort for 8:00 AM to enjoy crisp morning light and serene courtyards without midday warmth.",
    recommendedVehicleSlug: "toyota-innova-crysta",
    featured: true,
  },
  {
    id: "dest-udaipur",
    slug: "udaipur-city-of-lakes",
    name: "Udaipur",
    state: "Rajasthan",
    region: "rajasthan",
    regionLabel: "Rajasthan",
    tagline: "Marble palaces mirrored across tranquil lakes and dusk-lit ghats",
    summary:
      "India's most romantic lakeside sanctuary, famed for Lake Pichola, sprawling City Palace galleries, miniature painting studios, and hillside sunsets.",
    description:
      "Tucked inside the southern Aravalli range, Udaipur moves at a noticeably gentler tempo than Rajasthan's larger capitals. Private wooden boats glide across Lake Pichola past ivory pavilions, while winding whitewashed lanes reveal rooftop dining terraces, quiet temples, and multi-generational families practicing miniature brushwork.",
    image: "/images/dest-rajasthan.jpg",
    gallery: ["/images/dest-rajasthan.jpg", "/images/about-hospitality.jpg", "/images/journal-heritage.jpg"],
    bestTime: "September to March",
    idealDuration: "2 – 3 Nights",
    nearestHub: "Maharana Pratap Airport, Udaipur (UDR)",
    themes: ["Heritage & Palaces", "Wellness & Slow Travel"],
    highlights: [
      "Private sunset boat cruise on Lake Pichola",
      "Curated visit to City Palace & Crystal Gallery",
      "Day excursion to Kumbhalgarh Fort & Ranakpur marble temples",
      "Evening folk performance inside a restored lakeside haveli",
    ],
    experiences: [
      {
        title: "Countryside Aravalli Drive",
        detail: "Wind past terraced mustard fields, ancient stepwells, and quiet rural hamlets.",
      },
      {
        title: "Miniature Art Session",
        detail: "Sit beside a heritage artist learning squirrel-hair brushwork and mineral pigments.",
      },
    ],
    travelTip:
      "Stay along the western shore of Lake Pichola for calm morning reflections and easy boat access.",
    recommendedVehicleSlug: "toyota-innova-crysta",
    featured: true,
  },
  {
    id: "dest-agra",
    slug: "agra-taj-mahal",
    name: "Agra & Taj Mahal",
    state: "Uttar Pradesh",
    region: "north-india",
    regionLabel: "North India",
    tagline: "Eternal white marble poetry beside the quiet dawn waters of the Yamuna",
    summary:
      "Home to the Taj Mahal, monumental Agra Fort, and deserted Mughal capital Fatehpur Sikri — best experienced with unhurried sunrise pacing.",
    description:
      "Seeing the Taj Mahal emerge through soft amber morning mist remains one of the world's moving travel moments. With a seasoned local historian and private chauffeur, you can experience both the iconic dawn silhouette and Agra's quieter treasures — including the delicate inlay work of Itimad-ud-Daulah and Mehtab Bagh river views at twilight.",
    image: "/images/hero-india.jpg",
    gallery: ["/images/hero-india.jpg", "/images/dest-golden-triangle.jpg"],
    bestTime: "October to March",
    idealDuration: "1 – 2 Nights",
    nearestHub: "New Delhi Airport (DEL) — 3.5 hrs via expressway",
    themes: ["Golden Triangle", "Heritage & Palaces"],
    highlights: [
      "Sunrise entry to the Taj Mahal with historian storyteller",
      "Agra Fort royal pavilions overlooking the river bend",
      "Ghost citadel of Fatehpur Sikri en route to Jaipur",
      "Traditional marble pietra dura inlay demonstration",
    ],
    experiences: [
      {
        title: "Sunset from Mehtab Bagh",
        detail: "Watch soft rose light turn the Taj Mahal ivory from across the Yamuna riverbanks.",
      },
      {
        title: "Chambal River Safari Add-on",
        detail: "Track gharials and migratory birds on a peaceful morning boat ride.",
      },
    ],
    travelTip:
      "Remember that the Taj Mahal stays closed on Fridays; plan your Golden Triangle sequence accordingly.",
    recommendedVehicleSlug: "executive-sedan",
    featured: true,
  },
  {
    id: "dest-varanasi",
    slug: "varanasi-sacred-ghats",
    name: "Varanasi",
    state: "Uttar Pradesh",
    region: "north-india",
    regionLabel: "North India",
    tagline: "Timeless riverside rituals, silk weaving lanes, and glowing evening aarti",
    summary:
      "One of the world's oldest continuously living cities, where brass lamps, classical ragas, and dawn boat drifts reveal India's spiritual heart.",
    description:
      "Varanasi unfolds in layers of sound, incense, and reflection. Drift silently along eighty-four sandstone ghats as saffron light touches ancient shrines at daybreak, explore nearby Sarnath where the Buddha delivered his first sermon, and witness Banarasi silk weavers working handlooms unchanged for centuries.",
    image: "/images/dest-varanasi.jpg",
    gallery: ["/images/dest-varanasi.jpg", "/images/hero-india.jpg"],
    bestTime: "October to March",
    idealDuration: "2 – 3 Nights",
    nearestHub: "Lal Bahadur Shastri Airport, Varanasi (VNS)",
    themes: ["Spiritual & Cultural", "Heritage & Palaces"],
    highlights: [
      "Private sunrise wooden boat ride along the historic ghats",
      "Evening Ganga Aarti viewed calmly from the water",
      "Guided excursion to Sarnath Buddhist stupas & museum",
      "Silk-weaving heritage studio visit in the old quarter",
    ],
    experiences: [
      {
        title: "Morning Classical Music Walk",
        detail: "Meet local musicians practicing morning ragas in serene courtyard schools.",
      },
      {
        title: "Kashi Culinary Tasting",
        detail: "Sample trusted seasonal sweets and spiced tea on a curated hygienic walk.",
      },
    ],
    travelTip:
      "Booking a riverside heritage stay transforms Varanasi — step directly onto morning boats without city traffic.",
    recommendedVehicleSlug: "toyota-innova-crysta",
    featured: true,
  },
  {
    id: "dest-kerala",
    slug: "kerala-backwaters-munnar",
    name: "Kerala Backwaters",
    state: "Kerala",
    region: "south-india",
    regionLabel: "South India",
    tagline: "Emerald palm lagoons, misty spice hills, and restorative coastal calm",
    summary:
      "Cruise serene Alleppey waterways on a private teakwood houseboat, breathe cardamom air in Munnar, and wander historic Fort Kochi.",
    description:
      "Kerala earns its poetic nickname through contrast and calm. Begin amid the Portuguese-era art cafes and Chinese fishing nets of Fort Kochi, ascend into velvet emerald tea gardens in the Western Ghats, and conclude gliding silently down narrow palm-shaded canals aboard a fully crewed luxury kettuvallam.",
    image: "/images/dest-kerala.jpg",
    gallery: ["/images/dest-kerala.jpg", "/images/dest-goa.jpg"],
    bestTime: "September to March",
    idealDuration: "4 – 7 Nights",
    nearestHub: "Cochin International Airport (COK)",
    themes: ["Backwaters & Coastal", "Wellness & Slow Travel"],
    highlights: [
      "Private overnight luxury houseboat across Alleppey canals",
      "Heritage spice plantation walk in Thekkady or Munnar",
      "Sunset Kathakali dance & Fort Kochi gallery trail",
      "Tailored Ayurvedic rejuvenation stays by tranquil lagoons",
    ],
    experiences: [
      {
        title: "Morning Canoe Village Loop",
        detail: "Slip into quiet side waterways inaccessible to larger boats to see daily village life.",
      },
      {
        title: "Home-Hosted Syrian Christian Lunch",
        detail: "Learn coastal spice layering inside a heritage family bungalow.",
      },
    ],
    travelTip:
      "Choose a 1-night houseboat stay paired with a boutique lakeside resort on Vembanad for the best balance.",
    recommendedVehicleSlug: "toyota-innova-crysta",
    featured: true,
  },
  {
    id: "dest-ladakh",
    slug: "ladakh-himalayas",
    name: "Ladakh",
    state: "Ladakh UT",
    region: "himalayas",
    regionLabel: "Himalayas & Ladakh",
    tagline: "Cobalt glacial lakes, sunlit mountain deserts & timeless cliff monasteries",
    summary:
      "A high-altitude journey through Leh, Nubra Valley, and Pangong Lake designed with thoughtful acclimatisation and sturdy private SUVs.",
    description:
      "Few landscapes on Earth feel as luminous as Ladakh. Prayer flags flutter against crystalline indigo skies, centuries-old Buddhist monasteries cling to ochre cliffs, and smooth mountain passes unfold toward silver sand dunes in Nubra and the shifting turquoise expanse of Pangong Tso.",
    image: "/images/dest-ladakh.jpg",
    gallery: ["/images/dest-ladakh.jpg", "/images/dest-northeast.jpg"],
    bestTime: "May to October",
    idealDuration: "6 – 9 Nights",
    nearestHub: "Kushok Bakula Rimpochee Airport, Leh (IXL)",
    themes: ["Himalayan Expeditions", "Spiritual & Cultural"],
    highlights: [
      "Mindful acclimatisation days amid Leh's charming old lanes",
      "Dawn chanting ceremony at Thiksey Monastery",
      "Drive over Khardung La into Nubra Valley's apricot orchards",
      "Overnight luxury glamping beside tranquil Pangong Lake",
    ],
    experiences: [
      {
        title: "Village Homestay Tea",
        detail: "Share warm butter tea and apricots with Ladakhi families in Sham Valley.",
      },
      {
        title: "Dark-Sky Stargazing",
        detail: "Marvel at crystalline Milky Way skies above 14,000 feet with zero light haze.",
      },
    ],
    travelTip:
      "Always reserve two unhurried nights in Leh upon arrival so your body adapts gently before high passes.",
    recommendedVehicleSlug: "toyota-innova-crysta",
    featured: true,
  },
  {
    id: "dest-gujarat",
    slug: "gujarat-rann-of-kutch",
    name: "Rann of Kutch & Gujarat",
    state: "Gujarat",
    region: "west-india",
    regionLabel: "West India",
    tagline: "Infinite white salt flats, embroidered tribal villages & wild Asiatic lions",
    summary:
      "Explore India's richest living craft corridor across Bhuj and the Great Rann, paired with Gir National Park and carved stepwells.",
    description:
      "Gujarat rewards curious travelers with extraordinary depth and remarkably light crowds. Wander mirror-work embroidery hamlets around Banni, watch full-moon silver spread across the white salt horizon of Kutch, admire the soaring geometry of Modhera Sun Temple, and track rare Asiatic lions inside Gir.",
    image: "/images/dest-gujarat.jpg",
    gallery: ["/images/dest-gujarat.jpg", "/images/journal-heritage.jpg"],
    bestTime: "November to February",
    idealDuration: "5 – 8 Nights",
    nearestHub: "Bhuj Airport (BHJ) / Ahmedabad Airport (AMD)",
    themes: ["Tribal & Craft Trails", "Heritage & Palaces", "Wildlife & Safaris"],
    highlights: [
      "Sunset & moonlit walk across the white Great Rann of Kutch",
      "Guided meetings with Ajrakh block printers & copper bell artisans",
      "UNESCO Rani ki Vav stepwell & Modhera Sun Temple",
      "Private morning safaris inside Gir National Park",
    ],
    experiences: [
      {
        title: "Kutch Looms & Tea",
        detail: "Spend unhurried afternoons understanding heirloom textile traditions directly from makers.",
      },
      {
        title: "Heritage Palace Stay",
        detail: "Unwind inside converted princely estates in Gondal or Dasada.",
      },
    ],
    travelTip:
      "If planning around the Rann Utsav season, inquire early for boutique heritage stays away from busy hubs.",
    recommendedVehicleSlug: "force-urbania",
    featured: true,
  },
  {
    id: "dest-central-wildlife",
    slug: "central-india-tiger-parks",
    name: "Kanha & Ranthambore",
    state: "Madhya Pradesh & Rajasthan",
    region: "central-india",
    regionLabel: "Central India",
    tagline: "Misty sal forests, royal fortress lakes & India's finest tiger corridors",
    summary:
      "Conservation-first private safaris led by veteran naturalists across Kanha, Bandhavgarh, and Ranthambore national parks.",
    description:
      "India's wilderness heart beats softly at dawn beneath tall sal canopies and ancient stone fort walls. Private open-gypsy game drives pair patience with deep ecological knowledge — tracking pugmarks, alarm calls of spotted deer, vivid kingfishers, and the unforgettable silhouette of a Bengal tiger stepping into golden light.",
    image: "/images/dest-central.jpg",
    gallery: ["/images/dest-central.jpg", "/images/dest-northeast.jpg"],
    bestTime: "November to April",
    idealDuration: "4 – 7 Nights",
    nearestHub: "Jabalpur (JLR) / Nagpur (NAG) / Jaipur (JAI)",
    themes: ["Wildlife & Safaris", "Wellness & Slow Travel"],
    highlights: [
      "Private morning & afternoon open-gypsy safaris with senior naturalists",
      "Boutique eco-lodges tucked along peaceful buffer zones",
      "Photography-focused seating for telephoto equipment",
      "Seamless overland link between Kanha, Pench, and Bandhavgarh",
    ],
    experiences: [
      {
        title: "Bush Breakfast in the Sal Forest",
        detail: "Enjoy fresh warm masala chai and local fruit inside permitted morning picnic clearings.",
      },
      {
        title: "Khajuraho Extension",
        detail: "Pair tiger tracking with the sculptural sandstone temples of Khajuraho and Orchha.",
      },
    ],
    travelTip:
      "Safari permits open up to 120 days ahead — sharing your preferred dates early secures prime forest zones.",
    recommendedVehicleSlug: "toyota-innova-crysta",
    featured: true,
  },
  {
    id: "dest-northeast",
    slug: "meghalaya-northeast",
    name: "Meghalaya & Kaziranga",
    state: "Meghalaya & Assam",
    region: "northeast-india",
    regionLabel: "Northeast India",
    tagline: "Emerald cloud forests, living root bridges & rare one-horned rhinos",
    summary:
      "Step into India's most unspoiled green frontier with cascading waterfalls, crystal rivers, Khasi villages, and Assam tea bungalows.",
    description:
      "Northeast India feels refreshingly serene and wonderfully green. Begin with jeep safaris across tall elephant grass in Kaziranga National Park, then climb into the misty Khasi hills of Meghalaya — crossing hand-trained living root bridges, kayaking clear jade streams in Dawki, and staying in charming heritage estates.",
    image: "/images/dest-northeast.jpg",
    gallery: ["/images/dest-northeast.jpg", "/images/dest-ladakh.jpg"],
    bestTime: "October to April",
    idealDuration: "5 – 8 Nights",
    nearestHub: "Guwahati Airport (GAU)",
    themes: ["Wildlife & Safaris", "Himalayan Expeditions", "Tribal & Craft Trails"],
    highlights: [
      "Sunrise safari in Kaziranga for greater one-horned rhinoceros",
      "Guided hike to centuries-old living root bridges in Cherrapunji",
      "Glass-clear river drifting near Dawki & Mawlynnong village",
      "Historic British-era tea estate bungalows across Upper Assam",
    ],
    experiences: [
      {
        title: "Khasi Hearth Lunch",
        detail: "Dine on locally foraged herbs and smoked delicacies inside a hillside family home.",
      },
      {
        title: "Majuli River Island",
        detail: "Extend your trip across the Brahmaputra to visit monastery mask-makers.",
      },
    ],
    travelTip:
      "Bring light breathable rain layers even in shoulder season — Meghalaya's brief mists make the valleys glow.",
    recommendedVehicleSlug: "toyota-innova-crysta",
    featured: false,
  },
  {
    id: "dest-goa",
    slug: "south-goa-coastal-heritage",
    name: "South Goa",
    state: "Goa",
    region: "west-india",
    regionLabel: "West India",
    tagline: "Palm-lined golden coves, Indo-Portuguese villas & slow Arabian Sea sunsets",
    summary:
      "Skip the crowded strips for tranquil South Goa beaches, Fontainhas heritage architecture, spice estates, and serene coastal villas.",
    description:
      "Beyond its lively reputation lies a poetic, unhurried Goa. Pastel terracotta mansions frame bougainvillea lanes in Panjim's Latin Quarter, tranquil sandy arcs in Palolem and Agonda invite barefoot morning strolls, and lush interior estates share organic cashew, vanilla, and cinnamon traditions.",
    image: "/images/dest-goa.jpg",
    gallery: ["/images/dest-goa.jpg", "/images/dest-kerala.jpg"],
    bestTime: "November to March",
    idealDuration: "3 – 5 Nights",
    nearestHub: "Dabolim (GOI) / Mopa Airport (GOX)",
    themes: ["Backwaters & Coastal", "Wellness & Slow Travel", "Heritage & Palaces"],
    highlights: [
      "Boutique beachside villas along serene South Goa coves",
      "Architectural walking tour of Fontainhas Latin Quarter",
      "Private backwater sunset cruise past mangrove sanctuaries",
      "Curated Konkani seafood & coastal baking experiences",
    ],
    experiences: [
      {
        title: "Old Goa Baroque Trail",
        detail: "Discover UNESCO basilicas and quiet river islands at gentle morning pace.",
      },
      {
        title: "End-of-Tour Decompression",
        detail: "The ideal restful coastal finale after a rich Rajasthan or Golden Triangle circuit.",
      },
    ],
    travelTip:
      "Pair South Goa with Hampi overland for one of India's most rewarding heritage-meets-coast drives.",
    recommendedVehicleSlug: "executive-sedan",
    featured: false,
  },
  {
    id: "dest-jaisalmer-jodhpur",
    slug: "jodhpur-jaisalmer-thar",
    name: "Jodhpur & Jaisalmer",
    state: "Rajasthan",
    region: "rajasthan",
    regionLabel: "Rajasthan",
    tagline: "Indigo old-city lanes, towering Mehrangarh & golden desert fort horizons",
    summary:
      "Journey deep into western Rajasthan from the blue alleys beneath Mehrangarh Fort to the sculpted yellow sandstone dunes of Jaisalmer.",
    description:
      "Where Aravalli rock yields to the vast golden Thar, Jodhpur and Jaisalmer offer timeless storybook drama. Look out across sea-blue rooftops from mighty Mehrangarh Fort, then follow open desert highways to Jaisalmer's living medieval citadel, intricately carved merchant havelis, and silent luxury dune camps beneath star-filled skies.",
    image: "/images/journal-heritage.jpg",
    gallery: ["/images/journal-heritage.jpg", "/images/dest-rajasthan.jpg"],
    bestTime: "October to March",
    idealDuration: "3 – 5 Nights",
    nearestHub: "Jodhpur Airport (JDH)",
    themes: ["Heritage & Palaces", "Tribal & Craft Trails"],
    highlights: [
      "Private curator tour of Mehrangarh Fort & Jaswant Thada",
      "Indigo alleyway photography walk & spice bazaar visit",
      "Golden sandstone Patwon ki Haveli in Jaisalmer",
      "Quiet private dune dinner far from commercial desert camps",
    ],
    experiences: [
      {
        title: "Bishnoi Village Morning",
        detail: "Meet potters, weavers, and conservation stewards in rural Marwar.",
      },
      {
        title: "Desert Stargazing Evening",
        detail: "Unwind beside a crackling brazier beneath crystal-clear Thar skies.",
      },
    ],
    travelTip:
      "Pack a light wool shawl from December to January — desert evenings turn wonderfully crisp after sunset.",
    recommendedVehicleSlug: "toyota-innova-crysta",
    featured: false,
  },
  {
    id: "dest-odisha",
    slug: "odisha-konark-puri",
    name: "Odisha & Konark",
    state: "Odisha",
    region: "east-india",
    regionLabel: "East India",
    tagline: "Monumental coastal stone chariots, serene lagoons & classical temple art",
    summary:
      "Discover eastern India's quietly magnificent heritage circuit across Bhubaneswar's stone temples, Konark's Sun Temple, and Chilika Lake.",
    description:
      "Odisha rewards travelers seeking India far off the well-worn postcard trail. Witness sunrise illuminate the carved sandstone chariot wheels of Konark, trace palm-leaf painting traditions in Raghurajpur artisan village, and drift past dolphins and winter flamingos across Asia's largest brackish lagoon.",
    image: "/images/about-hospitality.jpg",
    gallery: ["/images/about-hospitality.jpg", "/images/dest-varanasi.jpg"],
    bestTime: "October to March",
    idealDuration: "4 – 6 Nights",
    nearestHub: "Biju Patnaik Airport, Bhubaneswar (BBI)",
    themes: ["Spiritual & Cultural", "Tribal & Craft Trails", "Heritage & Palaces"],
    highlights: [
      "Konark Sun Temple UNESCO sculptural heritage tour",
      "Raghurajpur Pattachitra painting & Gotipua dance village",
      "Winter birdwatching boat across Chilika Lake",
      "Curated temple architecture trail in Bhubaneswar",
    ],
    experiences: [
      {
        title: "Handloom Ikat Studio",
        detail: "Witness intricate double-ikat silk weaving directly in family workshops.",
      },
      {
        title: "Coastal Sunrise Walk",
        detail: "Quiet golden mornings along secluded stretches of Chandrabhaga beach.",
      },
    ],
    travelTip:
      "Combine Odisha with Kolkata or Darjeeling for an evocative eastern India heritage and tea circuit.",
    recommendedVehicleSlug: "force-urbania",
    featured: false,
  },
];
