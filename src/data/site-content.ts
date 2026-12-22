import type { FaqItem, OutstationRoute, Testimonial, TrustStat } from "@/types/travel";

export const TRUST_STATS: TrustStat[] = [
  {
    value: "20+",
    label: "Years Crafting India Journeys",
    detail: "Private, locally curated itineraries rooted in Jaipur since 2005",
  },
  {
    value: "28",
    label: "States & UT Regions Covered",
    detail: "From Ladakh passes to Kerala backwaters and Meghalaya hills",
  },
  {
    value: "100%",
    label: "Owned Chauffeur Fleet",
    detail: "Maintained in-house with veteran, verified road chauffeurs",
  },
  {
    value: "4.9/5",
    label: "Verified Guest Satisfaction",
    detail: "Loved for calm pacing, transparent guidance & personal care",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    travelerName: "Claire & Thomas Whitaker",
    country: "United Kingdom",
    journey: "12-Day Royal Rajasthan & Agra",
    quote:
      "Every single morning felt thoughtfully timed. Our chauffeur felt like a calm, protective friend across 1,600 km of Rajasthan, and staying in quieter heritage havelis transformed the entire trip.",
    rating: 5,
    season: "November 2026",
  },
  {
    id: "t-2",
    travelerName: "Neha & Rohan Kulkarni",
    country: "Bengaluru, India",
    journey: "8-Day Kerala Backwaters & Hills",
    quote:
      "From the inquiry form to the moment we boarded our teakwood houseboat, there was zero pushy sales talk. Just calm, knowledgeable advice tailored around our parents' comfortable pace.",
    rating: 5,
    season: "October 2026",
  },
  {
    id: "t-3",
    travelerName: "Dr. Elena Morales",
    country: "Spain",
    journey: "Golden Triangle & Varanasi",
    quote:
      "Watching sunrise over the Taj Mahal followed two days later by a silent dawn boat in Varanasi moved me to tears. Every guide knew the quiet courtyards and authentic stories.",
    rating: 5,
    season: "February 2026",
  },
  {
    id: "t-4",
    travelerName: "Marcus & Sarah Lindqvist",
    country: "Sweden",
    journey: "Force Urbania Family Circuit",
    quote:
      "Booking a Force Urbania for our group of nine across Jaipur, Jodhpur, and Udaipur was the best travel choice we made. Spotless interiors, panoramic windows, and effortless logistics.",
    rating: 5,
    season: "December 2025",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Inquiry & Planning",
    question: "Why don't your tour packages display fixed prices?",
    answer:
      "Every private journey we arrange is built around your exact dates, preferred stay style (heritage haveli, boutique retreat, or 5-star palace), group size, and pacing. Sending a quick inquiry allows our Jaipur specialists to craft a bespoke proposal tailored specifically to you — with complete clarity and zero hidden markups.",
  },
  {
    id: "faq-2",
    category: "Inquiry & Planning",
    question: "How quickly will I hear back after submitting an inquiry?",
    answer:
      "Our journey designers personally review every inquiry and typically respond within 4 to 12 business hours with a day-by-day suggested itinerary, vehicle recommendation, and thoughtful seasonal tips.",
  },
  {
    id: "faq-3",
    category: "Itineraries",
    question: "Can we combine multiple regions like Rajasthan, Kerala, and Ladakh?",
    answer:
      "Absolutely. Many guests pair the Golden Triangle with Varanasi, Rajasthan with South Goa, or Central India tiger safaris with Agra. Share every region calling to you in the inquiry form and we will design seamless overland and flight connections.",
  },
  {
    id: "faq-4",
    category: "Car Rental",
    question: "Are all rental cars strictly chauffeur-driven and privately owned?",
    answer:
      "Yes. Every Sedan, Toyota Innova Crysta, Force Urbania, and touring coach operates with a vetted, experienced chauffeur familiar with highway safety, interstate permits, and regional etiquette — no self-drive hassles and no surprise third-party handoffs.",
  },
  {
    id: "faq-5",
    category: "Car Rental",
    question: "Can we hire just a private car and driver without booking hotels?",
    answer:
      "Yes — you are very welcome to reserve purely our chauffeur-driven fleet for airport transfers, outstation intercity drops, or multi-day Rajasthan and Golden Triangle touring while booking your own stays.",
  },
  {
    id: "faq-6",
    category: "Itineraries",
    question: "Is India comfortable for solo travelers, seniors, and families with kids?",
    answer:
      "With a dedicated private vehicle, thoughtfully vetted heritage stays, trusted local historians, and 24/7 concierge support, India becomes deeply welcoming and wonderfully easy for every generation.",
  },
];

export const OUTSTATION_ROUTES: OutstationRoute[] = [
  {
    from: "New Delhi",
    to: "Agra & Jaipur (Golden Triangle)",
    distance: "≈ 760 km circuit",
    approxTime: "5 – 6 Days recommended",
    recommendedVehicle: "Toyota Etios / Innova Crysta",
    note: "Expressway highway loop with flexible monument & craft stops",
  },
  {
    from: "Jaipur",
    to: "Jodhpur → Jaisalmer → Udaipur",
    distance: "≈ 1,350 km circuit",
    approxTime: "9 – 11 Days recommended",
    recommendedVehicle: "Innova Crysta / Force Urbania",
    note: "Includes scenic Ranakpur marble temples & Aravalli pass drive",
  },
  {
    from: "Kochi",
    to: "Munnar → Thekkady → Alleppey",
    distance: "≈ 480 km circuit",
    approxTime: "6 – 8 Days recommended",
    recommendedVehicle: "Toyota Innova Crysta",
    note: "Gentle hill-country switchbacks paired with experienced ghat chauffeurs",
  },
  {
    from: "Leh",
    to: "Nubra Valley → Pangong Lake",
    distance: "≈ 560 km circuit",
    approxTime: "6 – 7 Days recommended",
    recommendedVehicle: "Innova Crysta / Hill SUV",
    note: "Includes high-altitude permits & emergency oxygen readiness",
  },
  {
    from: "Ahmedabad",
    to: "Rann of Kutch → Sasan Gir",
    distance: "≈ 1,050 km circuit",
    approxTime: "7 – 9 Days recommended",
    recommendedVehicle: "Innova Crysta / Force Urbania",
    note: "Ideal winter craft trail with private artisan village detours",
  },
  {
    from: "Guwahati",
    to: "Shillong → Cherrapunji → Kaziranga",
    distance: "≈ 620 km circuit",
    approxTime: "6 – 7 Days recommended",
    recommendedVehicle: "Toyota Innova Crysta",
    note: "Lush misty valley drives coordinated with safari morning entries",
  },
];
