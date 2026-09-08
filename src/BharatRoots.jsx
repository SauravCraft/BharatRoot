import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Search, Heart, MapPin, Star, Clock, Users, ShieldCheck, ChevronRight,
  ChevronLeft, X, Menu, Home as HomeIcon, Compass, Map as MapIcon, Bookmark,
  User, Sparkles, Check, ArrowRight, Utensils, TreePine, Palette,
  CalendarDays, Building2, Leaf, TrendingUp, BarChart3, Bell, ChevronDown,
  Globe2, Camera, MessageCircle, ShieldAlert, Flag, Plus, LayoutGrid,
  ListFilter, ArrowUpRight, Loader2, Wallet, Route
} from "lucide-react";

/* ============================= DESIGN TOKENS =============================
   Palette: forest #1F3D2E, ivory #F6F1E4, terracotta #C1633D, saffron #E3A857,
   bark #6B4A34, charcoal #241F1A
   Type: display "Fraunces" (heritage serif, used sparingly), body "Inter"
   Signature: a hand-stitched "thread path" divider — a dotted root/route line
   that recurs between sections, echoing both foot-trails and woven textile.
============================================================================ */

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700;800&display=swap');`;

/* ------------------------------ MOCK DATA -------------------------------- */

const CATEGORIES = ["Nature", "Food", "Culture", "Crafts", "Heritage", "Festivals", "Community"];

const DESTINATIONS = [
  { id: "d1", name: "Dassam Falls", district: "Ranchi", state: "Jharkhand", tags: ["Nature"], img: "waterfall-jharkhand-1", blurb: "A 44-ft cascade over layered granite, ringed by sal forest.", rating: 4.6, duration: "Half day", budget: "Budget" },
  { id: "d11", name: "Amber Fort & Jaipur Bazaars", district: "Jaipur", state: "Rajasthan", tags: ["Heritage", "Culture", "Crafts"], img: "jaipur-amber-fort", blurb: "A hilltop Rajput fort above a pink city of block-print bazaars.", rating: 4.7, duration: "1 day", budget: "Moderate" },
  { id: "d13", name: "Alleppey Backwaters", district: "Alappuzha", state: "Kerala", tags: ["Nature", "Community"], img: "kerala-backwaters-houseboat", blurb: "Palm-fringed canals threaded by houseboats and coir villages.", rating: 4.8, duration: "1 day", budget: "Moderate" },
  { id: "d15", name: "McLeod Ganj Monastery Trail", district: "Kangra", state: "Himachal Pradesh", tags: ["Culture", "Nature"], img: "mcleodganj-monastery", blurb: "Tibetan monasteries, prayer flags and pine-ridge cafés above Dharamshala.", rating: 4.6, duration: "1 day", budget: "Budget" },
  { id: "d17", name: "Madurai Meenakshi Temple Quarter", district: "Madurai", state: "Tamil Nadu", tags: ["Heritage", "Culture"], img: "madurai-temple-quarter", blurb: "A 2,500-year-old temple town with towering painted gopurams.", rating: 4.7, duration: "1 day", budget: "Budget" },
  { id: "d19", name: "Cherrapunji Living Root Bridges", district: "East Khasi Hills", state: "Meghalaya", tags: ["Nature", "Community"], img: "meghalaya-root-bridge", blurb: "Centuries-old bridges grown from rubber-fig roots by Khasi villages.", rating: 4.9, emerging: true, duration: "2+ days", budget: "Premium" },
  { id: "d2", name: "Hundru Falls", district: "Ranchi", state: "Jharkhand", tags: ["Nature"], img: "waterfall-jharkhand-2", blurb: "Jharkhand's tallest falls, dropping 322 ft into a forest gorge.", rating: 4.7, duration: "Half day", budget: "Budget" },
  { id: "d12", name: "Pushkar Lake & Dunes", district: "Pushkar", state: "Rajasthan", tags: ["Culture", "Festivals"], img: "pushkar-lake-camel", blurb: "A holy lake town ringed by desert dunes and camel fairs.", rating: 4.6, duration: "1 day", budget: "Budget" },
  { id: "d14", name: "Munnar Tea Hills", district: "Idukki", state: "Kerala", tags: ["Nature"], img: "munnar-tea-plantation", blurb: "Rolling tea estates and mist-wrapped Western Ghats ridgelines.", rating: 4.7, duration: "2+ days", budget: "Moderate" },
  { id: "d16", name: "Spiti Valley High Desert", district: "Lahaul and Spiti", state: "Himachal Pradesh", tags: ["Nature"], img: "spiti-valley-desert", blurb: "A cold-desert valley of ancient monasteries above 12,000 ft.", rating: 4.9, emerging: true, duration: "2+ days", budget: "Premium" },
  { id: "d18", name: "Ooty Nilgiri Hills", district: "Nilgiris", state: "Tamil Nadu", tags: ["Nature"], img: "ooty-nilgiri-hills", blurb: "Colonial hill-station gardens and blue-mountain tea country.", rating: 4.5, duration: "2+ days", budget: "Moderate" },
  { id: "d3", name: "Betla National Park", district: "Latehar", state: "Jharkhand", tags: ["Nature", "Community"], img: "forest-tiger-reserve", blurb: "Tiger reserve trails run by community forest guides.", rating: 4.5, duration: "1 day", budget: "Moderate" },
  { id: "d4", name: "Netarhat", district: "Latehar", state: "Jharkhand", tags: ["Nature"], img: "hill-station-sunrise", blurb: "The 'Queen of Chotanagpur' — pine ridges and sunrise points.", rating: 4.8, duration: "2+ days", budget: "Moderate" },
  { id: "d5", name: "Deoghar", district: "Deoghar", state: "Jharkhand", tags: ["Heritage", "Culture", "Festivals"], img: "temple-town-india", blurb: "A pilgrim town with centuries-old temple rituals and street food.", rating: 4.4, duration: "1 day", budget: "Budget" },
  { id: "d6", name: "Ranchi", district: "Ranchi", state: "Jharkhand", tags: ["Culture", "Food", "Community"], img: "city-market-india", blurb: "The state capital — tribal museums, markets, and home kitchens.", rating: 4.5, duration: "1 day", budget: "Moderate" },
  { id: "d7", name: "Saranda Forest", district: "West Singhbhum", state: "Jharkhand", tags: ["Nature", "Community"], img: "dense-sal-forest", blurb: "Asia's largest sal forest, home to Ho community villages.", rating: 4.9, emerging: true, duration: "2+ days", budget: "Premium" },
  { id: "d8", name: "Patratu Valley", district: "Ramgarh", state: "Jharkhand", tags: ["Nature"], img: "valley-winding-road", blurb: "A hairpin valley road looped around a reservoir.", rating: 4.6, duration: "Half day", budget: "Budget" },
  { id: "d9", name: "Panchghagh Falls", district: "Khunti", state: "Jharkhand", tags: ["Nature", "Community"], img: "five-stream-waterfall", blurb: "A five-stream cascade beside a Munda village few tourists find.", rating: 4.7, emerging: true, duration: "Half day", budget: "Budget" },
  { id: "d10", name: "Itkhori", district: "Chatra", state: "Jharkhand", tags: ["Heritage", "Culture", "Festivals"], img: "ancient-buddhist-jain-site", blurb: "A quiet Buddhist–Jain–Hindu confluence site with centuries-old carvings.", rating: 4.5, emerging: true, duration: "1 day", budget: "Budget" },
  { id: "d20", name: "Udaipur City of Lakes", district: "Udaipur", state: "Rajasthan", tags: ["Heritage", "Culture", "Nature"], img: "udaipur-lake-palace", blurb: "Marble palaces float above a chain of lakes ringed by the Aravallis.", rating: 4.8, duration: "2+ days", budget: "Moderate" },
  { id: "d21", name: "Jaisalmer Golden Fort & Desert", district: "Jaisalmer", state: "Rajasthan", tags: ["Heritage", "Culture", "Nature"], img: "jaisalmer-golden-fort", blurb: "A living sandstone fort rising out of the Thar desert.", rating: 4.7, emerging: true, duration: "2+ days", budget: "Premium" },
  { id: "d22", name: "Kochi Fort & Spice Markets", district: "Ernakulam", state: "Kerala", tags: ["Culture", "Food"], img: "kochi-fort-spice-market", blurb: "Chinese fishing nets, spice warehouses and colonial lanes by the harbor.", rating: 4.6, duration: "1 day", budget: "Moderate" },
  { id: "d23", name: "Wayanad Spice Hills", district: "Wayanad", state: "Kerala", tags: ["Nature", "Community"], img: "wayanad-spice-hills", blurb: "Plantation trails through pepper vines and cardamom groves.", rating: 4.7, emerging: true, duration: "2+ days", budget: "Moderate" },
  { id: "d24", name: "Manali Solang Valley", district: "Kullu", state: "Himachal Pradesh", tags: ["Nature"], img: "manali-solang-valley", blurb: "A glacial valley ringed by pine slopes and apple orchards.", rating: 4.6, duration: "2+ days", budget: "Moderate" },
  { id: "d25", name: "Kasol Parvati Valley", district: "Kullu", state: "Himachal Pradesh", tags: ["Nature", "Culture"], img: "kasol-parvati-valley", blurb: "A riverside valley town known for trance cafés and Israeli-Himachali food culture.", rating: 4.5, duration: "1 day", budget: "Budget" },
  { id: "d26", name: "Kanyakumari Sunrise Point", district: "Kanyakumari", state: "Tamil Nadu", tags: ["Culture", "Nature"], img: "kanyakumari-sunrise", blurb: "The southern tip of India, where three seas meet at sunrise.", rating: 4.6, duration: "1 day", budget: "Budget" },
  { id: "d27", name: "Mahabalipuram Shore Temples", district: "Chengalpattu", state: "Tamil Nadu", tags: ["Heritage", "Culture", "Crafts"], img: "mahabalipuram-shore-temple", blurb: "7th-century rock-cut temples and a living stone-carving town.", rating: 4.7, duration: "1 day", budget: "Budget" },
  { id: "d28", name: "Dawki Crystal River", district: "West Jaintia Hills", state: "Meghalaya", tags: ["Nature"], img: "dawki-crystal-river", blurb: "Water so clear that boats appear to float mid-air.", rating: 4.8, emerging: true, duration: "1 day", budget: "Moderate" },
  { id: "d29", name: "Shillong Hill Town", district: "East Khasi Hills", state: "Meghalaya", tags: ["Culture", "Food"], img: "shillong-hill-town", blurb: "A misty hill capital known for its live-music cafés and street food.", rating: 4.5, duration: "1 day", budget: "Budget" },
  { id: "d30", name: "Kaziranga National Park", district: "Golaghat", state: "Assam", tags: ["Nature"], img: "kaziranga-national-park", blurb: "Grassland home to the world's largest population of one-horned rhinos.", rating: 4.8, duration: "1 day", budget: "Moderate" },
  { id: "d31", name: "Majuli River Island", district: "Majuli", state: "Assam", tags: ["Culture", "Community"], img: "majuli-river-island", blurb: "The world's largest river island, home to centuries-old Vaishnavite monasteries.", rating: 4.7, emerging: true, duration: "2+ days", budget: "Budget" },
  { id: "d32", name: "Darjeeling Tea Gardens", district: "Darjeeling", state: "West Bengal", tags: ["Nature", "Culture"], img: "darjeeling-tea-garden", blurb: "Misty hillside estates producing some of the world's finest tea.", rating: 4.7, duration: "2+ days", budget: "Moderate" },
  { id: "d33", name: "Kolkata Heritage Walk", district: "Kolkata", state: "West Bengal", tags: ["Heritage", "Culture"], img: "kolkata-heritage-walk", blurb: "Colonial architecture, tram lines and college-street bookstalls in the City of Joy.", rating: 4.6, duration: "1 day", budget: "Budget" },
  { id: "d34", name: "Konark Sun Temple", district: "Puri", state: "Odisha", tags: ["Heritage", "Culture"], img: "konark-sun-temple", blurb: "A 13th-century temple carved as a colossal stone chariot to the sun god.", rating: 4.8, duration: "Half day", budget: "Budget" },
  { id: "d35", name: "Chilika Lake", district: "Khordha", state: "Odisha", tags: ["Nature"], img: "chilika-lake-dolphins", blurb: "Asia's largest brackish lagoon, home to migratory birds and Irrawaddy dolphins.", rating: 4.6, duration: "1 day", budget: "Moderate" },
  { id: "d36", name: "Rann of Kutch White Desert", district: "Kutch", state: "Gujarat", tags: ["Nature", "Festivals"], img: "rann-of-kutch-desert", blurb: "A blinding white salt desert that hosts the winter Rann Utsav festival.", rating: 4.8, emerging: true, duration: "2+ days", budget: "Moderate" },
  { id: "d37", name: "Somnath Temple & Coast", district: "Gir Somnath", state: "Gujarat", tags: ["Heritage", "Culture"], img: "somnath-temple-coast", blurb: "One of India's twelve Jyotirlinga shrines, rebuilt beside the Arabian Sea.", rating: 4.7, duration: "Half day", budget: "Budget" },
  { id: "d38", name: "Ajanta & Ellora Caves", district: "Aurangabad", state: "Maharashtra", tags: ["Heritage", "Culture"], img: "ajanta-ellora-caves", blurb: "Rock-cut Buddhist, Hindu and Jain cave temples carved over a thousand years.", rating: 4.9, duration: "1 day", budget: "Moderate" },
  { id: "d39", name: "Mahabaleshwar Hill Station", district: "Satara", state: "Maharashtra", tags: ["Nature"], img: "mahabaleshwar-hills", blurb: "Strawberry farms and misty viewpoints across the Sahyadri range.", rating: 4.5, duration: "2+ days", budget: "Moderate" },
  { id: "d40", name: "Hampi Ruins", district: "Ballari", state: "Karnataka", tags: ["Heritage", "Culture"], img: "hampi-ruins", blurb: "The boulder-strewn ruins of a 14th-century Vijayanagara capital.", rating: 4.9, duration: "2+ days", budget: "Budget" },
  { id: "d41", name: "Coorg Coffee Hills", district: "Kodagu", state: "Karnataka", tags: ["Nature", "Food"], img: "coorg-coffee-hills", blurb: "Coffee and spice plantations threaded through Western Ghats mist.", rating: 4.7, duration: "2+ days", budget: "Moderate" },
  { id: "d42", name: "Rishikesh Ganga Ghats", district: "Dehradun", state: "Uttarakhand", tags: ["Culture", "Nature"], img: "rishikesh-ganga-ghats", blurb: "Riverside ghats, yoga ashrams and evening Ganga aarti by the Himalayan foothills.", rating: 4.7, duration: "1 day", budget: "Budget" },
  { id: "d43", name: "Valley of Flowers", district: "Chamoli", state: "Uttarakhand", tags: ["Nature"], img: "valley-of-flowers", blurb: "An alpine valley that bursts into hundreds of wildflower species each monsoon.", rating: 4.9, emerging: true, duration: "2+ days", budget: "Premium" },
  { id: "d44", name: "Khajuraho Temples", district: "Chhatarpur", state: "Madhya Pradesh", tags: ["Heritage", "Culture"], img: "khajuraho-temples", blurb: "A UNESCO temple complex famed for its intricate medieval stone carving.", rating: 4.8, duration: "Half day", budget: "Budget" },
  { id: "d45", name: "Pench Tiger Reserve", district: "Seoni", state: "Madhya Pradesh", tags: ["Nature"], img: "pench-tiger-reserve", blurb: "The forest that inspired The Jungle Book, still home to wild tigers.", rating: 4.7, duration: "1 day", budget: "Moderate" },
  { id: "d46", name: "Taj Mahal & Agra Heritage Walk", district: "Agra", state: "Uttar Pradesh", tags: ["Heritage", "Culture"], img: "taj-mahal-agra", blurb: "The marble mausoleum at dawn, followed by Agra's old-city lanes and forts.", rating: 4.9, duration: "1 day", budget: "Moderate" },
  { id: "d47", name: "Varanasi Ganga Aarti", district: "Varanasi", state: "Uttar Pradesh", tags: ["Culture", "Heritage"], img: "varanasi-ganga-aarti", blurb: "One of the world's oldest living cities, its ghats lit nightly for river ritual.", rating: 4.8, duration: "1 day", budget: "Budget" },
  { id: "d48", name: "Amritsar Golden Temple & Street Food", district: "Amritsar", state: "Punjab", tags: ["Heritage", "Culture", "Food"], img: "amritsar-golden-temple", blurb: "A gleaming Sikh shrine ringed by a langar kitchen and a legendary street-food lane.", rating: 4.9, duration: "1 day", budget: "Budget" },
];

const PERSONAS = [
  { key: "nature", label: "Nature Explorer", icon: "🌿", match: ["Nature"] },
  { key: "food", label: "Food Explorer", icon: "🍛", match: ["Food"] },
  { key: "culture", label: "Culture Seeker", icon: "🎭", match: ["Culture", "Festivals"] },
  { key: "art", label: "Art Lover", icon: "🎨", match: ["Crafts"] },
  { key: "photo", label: "Photographer", icon: "📸", match: ["Nature", "Culture"] },
  { key: "adventure", label: "Adventure Traveler", icon: "🏕", match: ["Nature", "Community"] },
];

const DISCOVER_CATEGORIES = [
  { key: "Nature", icon: "🌿", title: "Nature", sub: "Waterfalls, forests, wildlife and eco-tourism." },
  { key: "Food", icon: "🍛", title: "Food", sub: "Home kitchens, food festivals and cooking experiences." },
  { key: "Culture", icon: "🎭", title: "Culture", sub: "Dance, music, traditions and storytelling." },
  { key: "Crafts", icon: "🎨", title: "Crafts", sub: "Artisans, handicrafts and hands-on workshops." },
  { key: "Heritage", icon: "🏛", title: "Heritage", sub: "Forts, temples, monuments and living history." },
  { key: "Festivals", icon: "🎉", title: "Festivals", sub: "Cultural celebrations and community events." },
  { key: "Community", icon: "🏡", title: "Communities", sub: "Local hosts, guides and community experiences." },
];

// Rotating hero search placeholder examples — spans multiple regions so the
// homepage reads as pan-India rather than any single state.
const HERO_SEARCH_EXAMPLES = [
  'Try "Traditional food in Rajasthan"...',
  'Try "Tribal culture in Jharkhand"...',
  'Try "Heritage in Tamil Nadu"...',
  'Try "Folk festivals in Assam"...',
];

// Maps existing destination states to India's broad geographic regions, so
// the homepage can showcase the country region-by-region instead of
// concentrating on any one state. Regions with no live destinations yet are
// shown as "Coming Soon", the same pattern already used for future states.
const INDIA_REGIONS = [
  { key: "north", label: "North India", states: ["Rajasthan", "Himachal Pradesh", "Uttarakhand", "Uttar Pradesh", "Punjab"] },
  { key: "south", label: "South India", states: ["Kerala", "Tamil Nadu", "Karnataka"] },
  { key: "east", label: "East India", states: ["Jharkhand", "West Bengal", "Odisha"] },
  { key: "west", label: "West India", states: ["Gujarat", "Goa", "Maharashtra"] },
  { key: "northeast", label: "Northeast India", states: ["Meghalaya", "Assam"] },
  { key: "central", label: "Central India", states: ["Madhya Pradesh", "Chhattisgarh"] },
];

// Reverse lookup: which region a given state belongs to (used by Explore's
// Region filter, which stays in the same filtering system as State/District).
function regionOfState(stateName) {
  const r = INDIA_REGIONS.find((rg) => rg.states.includes(stateName));
  return r ? r.label : null;
}

// Very small keyword→intent mapper for the "smart search" prototype simulation
function parseIntent(qRaw) {
  const q = (qRaw || "").toLowerCase();
  const knownPlaces = [...new Set([
    ...DESTINATIONS.map((d) => d.district.split(",")[0]),
    ...DESTINATIONS.map((d) => d.state),
  ])];
  const location = knownPlaces.find((p) => q.includes(p.toLowerCase()));
  const interestMap = {
    Food: ["food", "cuisine", "eat", "kitchen", "thali", "litti"],
    Nature: ["nature", "waterfall", "falls", "forest", "trek", "hike", "wildlife"],
    Culture: ["culture", "dance", "music", "folk", "story", "storytelling", "tradition"],
    Crafts: ["craft", "art", "weav", "handicraft", "artisan", "sohrai"],
    Festivals: ["festival", "celebrat", "wedding", "sarhul", "karma"],
    Community: ["community", "local host", "village", "homestay"],
  };
  const interests = Object.entries(interestMap)
    .filter(([, kws]) => kws.some((k) => q.includes(k)))
    .map(([cat]) => cat);
  return { location: location || null, interests, raw: qRaw };
}

const HOSTS = [
  { id: "h1", name: "Sumitra Devi", role: "Home Chef", location: "Khunti, Jharkhand", langs: ["Hindi", "Nagpuri"], experiences: 3, rating: 4.9, verified: true, img: "indian-woman-cooking", bio: "Cooks Munda tribal thali using recipes from her grandmother, foraged greens and mahua." },
  { id: "h7", name: "Radha Sharma", role: "Home Chef", location: "Jaipur, Rajasthan", langs: ["Hindi", "Rajasthani"], experiences: 3, rating: 4.8, verified: true, img: "rajasthani-woman-cooking", bio: "Cooks dal baati churma over coals in a courtyard kitchen inside the walled city." },
  { id: "h9", name: "Thomas Varghese", role: "Local Guide", location: "Alappuzha, Kerala", langs: ["Malayalam", "English"], experiences: 3, rating: 4.9, verified: true, img: "kerala-man-boatman", bio: "Poles a family houseboat through backwater villages, stopping at coir workshops and toddy shops." },
  { id: "h11", name: "Tenzin Dolma", role: "Cultural Performer", location: "McLeod Ganj, Himachal Pradesh", langs: ["Tibetan", "Hindi", "English"], experiences: 2, rating: 4.8, verified: true, img: "tibetan-woman-momo", bio: "Teaches Tibetan momo-folding and butter-tea brewing between monastery shifts." },
  { id: "h13", name: "Meenal Iyer", role: "Home Chef", location: "Madurai, Tamil Nadu", langs: ["Tamil", "English"], experiences: 2, rating: 4.7, verified: true, img: "tamil-woman-cooking", bio: "Grinds fresh Chettinad spice blends and teaches a five-course home-style meal." },
  { id: "h14", name: "Banriskhem Lyngdoh", role: "Local Guide", location: "Cherrapunji, Meghalaya", langs: ["Khasi", "English"], experiences: 2, rating: 4.9, verified: true, img: "khasi-man-guide", bio: "Leads treks across the living root bridges his village has tended for generations." },
  { id: "h15", name: "Bhavna Rathi", role: "Local Guide", location: "Udaipur, Rajasthan", langs: ["Hindi", "English"], experiences: 2, rating: 4.8, verified: true, img: "rajasthani-woman-guide", bio: "Leads heritage walks through Udaipur's lake palaces and old-city havelis." },
  { id: "h16", name: "Rosamma Thomas", role: "Artisan", location: "Kochi, Kerala", langs: ["Malayalam", "English"], experiences: 2, rating: 4.7, verified: true, img: "kerala-woman-artisan", bio: "Runs a family brass and spice-trade heritage workshop near Kochi's old harbor." },
  { id: "h17", name: "Dorje Thakur", role: "Local Guide", location: "Manali, Himachal Pradesh", langs: ["Hindi", "English"], experiences: 2, rating: 4.8, verified: true, img: "himachal-man-guide", bio: "Leads valley treks and orchard walks across Solang and Kasol." },
  { id: "h18", name: "Kannan Velu", role: "Artisan", location: "Mahabalipuram, Tamil Nadu", langs: ["Tamil", "English"], experiences: 2, rating: 4.7, verified: true, img: "tamil-man-sculptor", bio: "Fourth-generation stone sculptor teaching the craft passed down since the Pallava era." },
  { id: "h19", name: "Iaibok Kharkongor", role: "Community Host", location: "Shillong, Meghalaya", langs: ["Khasi", "English"], experiences: 2, rating: 4.8, verified: true, img: "khasi-woman-host", bio: "Runs live-music food walks through Shillong's café scene with local musicians." },
  { id: "h20", name: "Amrit Kaur", role: "Home Chef", location: "Amritsar, Punjab", langs: ["Punjabi", "Hindi"], experiences: 2, rating: 4.8, verified: true, img: "punjabi-woman-cooking", bio: "Cooks langar-style Punjabi thalis and tandoor breads in a courtyard kitchen near the Golden Temple." },
  { id: "h21", name: "Moumita Sen", role: "Home Chef", location: "Kolkata, West Bengal", langs: ["Bengali", "English"], experiences: 2, rating: 4.7, verified: true, img: "bengali-woman-cooking", bio: "Cooks mustard-fish curries and mishti the way her grandmother did in North Kolkata." },
  { id: "h22", name: "Probin Gogoi", role: "Home Chef", location: "Majuli, Assam", langs: ["Assamese", "Hindi"], experiences: 1, rating: 4.7, verified: true, img: "assamese-man-cooking", bio: "Cooks a bamboo-shoot and duck thali using produce from his river-island farm." },
  { id: "h23", name: "Subhashree Patra", role: "Home Chef", location: "Puri, Odisha", langs: ["Odia", "Hindi"], experiences: 1, rating: 4.6, verified: true, img: "odia-woman-cooking", bio: "Prepares a temple-style Odia thali cooked in earthen pots over wood fire." },
  { id: "h24", name: "Kiranbhai Patel", role: "Home Chef", location: "Ahmedabad, Gujarat", langs: ["Gujarati", "Hindi"], experiences: 1, rating: 4.8, verified: true, img: "gujarati-man-cooking", bio: "Lays out a full Gujarati thali of farsan, shaak and shrikhand in his family's haveli kitchen." },
  { id: "h2", name: "Birsa Munda Tudu", role: "Local Guide", location: "Saranda, Jharkhand", langs: ["Ho", "Hindi", "English"], experiences: 4, rating: 4.8, verified: true, img: "indian-man-forest-guide", bio: "Third-generation forest tracker leading walks through Saranda's sal groves." },
  { id: "h8", name: "Devraj Singh Rathore", role: "Local Guide", location: "Pushkar, Rajasthan", langs: ["Hindi", "English"], experiences: 4, rating: 4.7, verified: true, img: "rajasthani-man-camel", bio: "Runs sunset dune camps and camel-fair walks his family has hosted for three generations." },
  { id: "h10", name: "Ammini Nair", role: "Home Chef", location: "Munnar, Kerala", langs: ["Malayalam", "English"], experiences: 2, rating: 4.8, verified: true, img: "kerala-woman-cooking", bio: "Prepares a full banana-leaf sadya using spices grown on her own tea-hill plot." },
  { id: "h12", name: "Karma Namgyal", role: "Local Guide", location: "Spiti Valley, Himachal Pradesh", langs: ["Hindi", "English"], experiences: 3, rating: 4.9, verified: true, img: "spiti-man-guide", bio: "High-altitude trekking guide connecting travelers with Spiti's monastery villages." },
  { id: "h3", name: "Lakshmi Oraon", role: "Artisan", location: "Netarhat, Jharkhand", langs: ["Hindi", "Kurukh"], experiences: 2, rating: 4.7, verified: true, img: "indian-woman-weaving", bio: "Weaves Sohrai wall art and bamboo craft, teaches motifs passed down four generations." },
  { id: "h4", name: "Rupesh Mahato", role: "Cultural Performer", location: "Ranchi, Jharkhand", langs: ["Hindi", "Nagpuri", "English"], experiences: 5, rating: 4.9, verified: true, img: "indian-folk-dancer", bio: "Leads a Chhau dance troupe performing mythological repertoire at village functions." },
  { id: "h5", name: "Kajal Kumari", role: "Community Host", location: "Deoghar, Jharkhand", langs: ["Hindi", "Bengali"], experiences: 2, rating: 4.6, verified: true, img: "indian-woman-temple", bio: "Coordinates pilgrim-season homestays and storytelling evenings for her street collective." },
  { id: "h6", name: "Anil Hansda", role: "Local Guide", location: "Betla, Jharkhand", langs: ["Santali", "Hindi"], experiences: 3, rating: 4.7, verified: true, img: "indian-man-nature-guide", bio: "Ex-forest department tracker, now leads dawn safaris and bird walks in Betla." },
];

const EXPERIENCES = [
  { id: "e1", title: "Munda Tribal Thali & Foraging Walk", category: "Food", host: "h1", location: "Khunti, Jharkhand", duration: "3 hrs", price: 900, rating: 4.9, img: "tribal-food-thali", desc: "Forage seasonal greens with Sumitra, then cook and share a Munda thali in her courtyard kitchen." },
  { id: "e9", title: "Dal Baati Churma Home Kitchen", category: "Food", host: "h7", location: "Jaipur, Rajasthan", duration: "2 hrs", price: 700, rating: 4.8, img: "dal-baati-churma", desc: "Bake baati over coals and crush churma the way Radha's family has for generations." },
  { id: "e11", title: "Kerala Sadya Home Kitchen", category: "Food", host: "h10", location: "Munnar, Kerala", duration: "2.5 hrs", price: 850, rating: 4.8, img: "kerala-sadya-banana-leaf", desc: "Cook a full banana-leaf sadya with spices grown on Ammini's own tea-hill plot." },
  { id: "e13", title: "Tibetan Momo & Butter Tea Kitchen", category: "Food", host: "h11", location: "McLeod Ganj, Himachal Pradesh", duration: "2 hrs", price: 600, rating: 4.8, img: "tibetan-momo-kitchen", desc: "Fold momos and churn butter tea with Tenzin between monastery bells." },
  { id: "e15", title: "Chettinad Spice Kitchen", category: "Food", host: "h13", location: "Madurai, Tamil Nadu", duration: "2 hrs", price: 650, rating: 4.7, img: "chettinad-spice-kitchen", desc: "Grind a fresh Chettinad masala and cook a five-course meal from scratch." },
  { id: "e16", title: "Living Root Bridge Trek & Khasi Village Stay", category: "Nature", host: "h14", location: "Cherrapunji, Meghalaya", duration: "6 hrs", price: 1300, rating: 4.9, img: "root-bridge-trek", desc: "Cross centuries-old root bridges and share a meal in a Khasi village home." },
  { id: "e2", title: "Chhau Mask & Dance Evening", category: "Culture", host: "h4", location: "Ranchi, Jharkhand", duration: "2 hrs", price: 600, rating: 4.8, img: "chhau-dance-mask", desc: "Watch a masked Chhau performance and try on a hand-painted mask backstage." },
  { id: "e10", title: "Sunset Dune Camp & Camel Walk", category: "Nature", host: "h8", location: "Pushkar, Rajasthan", duration: "3 hrs", price: 1000, rating: 4.7, img: "pushkar-camel-sunset", desc: "Ride out to the dunes for sunset chai and desert folk songs around a fire." },
  { id: "e12", title: "Backwater Canoe & Coir Village Walk", category: "Nature", host: "h9", location: "Alappuzha, Kerala", duration: "3 hrs", price: 950, rating: 4.9, img: "kerala-canoe-backwater", desc: "Pole a canoe through quiet canals and stop at a family-run coir workshop." },
  { id: "e14", title: "Spiti Monastery & Village Trek", category: "Nature", host: "h12", location: "Spiti Valley, Himachal Pradesh", duration: "5 hrs", price: 1400, rating: 4.9, img: "spiti-monastery-trek", desc: "Walk between cliffside monasteries and mud-brick villages above 12,000 ft." },
  { id: "e3", title: "Sohrai Wall Art Workshop", category: "Crafts", host: "h3", location: "Netarhat, Jharkhand", duration: "2.5 hrs", price: 750, rating: 4.7, img: "sohrai-wall-art", desc: "Learn natural-pigment Sohrai motifs on paper panels to take home." },
  { id: "e4", title: "Saranda Sal Forest Trek", category: "Nature", host: "h2", location: "West Singhbhum, Jharkhand", duration: "4 hrs", price: 1100, rating: 4.9, img: "sal-forest-trek", desc: "A guided walk through Asia's largest sal forest with a Ho tracker." },
  { id: "e5", title: "Village Storytelling by Firelight", category: "Culture", host: "h5", location: "Deoghar, Jharkhand", duration: "1.5 hrs", price: 400, rating: 4.6, img: "campfire-storytelling", desc: "Oral legends of the region told over a wood fire, with tea and snacks." },
  { id: "e6", title: "Betla Dawn Nature Walk", category: "Nature", host: "h6", location: "Latehar, Jharkhand", duration: "3 hrs", price: 800, rating: 4.7, img: "dawn-forest-walk", desc: "An early trail walk tracking deer, peafowl and forest birdsong with a former ranger." },
  { id: "e7", title: "Home-style Litti Chokha Kitchen", category: "Food", host: "h1", location: "Khunti, Jharkhand", duration: "2 hrs", price: 550, rating: 4.8, img: "litti-chokha", desc: "Roast litti over coals and mash chokha the way it's done at home, not at a stall." },
  { id: "e8", title: "Bamboo Craft & Basket Weaving", category: "Crafts", host: "h3", location: "Netarhat, Jharkhand", duration: "3 hrs", price: 700, rating: 4.6, img: "bamboo-basket-weaving", desc: "Split, soak and weave bamboo strips into a small basket under Lakshmi's guidance." },
  { id: "e17", title: "Udaipur Lake Palace Heritage Walk", category: "Culture", host: "h15", location: "Udaipur, Rajasthan", duration: "3 hrs", price: 850, rating: 4.8, img: "udaipur-heritage-walk", desc: "Wind through marble courtyards and lakeside havelis with a city-born guide." },
  { id: "e18", title: "Jaisalmer Desert Camel Safari", category: "Nature", host: "h8", location: "Jaisalmer, Rajasthan", duration: "4 hrs", price: 1200, rating: 4.7, img: "jaisalmer-camel-safari", desc: "Ride into the Thar dunes for sunset, folk music and a desert-camp dinner." },
  { id: "e19", title: "Kochi Spice Market & Brass Craft Walk", category: "Crafts", host: "h16", location: "Kochi, Kerala", duration: "2.5 hrs", price: 700, rating: 4.7, img: "kochi-brass-craft", desc: "Trace the old spice trade through warehouse lanes to a family brass workshop." },
  { id: "e20", title: "Wayanad Spice Plantation Trek", category: "Nature", host: "h9", location: "Wayanad, Kerala", duration: "3 hrs", price: 900, rating: 4.8, img: "wayanad-spice-trek", desc: "Walk pepper and cardamom terraces with a plantation-born guide." },
  { id: "e21", title: "Manali Valley Orchard Walk", category: "Nature", host: "h17", location: "Manali, Himachal Pradesh", duration: "3 hrs", price: 800, rating: 4.7, img: "manali-orchard-walk", desc: "A gentle trail through apple orchards below the Solang ridgeline." },
  { id: "e22", title: "Kasol Riverside Music Evening", category: "Culture", host: "h11", location: "Kasol, Himachal Pradesh", duration: "2 hrs", price: 550, rating: 4.6, img: "kasol-riverside-music", desc: "An acoustic evening by the Parvati river with local and traveling musicians." },
  { id: "e23", title: "Mahabalipuram Stone Carving Workshop", category: "Crafts", host: "h18", location: "Mahabalipuram, Tamil Nadu", duration: "2.5 hrs", price: 650, rating: 4.8, img: "mahabalipuram-stone-carving", desc: "Chisel a small granite relief under a fourth-generation sculptor's guidance." },
  { id: "e24", title: "Kanyakumari Sunrise Fishing Village Walk", category: "Nature", host: "h13", location: "Kanyakumari, Tamil Nadu", duration: "2 hrs", price: 500, rating: 4.6, img: "kanyakumari-fishing-village", desc: "Watch three seas meet at sunrise, then walk a working fishing harbor." },
  { id: "e25", title: "Dawki Crystal River Boat Ride", category: "Nature", host: "h19", location: "Dawki, Meghalaya", duration: "2 hrs", price: 750, rating: 4.9, img: "dawki-boat-ride", desc: "Glide over water so clear the boat appears to float mid-air." },
  { id: "e26", title: "Shillong Live Music & Local Food Walk", category: "Food", host: "h19", location: "Shillong, Meghalaya", duration: "2.5 hrs", price: 600, rating: 4.7, img: "shillong-music-food-walk", desc: "Café-hop through Shillong's live-music scene with local street food stops." },
  { id: "e27", title: "Punjabi Langar & Tandoor Kitchen", category: "Food", host: "h20", location: "Amritsar, Punjab", duration: "2.5 hrs", price: 700, rating: 4.8, img: "punjabi-langar-kitchen", desc: "Roll tandoor breads and cook a langar-style thali near the Golden Temple." },
  { id: "e28", title: "Bengali Fish Curry & Mishti Kitchen", category: "Food", host: "h21", location: "Kolkata, West Bengal", duration: "2 hrs", price: 650, rating: 4.7, img: "bengali-fish-curry-kitchen", desc: "Cook a mustard fish curry and shape mishti the way North Kolkata families do." },
  { id: "e29", title: "Assamese Bamboo-Shoot Thali Kitchen", category: "Food", host: "h22", location: "Majuli, Assam", duration: "2.5 hrs", price: 600, rating: 4.7, img: "assamese-thali-kitchen", desc: "Cook a river-island thali of bamboo shoot, duck and black rice." },
  { id: "e30", title: "Odia Temple-Style Thali Kitchen", category: "Food", host: "h23", location: "Puri, Odisha", duration: "2 hrs", price: 550, rating: 4.6, img: "odia-thali-kitchen", desc: "Cook a wood-fired temple-style thali in clay pots, Puri's traditional method." },
  { id: "e31", title: "Gujarati Farsan & Thali Kitchen", category: "Food", host: "h24", location: "Ahmedabad, Gujarat", duration: "2 hrs", price: 650, rating: 4.8, img: "gujarati-thali-kitchen", desc: "Fry fresh farsan and lay out a full Gujarati thali in a family haveli kitchen." },
];

const EVENTS = [
  {
    id: "ev1", title: "Traditional Wedding Experience", host: "h5", location: "Ranchi, Jharkhand",
    date: "12 Nov 2026", img: "indian-wedding-ceremony",
    includes: ["Traditional ceremony", "Local food", "Music", "Cultural storytelling"],
    flags: ["Host-controlled", "Consent-based", "Verified"], type: "Wedding", privacy: "Private",
    desc: "A community wedding welcoming a small number of respectful visitors, with the family's consent and clear participation rules.",
  },
  {
    id: "ev4", title: "Pushkar Camel Fair Camp Night", host: "h8", location: "Pushkar, Rajasthan",
    date: "18 Nov 2026", img: "pushkar-fair-night",
    includes: ["Camel trading grounds", "Desert folk music", "Bonfire dinner"],
    flags: ["Host-controlled", "Open registration", "Verified"], type: "Festival", privacy: "Public",
    desc: "A night camped at the edge of India's largest camel fair, with folk musicians around the fire.",
  },
  {
    id: "ev5", title: "Onam Sadya Community Feast", host: "h10", location: "Munnar, Kerala",
    date: "15 Sep 2026", img: "onam-sadya-feast",
    includes: ["Pookalam flower rangoli", "26-dish banana-leaf sadya", "Boat race stories"],
    flags: ["Host-controlled", "Consent-based", "Verified"], type: "Festival", privacy: "Community Hosted",
    desc: "Kerala's harvest festival feast, shared on a banana leaf with a tea-hill host family.",
  },
  {
    id: "ev2", title: "Sarhul Spring Festival", host: "h4", location: "Ranchi, Jharkhand",
    date: "2 Apr 2027", img: "spring-flower-festival",
    includes: ["Sal-flower rituals", "Dhol procession", "Community feast"],
    flags: ["Host-controlled", "Open registration", "Verified"], type: "Festival", privacy: "Public",
    desc: "The Sarhul spring festival marking the sal trees' bloom, with a procession and shared community meal.",
  },
  {
    id: "ev3", title: "Karma Harvest Night", host: "h2", location: "West Singhbhum, Jharkhand",
    date: "20 Sep 2026", img: "harvest-night-drums",
    includes: ["Karam tree ritual", "Folk drumming", "Rice beer tasting"],
    flags: ["Host-controlled", "Consent-based", "Verified"], type: "Festival", privacy: "Community Hosted",
    desc: "An evening harvest ritual with drumming and dance around the Karam tree, hosted by the village council.",
  },
  {
    id: "ev6", title: "Losar Monastery New Year", host: "h11", location: "McLeod Ganj, Himachal Pradesh",
    date: "18 Feb 2027", img: "losar-monastery-festival",
    includes: ["Monastery prayer ceremony", "Masked cham dance", "Butter-sculpture display"],
    flags: ["Host-controlled", "Consent-based", "Verified"], type: "Festival", privacy: "Community Hosted",
    desc: "The Tibetan new year, marked with monastery rituals and a masked cham dance welcomed to a small group of respectful visitors.",
  },
  {
    id: "ev7", title: "Mahabalipuram Dance & Sculpture Festival", host: "h18", location: "Mahabalipuram, Tamil Nadu",
    date: "5 Jan 2027", img: "mahabalipuram-dance-festival",
    includes: ["Classical dance performances", "Open-air stone carving demos", "Shore temple lighting"],
    flags: ["Host-controlled", "Open registration", "Verified"], type: "Festival", privacy: "Public",
    desc: "An open-air classical dance festival staged against the 7th-century shore temples.",
  },
  {
    id: "ev8", title: "Lohri Bonfire Night", host: "h20", location: "Amritsar, Punjab",
    date: "13 Jan 2027", img: "lohri-bonfire-punjab",
    includes: ["Bonfire ritual", "Bhangra and folk drumming", "Sweets and roasted corn"],
    flags: ["Host-controlled", "Open registration", "Verified"], type: "Festival", privacy: "Public",
    desc: "A midwinter bonfire festival with Punjabi folk drumming and shared sweets around the fire.",
  },
  {
    id: "ev9", title: "Durga Puja Pandal Nights", host: "h21", location: "Kolkata, West Bengal",
    date: "9 Oct 2026", img: "durga-puja-pandal",
    includes: ["Pandal-hopping walk", "Dhunuchi dance", "Community feast"],
    flags: ["Host-controlled", "Open registration", "Verified"], type: "Festival", privacy: "Public",
    desc: "Kolkata's biggest festival, walked pandal to pandal with a local host as the city stays up all night.",
  },
];

const REQUESTS_SEED = [
  { id: "r1", visitor: "Aditi Rao", experience: "Munda Tribal Thali & Foraging Walk", date: "3 Sep 2026", status: "Pending" },
  { id: "r2", visitor: "Marco Silva", experience: "Traditional Wedding Experience", date: "12 Nov 2026", status: "Pending" },
  { id: "r3", visitor: "Priya Nair", experience: "Sohrai Wall Art Workshop", date: "28 Aug 2026", status: "Approved" },
  { id: "r4", visitor: "Tom Becker", experience: "Village Storytelling by Firelight", date: "30 Aug 2026", status: "Rejected" },
];

const INTEREST_OPTS = ["Nature", "Food", "Culture", "Crafts", "Heritage", "Relaxation", "Photography", "Family"];
const DURATION_OPTS = ["1 day", "2 days", "3 days", "5 days", "7+ days"];
const BUDGET_OPTS = ["Budget", "Moderate", "Premium"];
const GROUP_OPTS = ["Solo", "Couple", "Family", "Friends"];

// Placeholder photo (used only until a real photo is dropped in — see localImg).
function img(seed, w = 800, h = 600) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}
// Real photos live in /public/images/<seed>.jpg — drop a file in with the
// exact seed name and it's used automatically; nothing else to configure.
function localImg(seed) {
  return `/images/${seed}.jpg`;
}
function hostById(id) { return HOSTS.find((h) => h.id === id); }
function fmtINR(n) { return `₹${n.toLocaleString("en-IN")}`; }

/* Progressive image: tries the real photo at /public/images/<seed>.jpg first;
   if it's missing (404), falls back to a placeholder automatically — so the
   app never breaks while photos are being sourced. Shows a shimmering
   skeleton until the frame decodes, then cross-fades in. */
function Img({ seed, w = 800, h = 600, alt = "", className = "" }) {
  const [loaded, setLoaded] = useState(false);
  const [src, setSrc] = useState(() => localImg(seed));
  useEffect(() => { setSrc(localImg(seed)); setLoaded(false); }, [seed]);
  return (
    <>
      {!loaded && <div className="absolute inset-0 animate-[shimmer_1.6s_ease-in-out_infinite] bg-[linear-gradient(100deg,rgba(36,31,26,0.06)_30%,rgba(36,31,26,0.12)_50%,rgba(36,31,26,0.06)_70%)] bg-[length:200%_100%]" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => { if (src !== img(seed, w, h)) setSrc(img(seed, w, h)); }}
        className={`${className} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}

/* ------------------------------ PRIMITIVES -------------------------------- */

function Rating({ value, size = 14 }) {
  return (
    <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#241F1A]">
      <Star size={size} className="fill-[#E3A857] text-[#E3A857]" />
      {value.toFixed(1)}
    </span>
  );
}

function VerifiedBadge({ label = "Verified" }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#1F3D2E]/8 px-2.5 py-1 text-[11px] font-semibold text-[#1F3D2E]">
      <ShieldCheck size={12} /> {label}
    </span>
  );
}

function SaveButton({ active, onToggle, className = "" }) {
  return (
    <button
      onClick={onToggle}
      aria-label={active ? "Remove from saved" : "Save"}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur shadow-sm transition hover:scale-105 active:scale-95 ${className}`}
    >
      <Heart size={16} className={active ? "fill-[#C1633D] text-[#C1633D]" : "text-[#241F1A]"} />
    </button>
  );
}

function ThreadDivider() {
  return (
    <div className="my-2 flex justify-center" aria-hidden="true">
      <svg width="220" height="14" viewBox="0 0 220 14" className="text-[#C1633D]/40">
        <path d="M2 7 Q 20 -2, 38 7 T 74 7 T 110 7 T 146 7 T 182 7 T 218 7" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function Toasts({ toasts }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[100] flex flex-col items-center gap-2 px-4 sm:top-4">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto flex items-center gap-2 rounded-xl bg-[#241F1A] px-4 py-2.5 text-sm font-medium text-[#F6F1E4] shadow-lg animate-[toastIn_.28s_cubic-bezier(.22,.61,.36,1)]">
          <Check size={15} className="text-[#E3A857]" /> {t.msg}
        </div>
      ))}
    </div>
  );
}

function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 backdrop-blur-sm animate-[modalBackdropIn_.2s_ease] sm:items-center" onClick={onClose}>
      <div
        className={`max-h-[88vh] w-full ${wide ? "sm:max-w-xl" : "sm:max-w-md"} overflow-y-auto rounded-t-3xl bg-[#F6F1E4] p-6 shadow-2xl animate-[modalSheetIn_.32s_cubic-bezier(.22,.61,.36,1)] sm:rounded-3xl sm:animate-[modalCardIn_.28s_cubic-bezier(.22,.61,.36,1)]`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-[Fraunces] text-xl font-semibold text-[#241F1A]">{title}</h3>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full hover:bg-black/5"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon = Compass, title, sub }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#241F1A]/15 py-16 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-[#1F3D2E]/8"><Icon size={22} className="text-[#1F3D2E]" /></div>
      <p className="font-[Fraunces] text-lg text-[#241F1A]">{title}</p>
      {sub && <p className="max-w-xs text-sm text-[#241F1A]/60">{sub}</p>}
    </div>
  );
}

function Skeleton({ className }) {
  return <div className={`animate-pulse rounded-2xl bg-[#241F1A]/8 ${className}`} />;
}

function EmergingBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#E3A857] px-2.5 py-1 text-[10.5px] font-semibold text-[#241F1A]">
      <Sparkles size={11} /> Emerging Destination
    </span>
  );
}

const PRIVACY_META = {
  Public: { icon: Globe2, note: "Anyone can discover and request to join." },
  "Community Hosted": { icon: Users, note: "Visible to selected visitors — request required." },
  Private: { icon: ShieldAlert, note: "Not publicly listed. Host approval required." },
};

function PrivacyBadge({ level, size = 11 }) {
  const meta = PRIVACY_META[level] || PRIVACY_META.Private;
  const Icon = meta.icon;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#241F1A]/8 px-2.5 py-1 text-[10.5px] font-semibold text-[#241F1A]/75">
      <Icon size={size} /> {level}
    </span>
  );
}

// "Place → Culture → People": pulls food, craft, culture and community
// experiences from the same district (falling back to nearby ones) so any
// destination page can show what's culturally reachable from that spot.
function CultureNearYou({ location, openExperience }) {
  const loc = (location || "").split(",")[0].trim();
  const strands = [
    { cat: "Food", icon: Utensils, label: "Local Food" },
    { cat: "Crafts", icon: Palette, label: "Artisan Workshop" },
    { cat: "Culture", icon: MessageCircle, label: "Folk Performance" },
    { cat: "Community", icon: Users, label: "Community Experience" },
  ];
  return (
    <section className="mt-8 rounded-3xl bg-[#1F3D2E] p-6 text-[#F6F1E4] sm:p-7">
      <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[#E3A857]">Place → Culture → People</p>
      <h3 className="mt-1 font-[Fraunces] text-[19px] font-semibold">Experience the Culture Around You</h3>
      <p className="mt-1.5 text-[13px] text-[#F6F1E4]/65">Within this region, not just the view — the people and traditions nearby.</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {strands.map(({ cat, icon: Icon, label }) => {
          const match =
            EXPERIENCES.find((e) => e.category === cat && e.location.includes(loc)) ||
            EXPERIENCES.find((e) => e.category === cat);
          return (
            <button
              key={cat}
              onClick={() => match && openExperience && openExperience(match)}
              className="rounded-2xl bg-white/8 p-3.5 text-left transition hover:bg-white/14"
            >
              <Icon size={16} className="text-[#E3A857]" />
              <p className="mt-2 text-[12.5px] font-semibold leading-tight">{label}</p>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-[#F6F1E4]/55">{match?.title || label}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------ CARDS -------------------------------- */

function DestinationCard({ d, saved, onToggleSave, onOpen }) {
  return (
    <div className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(36,31,26,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(36,31,26,0.14)]" onClick={() => onOpen(d)}>
      <div className="relative h-44 overflow-hidden">
        <Img seed={d.img} alt={d.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <SaveButton active={saved} onToggle={(e) => { e.stopPropagation(); onToggleSave(d.id); }} className="absolute right-3 top-3" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#1F3D2E]">{d.district}, {d.state}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-[Fraunces] text-[17px] font-semibold leading-tight text-[#241F1A]">{d.name}</h4>
          <Rating value={d.rating} />
        </div>
        <p className="mt-1.5 line-clamp-2 text-[13px] text-[#241F1A]/60">{d.blurb}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {d.tags.map((t) => <span key={t} className="rounded-full bg-[#C1633D]/10 px-2 py-0.5 text-[11px] font-medium text-[#C1633D]">{t}</span>)}
        </div>
      </div>
    </div>
  );
}

function ExperienceCard({ e, saved, onToggleSave, onOpen }) {
  const h = hostById(e.host);
  return (
    <div className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(36,31,26,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(36,31,26,0.14)]" onClick={() => onOpen(e)}>
      <div className="relative h-40 overflow-hidden">
        <Img seed={e.img} alt={e.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <SaveButton active={saved} onToggle={(ev) => { ev.stopPropagation(); onToggleSave(e.id); }} className="absolute right-3 top-3" />
        <span className="absolute left-3 top-3 rounded-full bg-[#1F3D2E] px-2.5 py-1 text-[11px] font-semibold text-[#F6F1E4]">{e.category}</span>
      </div>
      <div className="p-4">
        <h4 className="font-[Fraunces] text-[16px] font-semibold leading-snug text-[#241F1A]">{e.title}</h4>
        <p className="mt-1 flex items-center gap-1 text-[12.5px] text-[#241F1A]/55"><User size={12} /> {h?.name} · <MapPin size={12} /> {e.location}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="flex items-center gap-1 text-[12.5px] text-[#241F1A]/60"><Clock size={12} /> {e.duration}</span>
          <Rating value={e.rating} />
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-[#241F1A]/8 pt-3">
          <span className="font-[Fraunces] text-[15px] font-semibold text-[#1F3D2E]">{fmtINR(e.price)}</span>
          <span className="flex items-center gap-1 text-[12.5px] font-semibold text-[#C1633D]">View <ArrowRight size={13} /></span>
        </div>
      </div>
    </div>
  );
}

function HostCard({ h, onOpen }) {
  return (
    <div className="cursor-pointer rounded-2xl bg-white p-4 text-center shadow-[0_1px_2px_rgba(36,31,26,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(36,31,26,0.14)]" onClick={() => onOpen(h)}>
      <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full">
        <Img seed={h.img} w={200} h={200} alt={h.name} className="h-full w-full object-cover" />
      </div>
      <h4 className="mt-3 font-[Fraunces] text-[16px] font-semibold text-[#241F1A]">{h.name}</h4>
      <p className="text-[12.5px] text-[#C1633D]">{h.role}</p>
      <p className="mt-1 flex items-center justify-center gap-1 text-[12px] text-[#241F1A]/55"><MapPin size={11} /> {h.location}</p>
      <div className="mt-2 flex items-center justify-center gap-2 text-[12px] text-[#241F1A]/60">
        <Globe2 size={12} /> {h.langs.join(", ")}
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <Rating value={h.rating} />
        <span className="text-[12px] text-[#241F1A]/50">{h.experiences} experiences</span>
      </div>
      <div className="mt-3"><VerifiedBadge /></div>
    </div>
  );
}

function EventCard({ ev, onOpen }) {
  const h = hostById(ev.host);
  return (
    <div className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(36,31,26,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(36,31,26,0.14)]" onClick={() => onOpen(ev)}>
      <div className="relative h-40 overflow-hidden">
        <Img seed={ev.img} alt={ev.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-[#C1633D] px-2.5 py-1 text-[11px] font-semibold text-white transition active:scale-[0.97]">{ev.type}</span>
        {ev.privacy !== "Public" && (
          <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white/90"><ShieldAlert size={13} className="text-[#C1633D]" /></span>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-[Fraunces] text-[16px] font-semibold leading-snug text-[#241F1A]">{ev.title}</h4>
        <p className="mt-1 flex items-center gap-1 text-[12.5px] text-[#241F1A]/55"><MapPin size={12} /> {ev.location} · <CalendarDays size={12} /> {ev.date}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <PrivacyBadge level={ev.privacy} />
          {ev.flags.map((f) => <span key={f} className="rounded-full bg-[#1F3D2E]/8 px-2 py-0.5 text-[10.5px] font-medium text-[#1F3D2E]">{f}</span>)}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-[#241F1A]/8 pt-3">
          <span className="text-[12.5px] text-[#241F1A]/55">Hosted by {h?.name}</span>
          <span className="flex items-center gap-1 text-[12.5px] font-semibold text-[#C1633D]">Details <ArrowRight size={13} /></span>
        </div>
      </div>
    </div>
  );
}

const MAP_POSITIONS = [[10,78],[26,32],[46,58],[64,22],[80,66],[92,40],[54,84],[35,90],[70,88],[18,50]];

function MapPlaceholder({ height = "h-56", points, onSelect }) {
  const [active, setActive] = useState(null);
  const pins = points && points.length ? points : null;
  return (
    <div className={`relative ${height} overflow-hidden rounded-2xl bg-[#1F3D2E]`}>
      <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 400 240" preserveAspectRatio="none">
        <path d="M20 200 Q 100 40, 200 120 T 380 40" stroke="#E3A857" strokeWidth="2" fill="none" strokeDasharray="4 6" />
      </svg>
      {pins ? (
        pins.map((d, i) => {
          const [xPct, yPct] = MAP_POSITIONS[i % MAP_POSITIONS.length];
          return (
            <button
              key={d.id}
              onClick={() => { setActive(active?.id === d.id ? null : d); onSelect && onSelect(d); }}
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition hover:scale-110"
              aria-label={d.name}
            >
              <span className={`grid h-6 w-6 place-items-center rounded-full border-2 border-white shadow-lg ${active?.id === d.id ? "bg-[#C1633D]" : "bg-[#E3A857]"}`}>
                <MapPin size={12} className="text-[#241F1A]" />
              </span>
            </button>
          );
        })
      ) : (
        [[40,190],[130,90],[220,130],[320,60]].map(([x,y],i)=>(
          <div key={i} style={{ left: `${(x/400)*100}%`, top: `${(y/240)*100}%` }} className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E3A857]" />
        ))
      )}
      {active && (
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xl sm:left-3 sm:right-auto sm:w-64">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl"><Img seed={active.img} w={100} h={100} className="h-full w-full object-cover" alt={active.name} /></div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-[#241F1A]">{active.name}</p>
            <p className="text-[11px] text-[#C1633D]">{active.tags?.[0] || "Destination"}</p>
          </div>
          <button onClick={() => onSelect && onSelect(active)} className="whitespace-nowrap text-[11.5px] font-semibold text-[#1F3D2E]">Explore →</button>
        </div>
      )}
      {!pins && (
        <div className="absolute inset-0 grid place-items-center">
          <span className="rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-[#1F3D2E]">Map view — prototype placeholder</span>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ NAVIGATION -------------------------------- */

const NAV_LINKS = [
  { key: "explore", label: "Explore" },
  { key: "experiences", label: "Experiences" },
  { key: "food", label: "Food" },
  { key: "events", label: "Events" },
  { key: "plan-trip", label: "Plan Trip" },
  { key: "communities", label: "Communities" },
];

function Logo({ onClick }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 28 28">
        <path d="M14 2C8 8 5 12 5 17a9 9 0 0018 0c0-5-3-9-9-15z" fill="#1F3D2E" />
        <path d="M14 8v16" stroke="#E3A857" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M14 12c-2.5 0-4 1.5-4 3M14 16c2.5 0 4 1.5 4 3" stroke="#E3A857" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </svg>
      <span className="font-[Fraunces] text-[19px] font-semibold tracking-tight text-[#241F1A]">BharatRoots</span>
    </button>
  );
}

function TopNav({ route, go, savedCount, onOpenSearch, notifOpen, setNotifOpen, profileOpen, setProfileOpen }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#241F1A]/8 bg-[#F6F1E4]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo onClick={() => go("home")} />
          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.key}
                onClick={() => go(l.key)}
                className={`text-[14px] font-medium transition ${route === l.key ? "text-[#1F3D2E] font-semibold" : "text-[#241F1A]/65 hover:text-[#241F1A]"}`}
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button onClick={onOpenSearch} className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/5" aria-label="Search"><Search size={18} /></button>
          <button onClick={() => go("saved")} className="relative hidden h-9 w-9 place-items-center rounded-full hover:bg-black/5 sm:grid" aria-label="Saved">
            <Bookmark size={18} />
            {savedCount > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#C1633D] text-[9px] font-bold text-white">{savedCount}</span>}
          </button>
          <div className="relative hidden sm:block">
            <button onClick={() => setNotifOpen(!notifOpen)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/5" aria-label="Notifications"><Bell size={18} /></button>
            {notifOpen && (
              <div className="absolute right-0 top-11 w-72 rounded-2xl bg-white p-3 shadow-xl">
                <p className="px-1 pb-2 text-[13px] font-semibold text-[#241F1A]">Notifications</p>
                <div className="space-y-1 text-[13px] text-[#241F1A]/70">
                  <p className="rounded-lg px-2 py-2 hover:bg-black/5">Your request for Sohrai Wall Art Workshop was approved.</p>
                  <p className="rounded-lg px-2 py-2 hover:bg-black/5">New host near Netarhat just joined BharatRoots.</p>
                </div>
              </div>
            )}
          </div>
          <div className="relative">
            <button onClick={() => setProfileOpen(!profileOpen)} className="grid h-9 w-9 place-items-center rounded-full bg-[#1F3D2E]/10" aria-label="Profile"><User size={17} className="text-[#1F3D2E]" /></button>
            {profileOpen && (
              <div className="absolute right-0 top-11 w-52 rounded-2xl bg-white p-2 shadow-xl">
                {[["profile","My profile"],["saved","Saved"],["trip","My journey"],["host","Host dashboard"]].map(([k,l])=>(
                  <button key={k} onClick={() => { go(k); setProfileOpen(false); }} className="block w-full rounded-lg px-3 py-2 text-left text-[13.5px] text-[#241F1A] hover:bg-black/5">{l}</button>
                ))}
              </div>
            )}
          </div>
          <button onClick={() => go("become-host")} className="ml-1 hidden rounded-full bg-[#1F3D2E] px-4 py-2 text-[13.5px] font-semibold text-[#F6F1E4] transition hover:bg-[#183024] md:block">Become a Host</button>
          <button onClick={() => go("explore")} className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/5 md:hidden" aria-label="Menu"><Menu size={18} /></button>
        </div>
      </div>
    </header>
  );
}

function MobileNav({ route, go }) {
  const items = [
    { key: "home", label: "Home", icon: HomeIcon },
    { key: "explore", label: "Explore", icon: Compass },
    { key: "plan-trip", label: "Plan", icon: Route },
    { key: "saved", label: "Saved", icon: Bookmark },
    { key: "profile", label: "Profile", icon: User },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#241F1A]/10 bg-[#F6F1E4]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] sm:hidden">
      <div className="flex items-center justify-around py-2">
        {items.map(({ key, label, icon: Icon }) => {
          const active = route === key;
          return (
            <button key={key} onClick={() => go(key)} className="flex flex-col items-center gap-0.5 px-3 py-1">
              <Icon size={20} className={active ? "text-[#1F3D2E]" : "text-[#241F1A]/45"} />
              <span className={`text-[10.5px] font-medium ${active ? "text-[#1F3D2E]" : "text-[#241F1A]/45"}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function Footer({ go }) {
  return (
    <footer className="border-t border-[#241F1A]/10 bg-[#241F1A] px-4 py-12 text-[#F6F1E4] sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <div className="flex items-center gap-2">
              <svg width="26" height="26" viewBox="0 0 28 28"><path d="M14 2C8 8 5 12 5 17a9 9 0 0018 0c0-5-3-9-9-15z" fill="#E3A857" /></svg>
              <span className="font-[Fraunces] text-[18px] font-semibold">BharatRoots</span>
            </div>
            <p className="mt-2 max-w-xs text-[13px] text-[#F6F1E4]/60">Discover Places. Experience Culture. Empower Communities.</p>
            <span className="mt-4 inline-block rounded-full border border-[#F6F1E4]/20 px-3 py-1 text-[11px] font-medium text-[#F6F1E4]/70">Prototype — SIH 2026</span>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-[13px] text-[#F6F1E4]/70 sm:grid-cols-4">
            {["explore","experiences","food","events","plan-trip","become-host","responsible","about"].map((k)=>(
              <button key={k} onClick={()=>go(k)} className="text-left capitalize hover:text-[#F6F1E4]">{k.replace("-"," ")}</button>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center gap-2 border-t border-[#F6F1E4]/10 pt-6 text-center">
          <p className="font-[Fraunces] text-[15px] text-[#F6F1E4]/80">Built for Bharat. Rooted in every state.</p>
          <button onClick={() => go("demo")} className="text-[10.5px] text-[#F6F1E4]/25 hover:text-[#F6F1E4]/50">SIH jury demo control</button>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------ SEARCH -------------------------------- */

const DEFAULT_SUGGESTIONS = ["tribal food", "backwaters in Kerala", "tribal art", "folk music", "Rajasthan festivals", "local experiences"];

// Returns a small set of typed result-groups, mimicking an intent-aware
// search-as-you-type dropdown. Prototype simulation only — no real model.
function suggestionGroups(q) {
  if (!q || q.trim().length < 2) return null;
  const { location, interests } = parseIntent(q);
  const groups = [];
  if (interests.includes("Food") || /food|thali|eat|kitchen/i.test(q)) groups.push({ icon: "🍛", label: "Food Experiences", items: EXPERIENCES.filter((e) => e.category === "Food").slice(0, 2).map((e) => e.title) });
  if (interests.length || location) groups.push({ icon: "🏡", label: "Local Hosts", items: HOSTS.slice(0, 2).map((h) => `${h.name} · ${h.role}`) });
  groups.push({ icon: "📍", label: "Nearby Destinations", items: DESTINATIONS.filter((d) => !location || d.district.toLowerCase().includes(location.toLowerCase())).slice(0, 2).map((d) => d.name) });
  if (interests.includes("Culture") || interests.includes("Festivals") || /cultur|festival|dance|story/i.test(q)) groups.push({ icon: "🎭", label: "Cultural Experiences", items: EXPERIENCES.filter((e) => e.category === "Culture").slice(0, 2).map((e) => e.title) });
  return groups.slice(0, 4);
}

function SearchOverlay({ open, onClose, query, setQuery, onSubmit }) {
  if (!open) return null;
  const groups = suggestionGroups(query);
  return (
    <div className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="mx-auto mt-16 max-w-xl px-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-2xl">
          <Search size={18} className="text-[#241F1A]/50" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSubmit()}
            placeholder='Try "tribal food", "waterfalls", "folk dance"...'
            className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#241F1A]/40"
          />
          <button onClick={onClose}><X size={18} className="text-[#241F1A]/50" /></button>
        </div>

        {groups ? (
          <div className="mt-3 rounded-2xl bg-white/95 p-3 shadow-xl">
            <p className="mb-2 flex items-center gap-1.5 px-1 text-[11.5px] font-semibold text-[#C1633D]"><Sparkles size={12} /> Smart Search</p>
            <div className="space-y-2.5">
              {groups.map((g) => (
                <div key={g.label}>
                  <p className="px-1 text-[11.5px] font-semibold text-[#241F1A]/50">{g.icon} {g.label}</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <button key={it} onClick={() => onSubmit(query)} className="rounded-full bg-[#1F3D2E]/6 px-2.5 py-1 text-[12px] font-medium text-[#241F1A]/75 hover:bg-[#1F3D2E]/12">{it}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {DEFAULT_SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => { setQuery(s); onSubmit(s); }} className="rounded-full bg-white/80 px-3 py-1.5 text-[12.5px] font-medium text-[#241F1A]/70 hover:bg-white">{s}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ ONBOARDING -------------------------------- */

function OnboardingModal({ open, onClose, onSelect }) {
  const [picked, setPicked] = useState(null);
  return (
    <Modal open={open} onClose={onClose} title="What kind of traveler are you?" wide>
      <p className="-mt-2 mb-4 text-[13px] text-[#241F1A]/60">This helps us surface experiences you'll actually want — a proposed personalization feature.</p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {PERSONAS.map((p) => (
          <button
            key={p.key}
            onClick={() => setPicked(p)}
            className={`rounded-2xl border px-3 py-4 text-center transition ${picked?.key === p.key ? "border-[#1F3D2E] bg-[#1F3D2E] text-white" : "border-[#241F1A]/12 bg-white text-[#241F1A]/80 hover:border-[#1F3D2E]/40"}`}
          >
            <span className="block text-[20px]">{p.icon}</span>
            <span className="mt-1.5 block text-[12.5px] font-semibold">{p.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-5 flex gap-2.5">
        <button onClick={onClose} className="flex-1 rounded-full border border-[#241F1A]/15 py-2.5 text-[13.5px] font-medium text-[#241F1A]/70">Skip for now</button>
        <button
          disabled={!picked}
          onClick={() => onSelect(picked)}
          className="flex-1 rounded-full bg-[#C1633D] py-2.5 text-[13.5px] font-semibold text-white disabled:opacity-40 transition active:scale-[0.97]"
        >
          Save preference
        </button>
      </div>
    </Modal>
  );
}

/* ------------------------------ HOME -------------------------------- */

function Home({ go, query, setQuery, onSubmitSearch, savedIds, toggleSave, openDestination, openExperience, persona }) {
  const recommended = persona
    ? EXPERIENCES.filter((e) => persona.match.includes(e.category)).slice(0, 4)
    : [];
  const hiddenGems = DESTINATIONS.filter((d) => d.emerging);

  // Cycle through region-spanning search examples in the hero placeholder.
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPlaceholderIdx((i) => (i + 1) % HERO_SEARCH_EXAMPLES.length), 3000);
    return () => clearInterval(t);
  }, []);
  const heroPlaceholder = HERO_SEARCH_EXAMPLES[placeholderIdx];

  // Group existing destinations by broad region for the "Explore India by
  // Region" section — regions without live data yet show as Coming Soon.
  const regionShowcase = INDIA_REGIONS.map((r) => ({
    ...r,
    destinations: DESTINATIONS.filter((d) => r.states.includes(d.state)).slice(0, 3),
  }));
  return (
    <div>
      <section className="relative overflow-hidden bg-[#1F3D2E] px-4 pb-16 pt-16 text-[#F6F1E4] sm:px-6 sm:pt-24">
        <svg className="pointer-events-none absolute -right-24 -top-24 opacity-10" width="500" height="500" viewBox="0 0 500 500">
          <path d="M250 40C150 140 90 220 90 300a160 160 0 00320 0c0-80-60-160-160-260z" fill="#E3A857" />
        </svg>
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-[#E3A857]"><Leaf size={12} /> {new Set(DESTINATIONS.map((d) => d.state)).size} states — Live ecosystem</span>
          <h1 className="mt-5 font-[Fraunces] text-[34px] font-semibold leading-[1.1] sm:text-[52px]">Don't Just Visit India.<br />Experience It.</h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] text-[#F6F1E4]/70 sm:text-[17px]">Discover India's landscapes, food, traditions, festivals and communities through one smart tourism platform.</p>
          <div className="mx-auto mt-8 flex max-w-lg items-center gap-2 rounded-2xl bg-white p-2 shadow-xl">
            <Search size={18} className="ml-2 text-[#241F1A]/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSubmitSearch()}
              placeholder={heroPlaceholder}
              className="flex-1 bg-transparent px-1 py-2 text-[14px] text-[#241F1A] outline-none placeholder:text-[#241F1A]/40"
            />
            <button onClick={() => onSubmitSearch()} className="rounded-xl bg-[#C1633D] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#a8532f] transition active:scale-[0.97]">Search</button>
          </div>
          <div className="mx-auto mt-6 flex max-w-lg flex-wrap justify-center gap-2">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => go("explore", { category: c })} className="rounded-full border border-white/20 px-3.5 py-1.5 text-[12.5px] font-medium text-[#F6F1E4]/85 hover:bg-white/10">{c}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Start with what you love</p>
        <h2 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Discover by Interest</h2>
        <ThreadDivider />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {DISCOVER_CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => go("explore", { category: c.key })}
              className="group flex flex-col items-start rounded-2xl bg-white p-4 text-left shadow-[0_1px_2px_rgba(36,31,26,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(36,31,26,0.12)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1F3D2E]/8 text-[19px]">{c.icon}</span>
              <p className="mt-3 font-[Fraunces] text-[15.5px] font-semibold text-[#241F1A]">{c.title}</p>
              <p className="mt-1 text-[11.5px] leading-snug text-[#241F1A]/55">{c.sub}</p>
              <span className="mt-2.5 flex items-center gap-1 text-[11.5px] font-semibold text-[#C1633D] opacity-0 transition group-hover:opacity-100">Explore <ChevronRight size={12} /></span>
            </button>
          ))}
        </div>
      </section>

      {recommended.length > 0 && (
        <section className="bg-white px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">{persona.icon} Because you're a {persona.label}</p>
            <h2 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Recommended For You</h2>
            <ThreadDivider />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recommended.map((e) => (
                <ExperienceCard key={e.id} e={e} saved={savedIds.has(e.id)} onToggleSave={toggleSave} onOpen={openExperience} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Where to begin</p>
            <h2 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Featured destinations</h2>
          </div>
          <button onClick={() => go("explore")} className="hidden items-center gap-1 text-[13.5px] font-semibold text-[#1F3D2E] sm:flex">See all <ChevronRight size={15} /></button>
        </div>
        <ThreadDivider />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.slice(0, 8).map((d) => (
            <DestinationCard key={d.id} d={d} saved={savedIds.has(d.id)} onToggleSave={toggleSave} onOpen={openDestination} />
          ))}
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Beyond the usual trail</p>
          <h2 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Go Beyond the Famous Places</h2>
          <p className="mt-1 max-w-lg text-[13.5px] text-[#241F1A]/60">Lesser-known destinations and community experiences, so travel spreads beyond the same few landmarks.</p>
          <ThreadDivider />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hiddenGems.map((d) => (
              <div key={d.id} className="relative">
                <DestinationCard d={d} saved={savedIds.has(d.id)} onToggleSave={toggleSave} onOpen={openDestination} />
                <div className="absolute left-3 top-11"><EmergingBadge /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Live with a host, not a hotel</p>
          <h2 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Cultural experiences</h2>
          <ThreadDivider />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCES.slice(0, 4).map((e) => (
              <ExperienceCard key={e.id} e={e} saved={savedIds.has(e.id)} onToggleSave={toggleSave} onOpen={openExperience} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[#C1633D]/10 p-8 sm:grid-cols-2 sm:p-12">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C1633D] px-3 py-1 text-[11px] font-semibold text-white transition active:scale-[0.97]"><Sparkles size={12} /> AI Trip Planner</span>
            <h3 className="mt-4 font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Let BharatRoots plan your journey</h3>
            <p className="mt-2 text-[14px] text-[#241F1A]/65">Tell us what you love and how long you have — we'll thread together experiences, food and destinations into a route.</p>
            <button onClick={() => go("plan-trip")} className="mt-5 flex items-center gap-1.5 rounded-full bg-[#1F3D2E] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#183024] transition active:scale-[0.97]">Plan my trip <ArrowRight size={15} /></button>
          </div>
          <MapPlaceholder height="h-48" />
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Live Across Bharat</p>
            <h2 className="mx-auto mt-2 max-w-xl font-[Fraunces] text-[24px] font-semibold text-[#241F1A]">A growing pan-India ecosystem — connecting landscapes, indigenous traditions, local food and community experiences region by region.</h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {regionShowcase.map((r) => (
              <div key={r.key} className="rounded-2xl border border-[#241F1A]/8 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-[Fraunces] text-[16px] font-semibold text-[#241F1A]">{r.label}</h3>
                  {r.destinations.length === 0 ? (
                    <span className="rounded-full bg-[#241F1A]/6 px-2.5 py-1 text-[10.5px] font-medium text-[#241F1A]/50">Coming Soon</span>
                  ) : (
                    <span className="rounded-full bg-[#1F3D2E]/8 px-2.5 py-1 text-[10.5px] font-semibold text-[#1F3D2E]">Active</span>
                  )}
                </div>
                {r.destinations.length === 0 ? (
                  <p className="mt-2 text-[13px] text-[#241F1A]/55">Destinations and hosts from this region are being onboarded next.</p>
                ) : (
                  <ul className="mt-2 space-y-1">
                    {r.destinations.map((d) => (
                      <li key={d.id} className="flex items-center gap-1.5 text-[13px] text-[#241F1A]/65">
                        <MapPin size={11} className="shrink-0 text-[#C1633D]" /> {d.name} <span className="text-[#241F1A]/40">· {d.state}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <p className="mt-8 text-center font-[Fraunces] text-[17px] text-[#241F1A]">Built for Bharat. Rooted in every state.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-col items-start gap-5 rounded-3xl bg-[#1F3D2E]/6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#1F3D2E]/10">
            <Leaf size={20} className="text-[#1F3D2E]" />
          </div>
          <div>
            <span className="rounded-full bg-[#1F3D2E]/10 px-3 py-1 text-[11px] font-semibold text-[#1F3D2E]">Starting With Jharkhand</span>
            <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-[#241F1A]/65">BharatRoots is being built as a nationwide platform. Jharkhand is our initial Smart India Hackathon implementation and pilot region — where the deepest set of destinations, hosts and experiences are live first — before onboarding the rest of the country region by region.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ EXPLORE -------------------------------- */

function Explore({ initialFilters, savedIds, toggleSave, openDestination }) {
  const [q, setQ] = useState(initialFilters?.q || "");
  const [region, setRegion] = useState("All");
  const [state, setState] = useState("All");
  const [district, setDistrict] = useState("All");
  const [cat, setCat] = useState(initialFilters?.category || "All");
  const [budget, setBudget] = useState("Any");
  const [duration, setDuration] = useState("Any");
  const [minRating, setMinRating] = useState("Any");
  const [communityOnly, setCommunityOnly] = useState(false);
  const [sort, setSort] = useState("Recommended");
  const [view, setView] = useState("list");
  const [loading, setLoading] = useState(true);
  const intent = useMemo(() => parseIntent(initialFilters?.q), [initialFilters?.q]);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 500); return () => clearTimeout(t); }, []);

  const regionOptions = ["All", ...INDIA_REGIONS.map((r) => r.label)];
  const states = ["All", ...new Set(
    DESTINATIONS.filter((d) => region === "All" || regionOfState(d.state) === region).map((d) => d.state)
  )];
  const districts = ["All", ...new Set(DESTINATIONS.filter((d) => (region === "All" || regionOfState(d.state) === region) && (state === "All" || d.state === state)).map((d) => d.district))];

  const results = useMemo(() => {
    let r = DESTINATIONS.filter((d) =>
      (region === "All" || regionOfState(d.state) === region) &&
      (state === "All" || d.state === state) &&
      (district === "All" || d.district === district) &&
      (cat === "All" || d.tags.includes(cat)) &&
      (budget === "Any" || d.budget === budget) &&
      (duration === "Any" || d.duration === duration) &&
      (minRating === "Any" || d.rating >= parseFloat(minRating)) &&
      (!communityOnly || d.tags.includes("Community")) &&
      (q === "" || d.name.toLowerCase().includes(q.toLowerCase()) || d.blurb.toLowerCase().includes(q.toLowerCase()) || d.tags.some(t=>t.toLowerCase().includes(q.toLowerCase())) || d.state.toLowerCase().includes(q.toLowerCase()))
    );
    if (sort === "Highest rated") r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "Popular") r = [...r].sort((a, b) => b.rating - a.rating).reverse();
    if (sort === "New experiences") r = [...r].slice().reverse();
    return r;
  }, [q, region, state, district, cat, budget, duration, minRating, communityOnly, sort]);

  const relatedExperiences = useMemo(() => {
    if (!intent.interests.length) return [];
    return EXPERIENCES.filter((e) => intent.interests.includes(e.category)).slice(0, 4);
  }, [intent]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">Explore India</h1>
      <p className="mt-1 text-[14px] text-[#241F1A]/60">Find places, people and experiences worth discovering — {results.length} destinations across {new Set(DESTINATIONS.map((d) => d.state)).size} states.</p>

      {initialFilters?.q && (intent.interests.length > 0 || intent.location) && (
        <div className="mt-5 rounded-2xl bg-[#1F3D2E]/6 p-4">
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#C1633D]"><Sparkles size={12} /> Smart Search — interpreting "{initialFilters.q}"</p>
          <p className="mt-1 text-[13px] text-[#241F1A]/70">
            {intent.location && <>Location: <b className="font-semibold text-[#241F1A]">{intent.location}</b>{intent.interests.length ? " · " : ""}</>}
            {intent.interests.length > 0 && <>Interests: <b className="font-semibold text-[#241F1A]">{intent.interests.join(" + ")}</b></>}
          </p>
          {relatedExperiences.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="text-[12px] text-[#241F1A]/50">Recommended for you:</span>
              {relatedExperiences.map((e) => (
                <span key={e.id} className="rounded-full bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#241F1A]/75 shadow-sm">{e.title}</span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-sm">
        <Search size={17} className="text-[#241F1A]/40" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search destinations, culture, food..." className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-[#241F1A]/40" />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <select value={region} onChange={(e) => { setRegion(e.target.value); setState("All"); setDistrict("All"); }} className="rounded-full border border-[#241F1A]/12 bg-white px-3.5 py-2 text-[13px] font-medium text-[#241F1A]">
          {regionOptions.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select value={state} onChange={(e) => { setState(e.target.value); setDistrict("All"); }} className="rounded-full border border-[#241F1A]/12 bg-white px-3.5 py-2 text-[13px] font-medium text-[#241F1A]">
          {states.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="rounded-full border border-[#241F1A]/12 bg-white px-3.5 py-2 text-[13px] font-medium text-[#241F1A]">
          {districts.map((d) => <option key={d}>{d}</option>)}
        </select>
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-full px-3.5 py-2 text-[13px] font-medium ${cat === c ? "bg-[#1F3D2E] text-white" : "bg-white text-[#241F1A]/70 border border-[#241F1A]/10"}`}>{c}</button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <select value={budget} onChange={(e) => setBudget(e.target.value)} className="rounded-full border border-[#241F1A]/12 bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#241F1A]/75">
          {["Any", ...BUDGET_OPTS].map((b) => <option key={b}>{b === "Any" ? "Budget: Any" : b}</option>)}
        </select>
        <select value={duration} onChange={(e) => setDuration(e.target.value)} className="rounded-full border border-[#241F1A]/12 bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#241F1A]/75">
          {["Any", "Half day", "1 day", "2+ days"].map((d) => <option key={d}>{d === "Any" ? "Duration: Any" : d}</option>)}
        </select>
        <select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="rounded-full border border-[#241F1A]/12 bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#241F1A]/75">
          {["Any", "4.5", "4.7", "4.8"].map((r) => <option key={r} value={r}>{r === "Any" ? "Rating: Any" : `${r}+ rating`}</option>)}
        </select>
        <button
          onClick={() => setCommunityOnly((v) => !v)}
          className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-medium ${communityOnly ? "bg-[#1F3D2E] text-white" : "bg-white text-[#241F1A]/70 border border-[#241F1A]/10"}`}
        >
          <Users size={13} /> Community-hosted only
        </button>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#241F1A]/8 pt-4">
        <div className="flex items-center gap-1 rounded-full bg-white p-1 shadow-sm">
          <button onClick={() => setView("list")} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium ${view === "list" ? "bg-[#1F3D2E] text-white" : "text-[#241F1A]/60"}`}><LayoutGrid size={13} /> List</button>
          <button onClick={() => setView("map")} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium ${view === "map" ? "bg-[#1F3D2E] text-white" : "text-[#241F1A]/60"}`}><MapIcon size={13} /> Map</button>
        </div>
        <div className="flex items-center gap-1.5 text-[13px] text-[#241F1A]/60"><ListFilter size={14} />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent font-medium text-[#241F1A] outline-none">
            {["Recommended", "Popular", "Nearby", "Highest rated", "New experiences"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-64" />)}
          </div>
        ) : view === "map" ? (
          results.length === 0 ? (
            <EmptyState title="No destinations match yet" sub="Try a different district, category or search term." />
          ) : (
            <MapPlaceholder height="h-96" points={results} onSelect={openDestination} />
          )
        ) : results.length === 0 ? (
          <EmptyState title="No destinations match yet" sub="Try a different district, category or search term." />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((d) => <DestinationCard key={d.id} d={d} saved={savedIds.has(d.id)} onToggleSave={toggleSave} onOpen={openDestination} />)}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ EXPERIENCES LIST + DETAIL -------------------------------- */

function ExperiencesList({ savedIds, toggleSave, openExperience }) {
  const [cat, setCat] = useState("All");
  const results = EXPERIENCES.filter((e) => cat === "All" || e.category === cat);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">Cultural Experiences</h1>
      <p className="mt-1 text-[14px] text-[#241F1A]/60">Hosted directly by the people who live these traditions.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-full px-3.5 py-2 text-[13px] font-medium ${cat === c ? "bg-[#1F3D2E] text-white" : "bg-white text-[#241F1A]/70 border border-[#241F1A]/10"}`}>{c}</button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((e) => <ExperienceCard key={e.id} e={e} saved={savedIds.has(e.id)} onToggleSave={toggleSave} onOpen={openExperience} />)}
      </div>
    </div>
  );
}

function ExperienceDetail({ e, saved, onToggleSave, onBack, onRequest, kind = "experience", openExperience }) {
  const h = hostById(e.host);
  const isDest = kind === "destination";
  const ctaLabel = isDest ? "Add to Trip" : "Request to Join";
  const thingsToExperience = isDest
    ? [
        { icon: TreePine, label: "Nature exploration" },
        { icon: Utensils, label: "Local food nearby" },
        { icon: MessageCircle, label: "Nearby cultural experience" },
        { icon: Camera, label: "Photography" },
        { icon: Users, label: "Community experience" },
      ]
    : null;
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <button onClick={onBack} className="mb-4 flex items-center gap-1 text-[13.5px] font-medium text-[#241F1A]/60 hover:text-[#241F1A]"><ChevronLeft size={16} /> Back</button>
      <div className="relative h-64 overflow-hidden rounded-3xl sm:h-80">
        <Img seed={e.img} w={1200} h={700} alt={e.title} className="h-full w-full object-cover" />
        <SaveButton active={saved} onToggle={() => onToggleSave(e.id)} className="absolute right-4 top-4" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <span className="rounded-full bg-[#1F3D2E]/10 px-2.5 py-1 text-[11.5px] font-semibold text-[#1F3D2E]">{e.category}</span>
          <h1 className="mt-3 font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">{e.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-[13.5px] text-[#241F1A]/60">
            <Rating value={e.rating} /> <span>·</span>
            <span className="flex items-center gap-1"><MapPin size={13} /> {e.location}</span> <span>·</span>
            <span className="flex items-center gap-1"><Clock size={13} /> {isDest ? `Suggested visit: ${e.duration}` : e.duration}</span>
          </div>
          <h3 className="mt-6 font-[Fraunces] text-[16px] font-semibold text-[#241F1A]">About</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#241F1A]/75">{e.desc}</p>

          {isDest ? (
            <>
              <h3 className="mt-6 font-[Fraunces] text-[18px] font-semibold text-[#241F1A]">Things to Experience</h3>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {thingsToExperience.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-start gap-1.5 rounded-2xl bg-white p-3 shadow-sm">
                    <Icon size={16} className="text-[#1F3D2E]" />
                    <span className="text-[12.5px] font-medium text-[#241F1A]/80">{label}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <h3 className="mt-6 font-[Fraunces] text-[18px] font-semibold text-[#241F1A]">What you'll experience</h3>
              <ul className="mt-2 space-y-1.5 text-[14px] text-[#241F1A]/70">
                {["A welcome introduction from your host", "Hands-on participation, not a demonstration", "Time for questions and conversation", "Light refreshments where noted"].map((li) => (
                  <li key={li} className="flex items-start gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#1F3D2E]" /> {li}</li>
                ))}
              </ul>
            </>
          )}

          {!isDest && (
            <>
              <h3 className="mt-6 font-[Fraunces] text-[18px] font-semibold text-[#241F1A]">Meet your host</h3>
              <div className="mt-2 flex items-center gap-3 rounded-2xl bg-white p-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full"><Img seed={h.img} w={120} h={120} className="h-full w-full object-cover" alt={h.name} /></div>
                <div className="flex-1">
                  <p className="font-semibold text-[#241F1A]">{h.name} <VerifiedBadge /></p>
                  <p className="text-[12.5px] text-[#241F1A]/55">{h.role} · Speaks {h.langs.join(", ")}</p>
                </div>
              </div>

              <h3 className="mt-6 font-[Fraunces] text-[18px] font-semibold text-[#241F1A]">What's included</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {["Ingredients & materials", "Guided session", "Refreshments", "Cultural storytelling"].map((i) => (
                  <span key={i} className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[13px] text-[#241F1A]/75 shadow-sm"><Check size={12} className="text-[#1F3D2E]" /> {i}</span>
                ))}
              </div>
            </>
          )}

          <h3 className="mt-6 font-[Fraunces] text-[18px] font-semibold text-[#241F1A]">{isDest ? "Responsible Travel" : "Community guidelines"}</h3>
          {isDest ? (
            <ul className="mt-2 space-y-1.5 rounded-2xl bg-[#1F3D2E]/6 p-4 text-[13.5px] text-[#241F1A]/70">
              {["🌱 Keep the area clean", "🙏 Respect local communities", "📸 Ask before photographing people", "🚫 Follow local restrictions"].map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 rounded-2xl bg-[#1F3D2E]/6 p-4 text-[13.5px] text-[#241F1A]/70">Ask before photographing your host or their family. Follow local dress and footwear customs. Payment goes directly to the host and their community.</p>
          )}

          {isDest && <CultureNearYou location={e.location} openExperience={openExperience} />}
        </div>

        <div className="sm:col-span-1">
          <div className="sticky top-24 rounded-2xl bg-white p-5 shadow-sm">
            {!isDest && <p className="font-[Fraunces] text-[22px] font-semibold text-[#1F3D2E]">{fmtINR(e.price)} <span className="text-[13px] font-normal text-[#241F1A]/50">/ person</span></p>}
            <div className="mt-3 space-y-2 text-[13px] text-[#241F1A]/65">
              {isDest ? (
                <>
                  <p className="flex items-center gap-2"><Star size={14} className="text-[#E3A857]" /> Rating: {e.rating.toFixed(1)}</p>
                  <p className="flex items-center gap-2"><Clock size={14} /> Suggested visit: {e.duration}</p>
                  <p className="flex items-center gap-2"><MapPin size={14} /> {e.location}</p>
                </>
              ) : (
                <>
                  <p className="flex items-center gap-2"><Users size={14} /> Group size: up to 6</p>
                  <p className="flex items-center gap-2"><CalendarDays size={14} /> Availability: most weekends</p>
                  <p className="flex items-center gap-2"><Globe2 size={14} /> Languages: {h.langs.join(", ")}</p>
                </>
              )}
            </div>
            <button onClick={onRequest} className="mt-5 w-full rounded-full bg-[#C1633D] py-2.5 text-[14px] font-semibold text-white hover:bg-[#a8532f] transition active:scale-[0.97]">{ctaLabel}</button>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-16 z-30 border-t border-[#241F1A]/10 bg-[#F6F1E4]/95 p-3 backdrop-blur sm:hidden">
        <button onClick={onRequest} className="w-full rounded-full bg-[#C1633D] py-3 text-[14px] font-semibold text-white transition active:scale-[0.97]">{ctaLabel}</button>
      </div>
    </div>
  );
}

/* ------------------------------ FOOD -------------------------------- */

function FoodPage({ savedIds, toggleSave, openExperience }) {
  const foodExp = EXPERIENCES.filter((e) => e.category === "Food");
  const strands = [
    { icon: Utensils, title: "Traditional meals", sub: "Full thalis cooked and shared in a host's home." },
    { icon: Leaf, title: "Local snacks", sub: "Street-side and market bites, explained by locals." },
    { icon: TreePine, title: "Tribal cuisine", sub: "Forest greens, mahua and recipes rarely written down." },
    { icon: HomeIcon, title: "Home cooking", sub: "Cook alongside a family, not for a camera." },
    { icon: Building2, title: "Food markets", sub: "Guided walks through weekly haats and bazaars." },
    { icon: Sparkles, title: "Cooking workshops", sub: "Hands-on classes in technique, not just tasting." },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Regional Cuisine</p>
      <h1 className="font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">Taste India</h1>
      <p className="mt-1 max-w-xl text-[14px] text-[#241F1A]/60">Every region has a story on its plate.</p>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {strands.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#C1633D]/10"><Icon size={18} className="text-[#C1633D]" /></div>
            <p className="mt-2 text-[12.5px] font-semibold text-[#241F1A]">{title}</p>
            <p className="mt-0.5 text-[11px] text-[#241F1A]/50">{sub}</p>
          </div>
        ))}
      </div>
      <ThreadDivider />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {foodExp.map((e) => <ExperienceCard key={e.id} e={e} saved={savedIds.has(e.id)} onToggleSave={toggleSave} onOpen={openExperience} />)}
      </div>
    </div>
  );
}

/* ------------------------------ EVENTS -------------------------------- */

function EventsList({ openEvent }) {
  const strands = [
    { icon: MessageCircle, title: "Folk music", sub: "Manganiyar ballads of Rajasthan, Baul songs of Bengal." },
    { icon: Users, title: "Traditional dance", sub: "Chhau of Jharkhand, Bharatanatyam of Tamil Nadu." },
    { icon: Palette, title: "Traditional clothing", sub: "Phulkari of Punjab, handwoven silks of Tamil Nadu." },
    { icon: MessageCircle, title: "Storytelling", sub: "Firelit oral legends passed down through generations." },
    { icon: Leaf, title: "Local traditions", sub: "Sarhul in Jharkhand, Onam in Kerala, Losar in the Himalayas." },
    { icon: Utensils, title: "Cooking", sub: "Regional home kitchens, from Gujarati thalis to Assamese thalis." },
    { icon: Sparkles, title: "Craft workshops", sub: "Sohrai art of Jharkhand, block printing of Rajasthan." },
    { icon: HomeIcon, title: "Village experiences", sub: "Homestays and everyday life in host communities." },
    { icon: CalendarDays, title: "Cultural performances", sub: "Masked cham dances, harvest nights and festival stages." },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Culture, Not Just Sightseeing</p>
      <h1 className="font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">Experience India's Living Culture</h1>
      <p className="mt-1 max-w-xl text-[14px] text-[#241F1A]/60">Host-controlled gatherings — from village festivals to family weddings — opened to visitors only with the host's consent.</p>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {strands.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#1F3D2E]/8"><Icon size={18} className="text-[#1F3D2E]" /></div>
            <p className="mt-2 text-[12.5px] font-semibold text-[#241F1A]">{title}</p>
            <p className="mt-0.5 text-[11px] text-[#241F1A]/50">{sub}</p>
          </div>
        ))}
      </div>
      <ThreadDivider />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {EVENTS.map((ev) => <EventCard key={ev.id} ev={ev} onOpen={openEvent} />)}
      </div>
    </div>
  );
}

function RequestModal({ open, onClose, onSubmit, title }) {
  const [form, setForm] = useState({ name: "", visitors: "1", why: "", lang: "Hindi", agree: false });
  const [sent, setSent] = useState(false);
  useEffect(() => { if (open) setSent(false); }, [open]);
  return (
    <Modal open={open} onClose={onClose} title={sent ? "Request sent" : `Request: ${title}`}>
      {sent ? (
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-[#1F3D2E]/10"><Check size={26} className="text-[#1F3D2E]" /></div>
          <p className="font-[Fraunces] text-lg text-[#241F1A]">Request sent successfully</p>
          <p className="text-[13.5px] text-[#241F1A]/60">The host will review your request and respond soon.</p>
          <button onClick={onClose} className="mt-2 rounded-full bg-[#1F3D2E] px-5 py-2 text-[13.5px] font-semibold text-white transition active:scale-[0.97]">Done</button>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <label className="text-[12.5px] font-medium text-[#241F1A]/70">Full name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" placeholder="Your name" />
          </div>
          <div>
            <label className="text-[12.5px] font-medium text-[#241F1A]/70">Number of visitors</label>
            <input type="number" min="1" value={form.visitors} onChange={(e) => setForm({ ...form, visitors: e.target.value })} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" />
          </div>
          <div>
            <label className="text-[12.5px] font-medium text-[#241F1A]/70">Why would you like to attend?</label>
            <textarea value={form.why} onChange={(e) => setForm({ ...form, why: e.target.value })} rows={3} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" placeholder="A few lines for the host" />
          </div>
          <div>
            <label className="text-[12.5px] font-medium text-[#241F1A]/70">Preferred language</label>
            <select value={form.lang} onChange={(e) => setForm({ ...form, lang: e.target.value })} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]">
              {["Hindi", "English", "Nagpuri", "Santali", "Ho", "Bengali"].map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <label className="flex items-start gap-2 text-[12.5px] text-[#241F1A]/70">
            <input type="checkbox" checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} className="mt-0.5" />
            I agree to follow this community's guidelines and respect the host's wishes.
          </label>
          <button
            disabled={!form.name || !form.agree}
            onClick={() => { setSent(true); onSubmit && onSubmit(form); }}
            className="w-full rounded-full bg-[#C1633D] py-2.5 text-[14px] font-semibold text-white disabled:opacity-40 transition active:scale-[0.97]"
          >
            Submit request
          </button>
        </div>
      )}
    </Modal>
  );
}

function EventDetail({ ev, onBack, onRequest }) {
  const h = hostById(ev.host);
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <button onClick={onBack} className="mb-4 flex items-center gap-1 text-[13.5px] font-medium text-[#241F1A]/60 hover:text-[#241F1A]"><ChevronLeft size={16} /> Back</button>
      <div className="relative h-64 overflow-hidden rounded-3xl sm:h-80">
        <Img seed={ev.img} w={1200} h={700} alt={ev.title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <h1 className="font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">{ev.title}</h1>
          <p className="mt-2 flex items-center gap-1 text-[13.5px] text-[#241F1A]/60"><MapPin size={13} /> {ev.location} · <CalendarDays size={13} /> {ev.date}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <PrivacyBadge level={ev.privacy} size={12} />
            {ev.flags.map((f) => <VerifiedBadge key={f} label={f} />)}
          </div>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[#241F1A]/75">{ev.desc}</p>
          <h3 className="mt-6 font-[Fraunces] text-[18px] font-semibold text-[#241F1A]">Experience includes</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {ev.includes.map((i) => <span key={i} className="rounded-full bg-white px-3 py-1.5 text-[13px] text-[#241F1A]/75 shadow-sm">{i}</span>)}
          </div>
          <div className="mt-6 rounded-2xl border border-[#C1633D]/25 bg-[#C1633D]/6 p-4 text-[13.5px] text-[#241F1A]/75">
            <p className="flex items-center gap-2 font-semibold text-[#C1633D]"><ShieldAlert size={15} /> {ev.privacy === "Public" ? "Open registration" : "Host approval required"}</p>
            <p className="mt-1">
              {ev.privacy === "Private"
                ? "This is a private community occasion. Your request is reviewed personally by the host — attendance is never automatic, and only details the host chooses to share are shown here."
                : ev.privacy === "Community Hosted"
                ? "Only visitors the host chooses to invite can request a spot. This event isn't openly discoverable outside BharatRoots."
                : "Anyone can request to join. The host still reviews each request before confirming."}
            </p>
          </div>
        </div>
        <div className="sm:col-span-1">
          <div className="sticky top-24 rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full"><Img seed={h.img} w={100} h={100} className="h-full w-full object-cover" alt={h.name} /></div>
              <div><p className="font-semibold text-[#241F1A]">{h.name}</p><p className="text-[12px] text-[#241F1A]/55">{h.role}</p></div>
            </div>
            <button onClick={onRequest} className="mt-5 w-full rounded-full bg-[#C1633D] py-2.5 text-[14px] font-semibold text-white hover:bg-[#a8532f] transition active:scale-[0.97]">Request Invitation</button>
          </div>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-16 z-30 border-t border-[#241F1A]/10 bg-[#F6F1E4]/95 p-3 backdrop-blur sm:hidden">
        <button onClick={onRequest} className="w-full rounded-full bg-[#C1633D] py-3 text-[14px] font-semibold text-white transition active:scale-[0.97]">Request Invitation</button>
      </div>
    </div>
  );
}

/* ------------------------------ COMMUNITIES -------------------------------- */

function Communities({ openHost }) {
  const [role, setRole] = useState("All");
  const roles = ["All", "Local Guide", "Home Chef", "Artisan", "Cultural Performer", "Community Host"];
  const results = HOSTS.filter((h) => role === "All" || h.role === role);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Communities</p>
      <h1 className="font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">Meet the People Behind the Culture</h1>
      <div className="mt-5 flex flex-wrap gap-2">
        {roles.map((r) => (
          <button key={r} onClick={() => setRole(r)} className={`rounded-full px-3.5 py-2 text-[13px] font-medium ${role === r ? "bg-[#1F3D2E] text-white" : "bg-white text-[#241F1A]/70 border border-[#241F1A]/10"}`}>{r}</button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {results.map((h) => <HostCard key={h.id} h={h} onOpen={openHost} />)}
      </div>
    </div>
  );
}

function HostDetail({ h, onBack }) {
  const exps = EXPERIENCES.filter((e) => e.host === h.id);
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <button onClick={onBack} className="mb-4 flex items-center gap-1 text-[13.5px] font-medium text-[#241F1A]/60 hover:text-[#241F1A]"><ChevronLeft size={16} /> Back</button>
      <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-8 text-center shadow-sm">
        <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full"><Img seed={h.img} w={200} h={200} className="h-full w-full object-cover" alt={h.name} /></div>
        <h1 className="font-[Fraunces] text-[24px] font-semibold text-[#241F1A]">{h.name}</h1>
        <p className="text-[13.5px] text-[#C1633D]">{h.role} · {h.location}</p>
        <div className="flex items-center gap-3"><Rating value={h.rating} /><VerifiedBadge /></div>
        <p className="max-w-md text-[14px] text-[#241F1A]/70">{h.bio}</p>
        <p className="flex items-center gap-1.5 text-[13px] text-[#241F1A]/55"><Globe2 size={14} /> {h.langs.join(", ")}</p>
      </div>
      <h3 className="mt-8 font-[Fraunces] text-[18px] font-semibold text-[#241F1A]">Experiences by {h.name.split(" ")[0]}</h3>
      <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {exps.map((e) => (
          <div key={e.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Img seed={e.img} w={140} h={140} className="h-full w-full object-cover" alt={e.title} /></div>
            <div className="flex-1">
              <p className="text-[13.5px] font-semibold text-[#241F1A]">{e.title}</p>
              <p className="text-[12px] text-[#241F1A]/55">{fmtINR(e.price)} · {e.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ PLAN TRIP (AI WIZARD) -------------------------------- */

function StepPicker({ options, value, onChange, multi }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {options.map((o) => {
        const active = multi ? value.includes(o) : value === o;
        return (
          <button
            key={o}
            onClick={() => (multi ? onChange(active ? value.filter((v) => v !== o) : [...value, o]) : onChange(o))}
            className={`rounded-2xl border px-3 py-3.5 text-[13.5px] font-medium transition ${active ? "border-[#1F3D2E] bg-[#1F3D2E] text-white" : "border-[#241F1A]/12 bg-white text-[#241F1A]/75 hover:border-[#1F3D2E]/40"}`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

const GENERATION_STAGES = [
  "Understanding your interests...",
  "Finding destinations...",
  "Matching cultural experiences...",
  "Optimizing your route...",
  "Building your itinerary...",
];

// Builds a short reasoning string + matched destination for the "Why we
// recommend this" panel — a prototype simulation of AI explainability,
// not a real model call.
function buildReasoning(interests, group, budget) {
  const matchedDest =
    DESTINATIONS.find((d) => interests.every((i) => i === "Nature" ? d.tags.includes("Nature") : true) && d.tags.some((t) => interests.includes(t))) ||
    DESTINATIONS[0];
  const matchedExp = EXPERIENCES.filter((e) => interests.includes(e.category)).slice(0, 2);
  const bits = [];
  if (interests.includes("Food") && interests.includes("Culture")) bits.push("combines local cuisine and cultural storytelling");
  else if (interests.includes("Food")) bits.push("centers on home-cooked, local cuisine");
  else if (interests.includes("Culture")) bits.push("centers on cultural storytelling and tradition");
  if (interests.includes("Nature")) bits.push(`is located near ${matchedDest.name}, one of your selected nature destinations`);
  if (interests.includes("Crafts")) bits.push("includes a hands-on artisan workshop");
  if (!bits.length) bits.push("matches the interests you selected");
  const groupNote = group === "Family" ? " and keeps a relaxed pace suited to families" : group === "Solo" ? " and leaves room for spontaneous detours, ideal for solo travel" : "";
  return { text: `This itinerary ${bits.join(" and ")}${groupNote}.`, matchedExp, matchedDest };
}

function GenerationProgress({ stageIndex }) {
  return (
    <div className="mt-10 flex flex-col items-center gap-6 py-10 text-center">
      <Loader2 size={28} className="animate-spin text-[#1F3D2E]" />
      <div className="w-full max-w-xs space-y-2.5">
        {GENERATION_STAGES.map((s, i) => (
          <div key={s} className={`flex items-center gap-2.5 text-[13.5px] transition-opacity duration-300 ${i > stageIndex ? "opacity-30" : "opacity-100"}`}>
            {i < stageIndex ? (
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#1F3D2E] text-white"><Check size={11} /></span>
            ) : i === stageIndex ? (
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-[#1F3D2E]"><Loader2 size={11} className="animate-spin text-[#1F3D2E]" /></span>
            ) : (
              <span className="h-5 w-5 shrink-0 rounded-full border-2 border-[#241F1A]/15" />
            )}
            <span className={`font-[Fraunces] ${i === stageIndex ? "font-semibold text-[#241F1A]" : "text-[#241F1A]/60"}`}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlanTrip({ go, onSaveItinerary }) {
  const [step, setStep] = useState(1);
  const [interests, setInterests] = useState([]);
  const [duration, setDuration] = useState("");
  const [budget, setBudget] = useState("");
  const [group, setGroup] = useState("");
  const [style, setStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [itinerary, setItinerary] = useState(null);
  const stageTimers = useRef([]);

  const steps = ["Interests", "Duration", "Group", "Budget", "Style", "Generate"];
  const canNext = [interests.length > 0, !!duration, !!group, !!budget, !!style, true][step - 1];

  function generate() {
    setLoading(true);
    setStep(6);
    setStageIndex(0);
    stageTimers.current.forEach(clearTimeout);
    stageTimers.current = GENERATION_STAGES.map((_, i) =>
      setTimeout(() => setStageIndex(i), i * 500)
    );
    setTimeout(() => {
      const { text, matchedExp, matchedDest } = buildReasoning(interests, group, budget);
      const nature = DESTINATIONS.find((d) => d.state === matchedDest.state && d.tags.includes("Nature"))?.name || matchedDest.name;
      const arrivalCity = matchedDest.district.split(",")[0];
      setItinerary({
        title: `${duration} ${matchedDest.state} Cultural Escape`,
        reasoning: text,
        interests,
        days: [
          { d: 1, plan: [`Arrive in ${arrivalCity}`, "Local food experience", "Cultural storytelling evening"] },
          { d: 2, plan: [`Nature destination (${nature})`, "Artisan workshop", "Local home dinner"] },
          { d: 3, plan: ["Community experience with a host", "Handicraft market", "Return journey"] },
        ],
        matchedExp,
        cost: budget === "Budget" ? "₹4,500 – ₹6,000" : budget === "Premium" ? "₹14,000 – ₹20,000" : "₹8,000 – ₹11,000",
      });
      setLoading(false);
    }, GENERATION_STAGES.length * 500 + 500);
  }

  function editItinerary() {
    setItinerary(null);
    setStep(1);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C1633D]/10 px-3 py-1 text-[12px] font-semibold text-[#C1633D]"><Sparkles size={12} /> AI Trip Planner</span>
      <h1 className="mt-3 font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Build Your Perfect Journey</h1>
      <p className="mt-1 text-[13.5px] text-[#241F1A]/60">Tell us what you love. We'll help you build the experience.</p>

      {!itinerary && (
        <div className="mt-4 flex items-center gap-1.5">
          {steps.map((s, i) => (
            <div key={s} className={`h-1.5 flex-1 rounded-full ${i + 1 <= step ? "bg-[#1F3D2E]" : "bg-[#241F1A]/10"}`} />
          ))}
        </div>
      )}

      {!itinerary && step === 1 && (
        <div className="mt-6"><p className="mb-3 text-[13.5px] font-medium text-[#241F1A]/60">What interests you? (pick any)</p><StepPicker options={INTEREST_OPTS} value={interests} onChange={setInterests} multi /></div>
      )}
      {!itinerary && step === 2 && (
        <div className="mt-6"><p className="mb-3 text-[13.5px] font-medium text-[#241F1A]/60">How long?</p><StepPicker options={DURATION_OPTS} value={duration} onChange={setDuration} /></div>
      )}
      {!itinerary && step === 3 && (
        <div className="mt-6"><p className="mb-3 text-[13.5px] font-medium text-[#241F1A]/60">Who are you traveling with?</p><StepPicker options={GROUP_OPTS} value={group} onChange={setGroup} /></div>
      )}
      {!itinerary && step === 4 && (
        <div className="mt-6"><p className="mb-3 text-[13.5px] font-medium text-[#241F1A]/60">Budget</p><StepPicker options={BUDGET_OPTS} value={budget} onChange={setBudget} /></div>
      )}
      {!itinerary && step === 5 && (
        <div className="mt-6"><p className="mb-3 text-[13.5px] font-medium text-[#241F1A]/60">Your travel style</p><StepPicker options={["Relaxed", "Balanced", "Adventure"]} value={style} onChange={setStyle} /></div>
      )}
      {!itinerary && step === 6 && !loading && (
        <div className="mt-8 rounded-2xl bg-white p-6 text-center shadow-sm">
          <p className="text-[14px] text-[#241F1A]/70">Ready to generate your journey based on {interests.join(", ") || "your picks"}, {duration}, traveling {group}, {budget} budget, {style} style.</p>
          <button onClick={generate} className="mt-4 rounded-full bg-[#1F3D2E] px-6 py-2.5 text-[13.5px] font-semibold text-white transition active:scale-[0.97]">Generate My Journey</button>
        </div>
      )}
      {loading && <GenerationProgress stageIndex={stageIndex} />}

      {!itinerary && step < 6 && !loading && (
        <div className="mt-8 flex justify-between">
          <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1} className="rounded-full px-5 py-2.5 text-[13.5px] font-medium text-[#241F1A]/60 disabled:opacity-0">Back</button>
          <button onClick={() => setStep(step + 1)} disabled={!canNext} className="flex items-center gap-1 rounded-full bg-[#1F3D2E] px-5 py-2.5 text-[13.5px] font-semibold text-white disabled:opacity-40 transition active:scale-[0.97]">Next <ChevronRight size={15} /></button>
        </div>
      )}

      {itinerary && (
        <div className="mt-6">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1F3D2E]/10 px-2.5 py-1 text-[11px] font-semibold text-[#1F3D2E]"><Sparkles size={11} /> AI-generated recommendation • Prototype</span>
          <h2 className="mt-2 font-[Fraunces] text-[22px] font-semibold text-[#241F1A]">Your Bharat Journey</h2>
          <p className="text-[13.5px] text-[#241F1A]/55">{itinerary.title}</p>

          <div className="mt-4 rounded-2xl border border-[#1F3D2E]/15 bg-[#1F3D2E]/5 p-4">
            <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#1F3D2E]"><Sparkles size={12} /> Why we recommend this</p>
            <p className="mt-1.5 text-[13px] text-[#241F1A]/60">You selected: <span className="font-medium text-[#241F1A]">{itinerary.interests.join(" · ")}</span></p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#241F1A]/75">{itinerary.reasoning}</p>
          </div>

          <MapPlaceholder height="h-44" />
          <div className="mt-4 space-y-3">
            {itinerary.days.map((d, i) => (
              <div key={d.d} className="flex gap-3">
                <div className="flex flex-col items-center pt-4">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1F3D2E] text-[11px] font-bold text-white">{d.d}</span>
                  {i < itinerary.days.length - 1 && <span className="mt-1 w-px flex-1 bg-[#241F1A]/12" />}
                </div>
                <div className="flex-1 rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-[Fraunces] text-[15px] font-semibold text-[#1F3D2E]">Day {d.d}</p>
                  <p className="mt-1 text-[13.5px] text-[#241F1A]/70">{d.plan.join(" → ")}</p>
                </div>
              </div>
            ))}
          </div>

          {itinerary.matchedExp.length > 0 && (
            <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
              <p className="mb-2 text-[12.5px] font-semibold text-[#241F1A]">Matched experiences along the way</p>
              <div className="flex flex-wrap gap-1.5">
                {itinerary.matchedExp.map((e) => (
                  <span key={e.id} className="rounded-full bg-[#C1633D]/10 px-2.5 py-1 text-[11.5px] font-medium text-[#C1633D]">{e.title}</span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#C1633D]/8 p-4 text-[13.5px]">
            <span className="flex items-center gap-2 text-[#241F1A]/75"><Wallet size={15} /> Estimated cost</span>
            <span className="font-[Fraunces] text-[16px] font-semibold text-[#C1633D]">{itinerary.cost}</span>
            <span className="flex items-center gap-2 text-[#241F1A]/60"><Clock size={13} /> Includes travel time between stops</span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button onClick={() => { onSaveItinerary(itinerary); go("trip"); }} className="flex-1 rounded-full bg-[#1F3D2E] py-2.5 text-[13.5px] font-semibold text-white transition active:scale-[0.97]">Save itinerary</button>
            <button onClick={() => onSaveItinerary(itinerary, true)} className="flex-1 rounded-full border border-[#241F1A]/15 py-2.5 text-[13.5px] font-semibold text-[#241F1A]">Share itinerary</button>
            <button onClick={editItinerary} className="flex-1 rounded-full border border-[#241F1A]/15 py-2.5 text-[13.5px] font-semibold text-[#241F1A]">Edit itinerary</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ BECOME A HOST -------------------------------- */

function BecomeHost({ onSubmitted }) {
  const [form, setForm] = useState({ name: "", location: "", type: "Home Chef", langs: "", desc: "", availability: "Weekends", capacity: "4" });
  const [submitted, setSubmitted] = useState(false);
  const shares = [
    { icon: Utensils, t: "Share Food" }, { icon: Palette, t: "Share Art" }, { icon: MessageCircle, t: "Share Stories" },
    { icon: Sparkles, t: "Host Experiences" }, { icon: CalendarDays, t: "Host Events" },
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="text-center">
        <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Become a Host</p>
        <h1 className="mt-1 font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">Share Your Culture With the World</h1>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {shares.map(({ icon: Icon, t }) => (
          <div key={t} className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <Icon size={18} className="mx-auto text-[#1F3D2E]" />
            <p className="mt-1.5 text-[12px] font-medium text-[#241F1A]">{t}</p>
          </div>
        ))}
      </div>

      {submitted ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-[#1F3D2E]/10"><ShieldCheck size={26} className="text-[#1F3D2E]" /></div>
          <p className="font-[Fraunces] text-lg text-[#241F1A]">Application received</p>
          <p className="max-w-sm text-[13.5px] text-[#241F1A]/60">Our community team will verify your details before your listing goes live.</p>
        </div>
      ) : (
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-[#E3A857]/15 px-3 py-2 text-[12.5px] font-medium text-[#8a5a12]"><ShieldAlert size={14} /> Verification required before publishing</div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div><label className="text-[12.5px] font-medium text-[#241F1A]/70">Name</label><input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" /></div>
            <div><label className="text-[12.5px] font-medium text-[#241F1A]/70">Location</label><input value={form.location} onChange={(e)=>setForm({...form,location:e.target.value})} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" /></div>
            <div><label className="text-[12.5px] font-medium text-[#241F1A]/70">Experience type</label>
              <select value={form.type} onChange={(e)=>setForm({...form,type:e.target.value})} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]">
                {["Home Chef","Local Guide","Artisan","Cultural Performer","Community Host"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div><label className="text-[12.5px] font-medium text-[#241F1A]/70">Languages</label><input value={form.langs} onChange={(e)=>setForm({...form,langs:e.target.value})} placeholder="Hindi, Nagpuri..." className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" /></div>
            <div className="sm:col-span-2"><label className="text-[12.5px] font-medium text-[#241F1A]/70">Description</label><textarea rows={3} value={form.desc} onChange={(e)=>setForm({...form,desc:e.target.value})} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" /></div>
            <div><label className="text-[12.5px] font-medium text-[#241F1A]/70">Availability</label>
              <select value={form.availability} onChange={(e)=>setForm({...form,availability:e.target.value})} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]">
                {["Weekdays","Weekends","Flexible"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div><label className="text-[12.5px] font-medium text-[#241F1A]/70">Capacity</label><input type="number" value={form.capacity} onChange={(e)=>setForm({...form,capacity:e.target.value})} className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" /></div>
            <div className="sm:col-span-2"><label className="text-[12.5px] font-medium text-[#241F1A]/70">Photos</label>
              <div className="mt-1 flex items-center gap-2 rounded-xl border border-dashed border-[#241F1A]/20 px-3 py-4 text-[12.5px] text-[#241F1A]/50"><Camera size={16} /> Drop photos here (prototype — not uploaded)</div>
            </div>
            <div className="sm:col-span-2"><label className="text-[12.5px] font-medium text-[#241F1A]/70">Guidelines for visitors</label><textarea rows={2} placeholder="What should visitors know before joining?" className="mt-1 w-full rounded-xl border border-[#241F1A]/12 px-3 py-2 text-[14px] outline-none focus:border-[#1F3D2E]" /></div>
          </div>
          <button onClick={() => { setSubmitted(true); onSubmitted && onSubmitted(); }} disabled={!form.name || !form.location} className="mt-5 w-full rounded-full bg-[#1F3D2E] py-2.5 text-[14px] font-semibold text-white disabled:opacity-40 transition active:scale-[0.97]">Submit for verification</button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ HOST DASHBOARD -------------------------------- */

function HostDashboard({ requests, setRequests, toast }) {
  const [tab, setTab] = useState("Overview");
  const [eventPrivacy, setEventPrivacy] = useState(() => Object.fromEntries(EVENTS.map((ev) => [ev.id, ev.privacy])));
  const tabs = ["Overview", "My Experiences", "Requests", "Events", "Reviews", "Earnings", "Profile"];
  const pending = requests.filter((r) => r.status === "Pending").length;
  const approved = requests.filter((r) => r.status === "Approved").length;

  function changePrivacy(id, level) {
    setEventPrivacy((p) => ({ ...p, [id]: level }));
    toast(`Visibility set to ${level}`);
  }

  function act(id, status) {
    setRequests((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
    toast(status === "Approved" ? "Request approved" : "Request rejected");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Host Dashboard</h1>
      <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium ${tab === t ? "bg-[#1F3D2E] text-white" : "bg-white text-[#241F1A]/65 border border-[#241F1A]/10"}`}>{t}</button>
        ))}
      </div>

      {tab === "Overview" && (
        <div className="mt-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[["Active Experiences", EXPERIENCES.filter(e=>e.host==="h1").length + 2], ["Upcoming Requests", pending], ["Approved Visitors", approved], ["Rating", "4.9"], ["Est. Earnings", fmtINR(24600)]].map(([l, v]) => (
              <div key={l} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="font-[Fraunces] text-[22px] font-semibold text-[#1F3D2E]">{v}</p>
                <p className="mt-0.5 text-[11.5px] text-[#241F1A]/55">{l}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm">
            <p className="mb-3 text-[13.5px] font-semibold text-[#241F1A]">Recent requests</p>
            {requests.slice(0, 3).map((r) => (
              <div key={r.id} className="flex items-center justify-between border-b border-[#241F1A]/6 py-2.5 text-[13px] last:border-0">
                <span className="text-[#241F1A]/80">{r.visitor} · {r.experience}</span>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${r.status === "Pending" ? "bg-[#E3A857]/20 text-[#8a5a12]" : r.status === "Approved" ? "bg-[#1F3D2E]/10 text-[#1F3D2E]" : "bg-red-100 text-red-600"}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "My Experiences" && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {EXPERIENCES.filter((e) => e.host === "h1" || e.host === "h3").map((e) => (
            <div key={e.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Img seed={e.img} w={120} h={120} className="h-full w-full object-cover" alt={e.title} /></div>
              <div className="flex-1"><p className="text-[13.5px] font-semibold text-[#241F1A]">{e.title}</p><p className="text-[12px] text-[#241F1A]/55">{fmtINR(e.price)} · Live</p></div>
              <span className="rounded-full bg-[#1F3D2E]/10 px-2.5 py-1 text-[11px] font-semibold text-[#1F3D2E]">Active</span>
            </div>
          ))}
          <button className="flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-[#241F1A]/20 p-6 text-[13.5px] font-medium text-[#241F1A]/50 hover:border-[#1F3D2E]/40"><Plus size={16} /> Add new experience</button>
        </div>
      )}

      {tab === "Requests" && (
        <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full text-left text-[13px]">
            <thead><tr className="border-b border-[#241F1A]/8 text-[11.5px] uppercase tracking-wide text-[#241F1A]/45">
              <th className="px-4 py-3 font-medium">Visitor</th><th className="px-4 py-3 font-medium">Experience</th><th className="px-4 py-3 font-medium">Date</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Action</th>
            </tr></thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="border-b border-[#241F1A]/6 last:border-0">
                  <td className="px-4 py-3 font-medium text-[#241F1A]">{r.visitor}</td>
                  <td className="px-4 py-3 text-[#241F1A]/70">{r.experience}</td>
                  <td className="px-4 py-3 text-[#241F1A]/70">{r.date}</td>
                  <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${r.status === "Pending" ? "bg-[#E3A857]/20 text-[#8a5a12]" : r.status === "Approved" ? "bg-[#1F3D2E]/10 text-[#1F3D2E]" : "bg-red-100 text-red-600"}`}>{r.status}</span></td>
                  <td className="px-4 py-3">
                    {r.status === "Pending" ? (
                      <div className="flex gap-1.5">
                        <button onClick={() => act(r.id, "Approved")} className="rounded-full bg-[#1F3D2E] px-2.5 py-1 text-[11.5px] font-semibold text-white transition active:scale-[0.97]">Approve</button>
                        <button onClick={() => act(r.id, "Rejected")} className="rounded-full bg-[#241F1A]/8 px-2.5 py-1 text-[11.5px] font-semibold text-[#241F1A]/70">Reject</button>
                      </div>
                    ) : <span className="text-[#241F1A]/35">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "Events" && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {EVENTS.map((ev) => (
            <div key={ev.id} className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[13.5px] font-semibold text-[#241F1A]">{ev.title}</p>
                  <p className="mt-0.5 text-[12px] text-[#241F1A]/55">{ev.date} · {ev.location}</p>
                </div>
                <PrivacyBadge level={eventPrivacy[ev.id]} />
              </div>
              <p className="mt-2 text-[11px] text-[#241F1A]/50">{PRIVACY_META[eventPrivacy[ev.id]]?.note}</p>
              <div className="mt-3 flex gap-1.5">
                {Object.keys(PRIVACY_META).map((level) => (
                  <button
                    key={level}
                    onClick={() => changePrivacy(ev.id, level)}
                    className={`rounded-full px-2.5 py-1.5 text-[11px] font-medium ${eventPrivacy[ev.id] === level ? "bg-[#1F3D2E] text-white" : "bg-[#241F1A]/6 text-[#241F1A]/65 hover:bg-[#241F1A]/12"}`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Reviews" && (
        <div className="mt-6 space-y-3">
          {[["Aditi Rao","Warm, generous host — the food alone was worth the trip.",5],["Marco Silva","Learned more in two hours than a week of guidebooks.",5],["Priya Nair","Wonderful workshop, would love a longer version.",4]].map(([n,t,r]) => (
            <div key={n} className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between"><p className="text-[13.5px] font-semibold text-[#241F1A]">{n}</p><Rating value={r} /></div>
              <p className="mt-1 text-[13px] text-[#241F1A]/65">{t}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "Earnings" && (
        <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
          <p className="font-[Fraunces] text-[26px] font-semibold text-[#1F3D2E]">{fmtINR(24600)} <span className="text-[13px] font-normal text-[#241F1A]/50">this month</span></p>
          <div className="mt-4 space-y-2">
            {[["Munda Tribal Thali", 900, 4], ["Sohrai Workshop", 750, 3]].map(([n, p, c]) => (
              <div key={n} className="flex items-center justify-between border-b border-[#241F1A]/6 py-2 text-[13px]"><span className="text-[#241F1A]/75">{n} × {c}</span><span className="font-semibold text-[#241F1A]">{fmtINR(p * c)}</span></div>
            ))}
          </div>
        </div>
      )}

      {tab === "Profile" && (
        <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full"><Img seed="indian-woman-cooking" w={120} h={120} className="h-full w-full object-cover" alt="Sumitra Devi" /></div>
          <div><p className="font-semibold text-[#241F1A]">Sumitra Devi</p><p className="text-[12.5px] text-[#241F1A]/55">Home Chef · Khunti, Jharkhand</p><VerifiedBadge /></div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ PROFILE / SAVED / TRIP -------------------------------- */

function ProfilePage({ savedIds, go }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-sm">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full"><Img seed="traveler-profile" w={140} h={140} className="h-full w-full object-cover" alt="Ananya Kapoor" /></div>
        <div>
          <h1 className="font-[Fraunces] text-[22px] font-semibold text-[#241F1A]">Ananya Kapoor</h1>
          <p className="text-[13px] text-[#241F1A]/55">Traveler · Joined 2026</p>
          <div className="mt-2 flex flex-wrap gap-1.5">{["Nature","Food","Crafts"].map(i=><span key={i} className="rounded-full bg-[#1F3D2E]/8 px-2.5 py-0.5 text-[11px] font-medium text-[#1F3D2E]">{i}</span>)}</div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[["Saved", savedIds.size, "saved"], ["Trips", 1, "trip"], ["Reviews", 3, "profile"]].map(([l, v, r]) => (
          <button key={l} onClick={() => go(r)} className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <p className="font-[Fraunces] text-[22px] font-semibold text-[#1F3D2E]">{v}</p>
            <p className="text-[11.5px] text-[#241F1A]/55">{l}</p>
          </button>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm">
        <p className="mb-3 text-[13.5px] font-semibold text-[#241F1A]">Responsible traveler badges</p>
        <div className="flex flex-wrap gap-2">
          {["Eco Explorer", "Culture Respecter"].map((b) => (
            <span key={b} className="flex items-center gap-1.5 rounded-full bg-[#E3A857]/15 px-3 py-1.5 text-[12px] font-semibold text-[#8a5a12]"><Leaf size={12} /> {b}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SavedPage({ savedIds, toggleSave, openDestination, openExperience }) {
  const [tab, setTab] = useState("Destinations");
  const savedDest = DESTINATIONS.filter((d) => savedIds.has(d.id));
  const savedExp = EXPERIENCES.filter((e) => savedIds.has(e.id));
  const tabs = { Destinations: savedDest, Food: savedExp.filter(e=>e.category==="Food"), Experiences: savedExp, Events: [] };
  const list = tabs[tab];
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Your Cultural Wishlist</h1>
      <div className="mt-4 flex gap-1.5">
        {Object.keys(tabs).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-3.5 py-2 text-[13px] font-medium ${tab === t ? "bg-[#1F3D2E] text-white" : "bg-white text-[#241F1A]/65 border border-[#241F1A]/10"}`}>{t}</button>
        ))}
      </div>
      <div className="mt-6">
        {list.length === 0 ? (
          <EmptyState icon={Bookmark} title="Nothing saved here yet" sub="Tap the heart on any destination or experience to add it to your wishlist." />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((item) => "district" in item
              ? <DestinationCard key={item.id} d={item} saved onToggleSave={toggleSave} onOpen={openDestination} />
              : <ExperienceCard key={item.id} e={item} saved onToggleSave={toggleSave} onOpen={openExperience} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function TripPage({ itinerary, go }) {
  if (!itinerary) return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <EmptyState icon={Route} title="No journey planned yet" sub="Use the AI Trip Planner to generate your first itinerary." />
      <div className="mt-5 text-center"><button onClick={() => go("plan-trip")} className="rounded-full bg-[#1F3D2E] px-5 py-2.5 text-[13.5px] font-semibold text-white transition active:scale-[0.97]">Plan my trip</button></div>
    </div>
  );
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">My Journey</p>
      <h1 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">{itinerary.title}</h1>
      <MapPlaceholder height="h-48" />
      <div className="mt-5 space-y-4">
        {itinerary.days.map((d, i) => (
          <div key={d.d} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-[#1F3D2E] text-[12px] font-bold text-white">{d.d}</div>
              {i < itinerary.days.length - 1 && <div className="mt-1 w-px flex-1 bg-[#241F1A]/15" />}
            </div>
            <div className="flex-1 rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-[13.5px] text-[#241F1A]/75">{d.plan.join(" → ")}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#C1633D]/8 p-4 text-[13.5px]">
        <span className="text-[#241F1A]/70">Estimated cost</span>
        <span className="font-[Fraunces] text-[16px] font-semibold text-[#C1633D]">{itinerary.cost}</span>
      </div>
      <span className="mt-4 inline-block rounded-full bg-[#E3A857]/20 px-3 py-1 text-[11.5px] font-semibold text-[#8a5a12]">Booking status: Draft — not yet booked</span>
    </div>
  );
}

/* ------------------------------ ADMIN / INTELLIGENCE -------------------------------- */

function Bar({ label, value, max, color = "#1F3D2E" }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[12px] text-[#241F1A]/65"><span>{label}</span><span className="font-semibold">{value}</span></div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[#241F1A]/8"><div className="h-full rounded-full" style={{ width: `${(value / max) * 100}%`, background: color }} /></div>
    </div>
  );
}

function AdminDashboard() {
  const interest = [["Nature", 82], ["Food", 74], ["Culture", 68], ["Crafts", 51], ["Festivals", 44]];
  const dest = [["Netarhat", 91], ["Munnar Tea Hills", 85], ["Amber Fort & Jaipur Bazaars", 79], ["Alleppey Backwaters", 74], ["Cherrapunji Root Bridges", 58]];
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Tourism Intelligence</p>
          <h1 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Bharat Tourism Intelligence</h1>
        </div>
        <span className="rounded-full bg-[#241F1A]/8 px-3 py-1.5 text-[11.5px] font-semibold text-[#241F1A]/60">Prototype Data</span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[["Total Visitors","12,480"],["Active Destinations",DESTINATIONS.length],["Cultural Experiences",EXPERIENCES.length],["Community Hosts",HOSTS.length],["Popular Dest.","Netarhat"],["Emerging Dest.","Cherrapunji"]].map(([l,v])=>(
          <div key={l} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="font-[Fraunces] text-[19px] font-semibold text-[#1F3D2E]">{v}</p>
            <p className="mt-0.5 text-[11px] text-[#241F1A]/55">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="mb-4 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#241F1A]"><TrendingUp size={15} className="text-[#1F3D2E]" /> Visitor Interest by Category</p>
          <div className="space-y-3">{interest.map(([l, v]) => <Bar key={l} label={l} value={v} max={100} />)}</div>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="mb-4 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#241F1A]"><BarChart3 size={15} className="text-[#C1633D]" /> Destination Activity</p>
          <div className="space-y-3">{dest.map(([l, v]) => <Bar key={l} label={l} value={v} max={100} color="#C1633D" />)}</div>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="mb-4 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#241F1A]"><Users size={15} className="text-[#1F3D2E]" /> Community Participation</p>
          <div className="space-y-3">
            <Bar label="Hosts verified" value={6} max={8} />
            <Bar label="Requests approved (30d)" value={54} max={80} />
            <Bar label="Active listings" value={12} max={16} />
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="mb-4 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#241F1A]"><Leaf size={15} className="text-[#8a5a12]" /> Responsible Tourism</p>
          <div className="space-y-3">
            <Bar label="Avg. traveler score" value={82} max={100} color="#E3A857" />
            <Bar label="Guideline acknowledgements" value={96} max={100} color="#E3A857" />
            <Bar label="Reports filed (30d)" value={3} max={20} color="#E3A857" />
          </div>
        </div>
      </div>
      <p className="mt-5 text-[12px] text-[#241F1A]/45">All figures are illustrative prototype values for the SIH 2026 demonstration and do not represent official government statistics.</p>
    </div>
  );
}

/* ------------------------------ RESPONSIBLE TOURISM / ABOUT -------------------------------- */

function ResponsiblePage() {
  const principles = [
    { icon: TreePine, t: "Respect nature", d: "Stay on marked trails and carry your waste back out." },
    { icon: Leaf, t: "Leave no waste", d: "Plastic and packaging leave the forest with you." },
    { icon: Camera, t: "Ask before photographing people", d: "A host's home is not a photo backdrop by default." },
    { icon: ShieldCheck, t: "Respect cultural practices", d: "Follow dress, footwear and ritual customs as guided." },
    { icon: Users, t: "Support local communities", d: "Pay hosts directly and fairly for their time and skill." },
    { icon: ShieldAlert, t: "Respect privacy", d: "Private occasions stay private unless a host opens them." },
  ];
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">Travel Responsibly</p>
      <h1 className="font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">Principles that shape every listing</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map(({ icon: Icon, t, d }) => (
          <div key={t} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#1F3D2E]/10"><Icon size={18} className="text-[#1F3D2E]" /></div>
            <p className="mt-3 font-[Fraunces] text-[15.5px] font-semibold text-[#241F1A]">{t}</p>
            <p className="mt-1 text-[13px] text-[#241F1A]/60">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-3xl bg-[#1F3D2E] p-8 text-center text-[#F6F1E4]">
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#E3A857]">Proposed feature</span>
        <p className="mt-3 font-[Fraunces] text-[32px] font-semibold">Responsible Traveler Score — 82/100</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {["Eco Explorer", "Culture Respecter", "Community Supporter"].map((b) => (
            <span key={b} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] font-medium"><Leaf size={12} className="text-[#E3A857]" /> {b}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
      <h1 className="font-[Fraunces] text-[28px] font-semibold text-[#241F1A]">From visiting places to experiencing cultures</h1>
      <p className="mt-4 text-[14.5px] leading-relaxed text-[#241F1A]/65">BharatRoots is a community-driven smart tourism platform connecting travelers, local communities, cultural experiences and destinations across India. It is a prototype built for Smart India Hackathon 2026.</p>
      <span className="mt-6 inline-block rounded-full bg-[#241F1A]/8 px-4 py-1.5 text-[12px] font-semibold text-[#241F1A]/60">Prototype — SIH 2026</span>
    </div>
  );
}

/* ------------------------------ DEMO MODE (SIH walkthrough helper) -------------------------------- */
// Not part of the normal navigation — reachable only via a small link in the
// footer — so it stays out of the way of the regular product experience.
function DemoMode({ go }) {
  const flows = [
    {
      key: "Traveler Demo",
      icon: Compass,
      steps: ["Home → search 'Traditional food'", "Open a food experience", "Open a destination", "Generate an AI itinerary", "Request a cultural event invitation"],
      action: () => go("home"),
    },
    {
      key: "Host Demo",
      icon: Users,
      steps: ["Open Host Dashboard", "Review pending requests", "Approve a visitor", "Set an event's privacy level"],
      action: () => go("host"),
    },
    {
      key: "Admin Demo",
      icon: BarChart3,
      steps: ["Open Tourism Intelligence", "Show visitor interest by category", "Show community participation", "Show responsible tourism indicators"],
      action: () => go("admin"),
    },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#C1633D]">SIH Demo Control</p>
      <h1 className="font-[Fraunces] text-[26px] font-semibold text-[#241F1A]">Demonstrate the Ecosystem</h1>
      <p className="mt-1 max-w-lg text-[13.5px] text-[#241F1A]/60">Quick jump-off points for presenting BharatRoots to a jury — traveler, host and tourism-authority perspectives.</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {flows.map(({ key, icon: Icon, steps, action }) => (
          <div key={key} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#1F3D2E]/10"><Icon size={18} className="text-[#1F3D2E]" /></div>
            <p className="mt-3 font-[Fraunces] text-[16px] font-semibold text-[#241F1A]">{key}</p>
            <ul className="mt-2 space-y-1 text-[11.5px] text-[#241F1A]/55">
              {steps.map((s) => <li key={s} className="flex gap-1.5"><span className="text-[#C1633D]">•</span> {s}</li>)}
            </ul>
            <button onClick={action} className="mt-4 w-full rounded-full bg-[#1F3D2E] py-2 text-[12.5px] font-semibold text-white transition active:scale-[0.97]">Start {key}</button>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[11.5px] text-[#241F1A]/40">This control panel is for the SIH jury walkthrough and is intentionally kept off the main navigation.</p>
    </div>
  );
}

/* ================================ MAIN APP ================================ */

export default function BharatRoots() {
  const [route, setRoute] = useState("home");
  const [routeParams, setRouteParams] = useState(null);
  const [savedIds, setSavedIds] = useState(new Set());
  const [toasts, setToasts] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedDest, setSelectedDest] = useState(null);
  const [selectedExp, setSelectedExp] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedHost, setSelectedHost] = useState(null);
  const [requestOpen, setRequestOpen] = useState(null); // {title}
  const [requests, setRequests] = useState(REQUESTS_SEED);
  const [itinerary, setItinerary] = useState(null);
  const [persona, setPersona] = useState(null);
  const [onboardingOpen, setOnboardingOpen] = useState(true);
  const [onboardingSeen, setOnboardingSeen] = useState(false);
  const scrollRef = useRef(null);

  function closeOnboarding() { setOnboardingOpen(false); setOnboardingSeen(true); }
  function selectPersona(p) { setPersona(p); closeOnboarding(); }

  function toast(msg) {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }

  function go(r, params) {
    setRoute(r);
    setRouteParams(params || null);
    setSelectedDest(null); setSelectedExp(null); setSelectedEvent(null); setSelectedHost(null);
    setNotifOpen(false); setProfileOpen(false);
    if (scrollRef.current) scrollRef.current.scrollTo(0, 0);
    window?.scrollTo?.(0, 0);
  }

  function toggleSave(id) {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); toast("Removed from saved"); }
      else { next.add(id); toast("Saved to your wishlist"); }
      return next;
    });
  }

  function submitSearch(q) {
    const val = q ?? query;
    setSearchOpen(false);
    go("explore", { q: val });
  }

  function openDestination(d) { setSelectedDest(d); setRoute("destination-detail"); }
  function openExperience(e) { setSelectedExp(e); setRoute("experience-detail"); }
  function openEvent(ev) { setSelectedEvent(ev); setRoute("event-detail"); }
  function openHost(h) { setSelectedHost(h); setRoute("host-detail"); }

  function saveItinerary(it, share) {
    setItinerary(it);
    toast(share ? "Share link copied (prototype)" : "Itinerary saved");
  }

  let body;
  if (route === "home") body = <Home go={go} query={query} setQuery={setQuery} onSubmitSearch={submitSearch} savedIds={savedIds} toggleSave={toggleSave} openDestination={openDestination} openExperience={openExperience} persona={persona} />;
  else if (route === "explore") body = <Explore initialFilters={routeParams} savedIds={savedIds} toggleSave={toggleSave} openDestination={openDestination} />;
  else if (route === "destination-detail" && selectedDest) body = (
    <ExperienceDetail
      e={{ id: selectedDest.id, title: selectedDest.name, category: selectedDest.tags[0], host: "h2", location: selectedDest.district, duration: "Half day", price: 500, rating: selectedDest.rating, img: selectedDest.img, desc: selectedDest.blurb }}
      saved={savedIds.has(selectedDest.id)} onToggleSave={toggleSave} onBack={() => go("explore")} onRequest={() => setRequestOpen({ title: selectedDest.name })}
    />
  );
  else if (route === "experiences") body = <ExperiencesList savedIds={savedIds} toggleSave={toggleSave} openExperience={openExperience} />;
  else if (route === "experience-detail" && selectedExp) body = <ExperienceDetail e={selectedExp} saved={savedIds.has(selectedExp.id)} onToggleSave={toggleSave} onBack={() => go("experiences")} onRequest={() => setRequestOpen({ title: selectedExp.title })} />;
  else if (route === "food") body = <FoodPage savedIds={savedIds} toggleSave={toggleSave} openExperience={openExperience} />;
  else if (route === "events") body = <EventsList openEvent={openEvent} />;
  else if (route === "event-detail" && selectedEvent) body = <EventDetail ev={selectedEvent} onBack={() => go("events")} onRequest={() => setRequestOpen({ title: selectedEvent.title })} />;
  else if (route === "communities") body = <Communities openHost={openHost} />;
  else if (route === "host-detail" && selectedHost) body = <HostDetail h={selectedHost} onBack={() => go("communities")} />;
  else if (route === "plan-trip") body = <PlanTrip go={go} onSaveItinerary={saveItinerary} />;
  else if (route === "become-host") body = <BecomeHost onSubmitted={() => toast("Application received")} />;
  else if (route === "host") body = <HostDashboard requests={requests} setRequests={setRequests} toast={toast} />;
  else if (route === "profile") body = <ProfilePage savedIds={savedIds} go={go} />;
  else if (route === "saved") body = <SavedPage savedIds={savedIds} toggleSave={toggleSave} openDestination={openDestination} openExperience={openExperience} />;
  else if (route === "trip") body = <TripPage itinerary={itinerary} go={go} />;
  else if (route === "admin") body = <AdminDashboard />;
  else if (route === "responsible") body = <ResponsiblePage />;
  else if (route === "about") body = <AboutPage />;
  else if (route === "demo") body = <DemoMode go={go} />;
  else body = <Home go={go} query={query} setQuery={setQuery} onSubmitSearch={submitSearch} savedIds={savedIds} toggleSave={toggleSave} openDestination={openDestination} openExperience={openExperience} persona={persona} />;

  return (
    <div className="min-h-screen bg-[#F6F1E4] font-[Inter] text-[#241F1A] pb-16 sm:pb-0">
      <style>{`
        ${FONT_IMPORT}
        * { font-family: 'Inter', sans-serif; }
        .font-\\[Fraunces\\] { font-family: 'Fraunces', serif; }
        html { scroll-behavior: smooth; }
        body { -webkit-font-smoothing: antialiased; }

        @keyframes fadeIn { from { opacity: 0; transform: translateY(-6px);} to { opacity: 1; transform: translateY(0);} }
        @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @keyframes toastIn { from { opacity: 0; transform: translateY(-10px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes modalBackdropIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalSheetIn { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes modalCardIn { from { opacity: 0; transform: translateY(12px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes pageIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

        main { animation: pageIn .35s cubic-bezier(.22,.61,.36,1); }

        ::selection { background: #C1633D; color: #fff; }

        /* Keyboard focus — visible only for keyboard users, never on mouse click */
        button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
          outline: 2px solid #C1633D;
          outline-offset: 2px;
          border-radius: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <TopNav route={route} go={go} savedCount={savedIds.size} onOpenSearch={() => setSearchOpen(true)} notifOpen={notifOpen} setNotifOpen={setNotifOpen} profileOpen={profileOpen} setProfileOpen={setProfileOpen} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} query={query} setQuery={setQuery} onSubmit={submitSearch} />

      <main>{body}</main>

      {["home","explore","experiences","food","events","communities","plan-trip","become-host","profile","saved","trip","admin","responsible","about","host","demo"].includes(route) && (
        <Footer go={go} />
      )}

      <MobileNav route={route} go={go} />
      <Toasts toasts={toasts} />

      <RequestModal
        open={!!requestOpen}
        onClose={() => setRequestOpen(null)}
        title={requestOpen?.title || ""}
        onSubmit={() => toast("Request sent to host")}
      />

      <OnboardingModal
        open={onboardingOpen && route === "home" && !onboardingSeen}
        onClose={closeOnboarding}
        onSelect={selectPersona}
      />
    </div>
  );
}
