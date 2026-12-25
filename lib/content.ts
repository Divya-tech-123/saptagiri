/** Shared company details and homepage copy, from the client's brief and existing site. */

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Products & Solutions", href: "/solutions" },
  { label: "Technology & Infrastructure", href: "/tech" },
  { label: "BMC", href: "/bmc" },
  { label: "Why Sapthagiri", href: "/why-sapthagiri" },
  { label: "About Us", href: "/about" },
];
export const contactHref = "/#contact";
export const productsHref = navigation[1].href;
export const aboutHref = navigation[5].href;

export const company = {
  name: "Sapthagiri Hatcheries",
  tagline: "Empowering the Future of Global Aquaculture.",
  email: "sapthagiri1359@gmail.com",
  phones: [
    { label: "+91-98487 66699", href: "tel:+919848766699" },
    { label: "90108 45999", href: "tel:+919010845999" },
  ],
  address: ["Srirampuram, A. Malliyavani (P.O),", "U. Kothapalli Mandal, E.G. Dist,", "Pincode - 533449, Andhra Pradesh, India."],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/sapthagiri_hatcheries/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61550702045594" },
    { label: "YouTube", href: "https://www.youtube.com/@SAPTHAGIRI_HATCHERIES" },
  ],
};

export const hero = {
  heading:
    "Empowering The Future Of Global Aquaculture With Precision-Bred Post Larvae, Pioneering Innovation, And Unmatched Performance",
  /** The existing "Shrimp 1" to "Shrimp 7" sequence. It loops, opening on image 3. */
  slides: [
    { src: "/images/hero-3.jpg", alt: "Sapthagiri hatchery campus beside the sea", position: "60% 40%" },
    { src: "/images/hero-4.jpg", alt: "Hatchery buildings among palms", position: "60% 40%" },
    { src: "/images/hero-5.jpg", alt: "Hatchery halls seen from directly above", position: "60% 50%" },
    { src: "/images/hero-6.jpg", alt: "Long rows of enclosed hatchery halls", position: "60% 55%" },
    { src: "/images/hero-7.jpg", alt: "Hatchery units and water tanks", position: "60% 60%" },
    { src: "/images/hero-1.jpg", alt: "Aerial view across several hatchery units", position: "60% 60%" },
    { src: "/images/hero-2.jpg", alt: "Coastal hatchery with the ocean behind it", position: "60% 45%" },
  ],
};

export const awards = {
  heading: "5-Time Award Winner",
  text: "Sapthagiri Hatcheries is widely recognized as the most awarded shrimp hatchery in India, having received Best Hatchery Awards in 2016, 2017, 2018, 2019, and 2022.",
  years: [2016, 2017, 2018, 2019, 2022],
};

export const welcome = {
  heading: "Welcome to Sapthagiri Hatcheries",
  lead: "The undisputed leader in post-larvae (PLS) technology and aquaculture excellence. For over two decades, we have revolutionized shrimp seed production through scientific precision, global genetic partnerships, and a farmer-first approach.",
  body: [
    "We don’t just supply shrimp seed. We deliver prosperity, innovation, and sustainability with every batch of Specific Pathogen Free (SPF) post-larvae. Our post-larvae are the gold standard—engineered for survival, accelerated growth, and global compliance.",
    "Join thousands of successful farmers, exporters, and hatchery operators across India and the world who trust Sapthagiri for seed that delivers success—cycle after cycle.",
  ],
};

export const capacity = {
  text: "Our legacy spans more than two decades of relentless research, strategic partnerships, and unmatched excellence. We produce over 10 billion Specific Pathogen Free (SPF) post-larvae annually under the most advanced hatchery infrastructure in the country.",
};

export const features = {
  heading: "What Sets Us Apart",
  subtitle: "From Seed to Success — Your Partner in Aquaculture Excellence",
  items: [
    {
      title: "India’s Leading Shrimp Hatchery",
      text: "With cutting-edge infrastructure, a large-scale production system, and continuous technological upgrades, we have earned the reputation of being the most advanced hatchery in the country.",
      image: "/images/hero-6.jpg",
      alt: "Aerial view of a large Sapthagiri hatchery complex",
      position: "38% 75%",
    },
    {
      title: "End-to-End Expertise",
      text: "From broodstock management and seed production to smart aquaculture farming, we deliver complete aquaculture solutions, making us a holistic partner for shrimp growers.",
      image: "/images/harvest.jpg",
      alt: "Freshly harvested vannamei shrimp in blue crates",
      position: "50% 50%",
    },
    {
      title: "Strategic Joint Venture (BMC)",
      text: "Our Broodstock Multiplication Centre, in collaboration with Kona Bay and Hendrix Genetics, eliminates dependency on foreign imports and provides Indian hatcheries with immediate access to world-class SPF broodstock, strengthening India’s aquaculture ecosystem.",
      image: "/images/bmc-aerial.jpg",
      alt: "Multiplication centre roofs spelling out Sapthagiri Kona Bay",
      position: "0% 0%",
    },
    {
      title: "Global Broodstock Sourcing",
      text: "We source our elite Specific Pathogen Free (SPF) broodstock from internationally renowned breeding programs, recognized for their superior genetic lines that consistently deliver enhanced growth rates, higher survival, and improved feed conversion ratios (FCR).",
      image: "/images/broodstock.jpg",
      alt: "Close view of an adult vannamei shrimp",
      position: "50% 42%",
    },
    {
      title: "Exclusive Live Feed Facilities",
      text: "We are the only hatchery in India with dedicated, biosecure units for SPF polychaetes (bloodworms, sandworms), indoor and outdoor Artemia biomass production, and algae photobioreactors, ensuring uninterrupted supply of live feed to meet nutritional demands of broodstock and larvae.",
      image: "/images/live-feed-unit.jpg",
      alt: "Sapthagiri staff collecting polychaete worms from culture beds",
      position: "50% 15%",
    },
    {
      title: "Advanced Water Systems",
      text: "Our multi-tier water purification system uses ultra filtration, Atlantium Hydro-Optic UV system and SW-RO technology to maintain optimal aquatic health, eliminating harmful pathogens and creating a stress-free rearing environment.",
      image: "/images/ultrafiltration.jpg",
      alt: "Ultrafiltration racks in the hatchery water treatment hall",
      position: "60% 70%",
    },
    {
      title: "In-House Diagnostics",
      text: "Equipped with cutting-edge QuantStudio™ qRT-PCR labs, we screen every batch for a full panel of shrimp diseases, ensuring that only the healthiest, pathogen-free seeds are distributed.",
      image: "/images/diagnostics.jpg",
      alt: "Gloved hands taking a sample from a shrimp",
      position: "50% 65%",
    },
    {
      title: "R&D-Driven Growth",
      text: "Our internal research team leads India’s efforts in shrimp genetics, disease resistance, and nutritional innovations. The focus is on predictive diagnostics, molecular health markers, and environmental adaptation.",
      image: "/images/laboratory.jpg",
      alt: "Researcher in a Sapthagiri lab coat loading a centrifuge",
      position: "100% 50%",
    },
    {
      title: "High-Tech Aquaculture Farms",
      text: "Our 3-phase Vannamei shrimp farming model uses IoT-based monitoring systems, auto feeders, oxygen sensors, and sustainable water management practices to achieve higher yields with lower environmental impact.",
      image: "/images/farm-ponds.jpg",
      alt: "Aerated shrimp ponds stretching to the horizon",
      position: "40% 60%",
    },
  ],
};
