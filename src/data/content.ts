export type Artwork = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
  medium: string;
  dimensions: string;
  price?: string;
  status: 'available' | 'sold' | 'commission';
  sort_order?: number;
  created_at?: string;
};

export type Service = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  icon: string;
  features: string[];
  process: { step: string; detail: string }[];
  sort_order?: number;
};

export type HomeSection = {
  id: string;
  eyebrow: string;
  title: string;
  paragraph_1: string;
  paragraph_2: string;
  image_1: string;
  image_2: string;
  image_3: string;
  image_4: string;
  button_text: string;
  button_link: string;
  updated_at?: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  published?: boolean;
  created_at?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  sort_order?: number;
  created_at?: string;
};

export type HeroSlide = {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  category: string;
  sort_order: number;
  created_at?: string;
};

export type StudioStat = {
  id: string;
  value: string;
  label: string;
  sort_order: number;
  created_at?: string;
};

export type SiteSettings = {
  id: string;
  footer_tagline: string;
  footer_description: string;
  contact_address: string;
  contact_phone: string;
  contact_email: string;
  social_instagram: string;
  social_facebook: string;
  social_youtube: string;
  updated_at?: string;
};

export const slides: { image: string; title: string; subtitle: string; category: string }[] = [
  {
    image: 'https://images.pexels.com/photos/15937497/pexels-photo-15937497.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Light Through Recycled Glass',
    subtitle: 'Bespoke recycled stained glass windows crafted to transform any space',
    category: 'Stained Glass',
  },
  {
    image: 'https://images.pexels.com/photos/29893062/pexels-photo-29893062.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Forged from Recycled Glass',
    subtitle: 'Hand-blown sculptures shaped from reclaimed glass by master artisans',
    category: 'Glass Blowing',
  },
  {
    image: 'https://images.pexels.com/photos/35687707/pexels-photo-35687707.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Murano Recycled Glass Dreams',
    subtitle: 'Luminous chandeliers from upcycled glass inspired by Venetian tradition',
    category: 'Lighting',
  },
  {
    image: 'https://images.pexels.com/photos/3026207/pexels-photo-3026207.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Sculpted Recycled Glass Wonder',
    subtitle: 'Contemporary art pieces from recycled glass that capture light and emotion',
    category: 'Sculpture',
  },
  {
    image: 'https://images.pexels.com/photos/31280744/pexels-photo-31280744.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Functional Recycled Glass Art',
    subtitle: 'Handmade recycled glass vessels and tableware for the discerning collector',
    category: 'Tableware',
  },
];

export const artworks: Artwork[] = [
  {
    id: 'a1',
    title: 'Aurora Recycled Window',
    category: 'Windows',
    image: 'https://images.pexels.com/photos/31291737/pexels-photo-31291737.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A geometric window crafted from reclaimed stained glass, inspired by the northern lights with deep blues, emerald greens, and warm golds.',
    year: '2025',
    medium: 'Reclaimed stained glass, lead came',
    dimensions: '120 × 180 cm',
    price: '$4,800',
    status: 'available',
  },
  {
    id: 'a2',
    title: 'Crimson Bloom Sculpture',
    category: 'Sculptures',
    image: 'https://images.pexels.com/photos/3026207/pexels-photo-3026207.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A vibrant sculpture made from recycled glass with cascading droplet forms in ruby red and amber, evoking a flower in full bloom.',
    year: '2025',
    medium: 'Recycled borosilicate glass',
    dimensions: '60 × 40 × 40 cm',
    price: '$2,400',
    status: 'available',
  },
  {
    id: 'a3',
    title: 'Venetian Recycled Cascade',
    category: 'Furniture',
    image: 'https://images.pexels.com/photos/35687707/pexels-photo-35687707.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A chandelier crafted from upcycled Murano-style glass elements, each piece individually blown from reclaimed glass and assembled by hand.',
    year: '2024',
    medium: 'Recycled Murano glass, brass frame',
    dimensions: 'Ø 80 × 120 cm',
    price: '$12,000',
    status: 'commission',
  },
  {
    id: 'a4',
    title: 'Floral Heritage Panel',
    category: 'Stained Glass',
    image: 'https://images.pexels.com/photos/18506953/pexels-photo-18506953.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'An intricate floral panel made from reclaimed stained glass with traditional craftsmanship, designed for a private chapel restoration.',
    year: '2024',
    medium: 'Reclaimed stained glass, copper foil',
    dimensions: '90 × 140 cm',
    price: '$6,200',
    status: 'sold',
  },
  {
    id: 'a5',
    title: 'Confetti Recycled Door',
    category: 'Windows',
    image: 'https://images.pexels.com/photos/32854982/pexels-photo-32854982.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A playful entry door featuring a confetti-style insert made from recycled glass fragments, flooding the foyer with kaleidoscopic light.',
    year: '2025',
    medium: 'Recycled glass, tempered insert',
    dimensions: '90 × 210 cm',
    price: '$3,500',
    status: 'available',
  },
  {
    id: 'a6',
    title: 'Crystal Lotus',
    category: 'Sculptures',
    image: 'https://images.pexels.com/photos/23354474/pexels-photo-23354474.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Delicate white sculptures made from recycled glass resembling lotus flowers, arranged as a contemplative outdoor installation.',
    year: '2024',
    medium: 'Recycled lampworked glass',
    dimensions: 'Variable',
    price: '$1,800',
    status: 'available',
  },
  {
    id: 'a7',
    title: 'Ruby Recycled Accent',
    category: 'Chairs',
    image: 'https://images.pexels.com/photos/33130731/pexels-photo-33130731.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A striking accent piece made from recycled red glass, hand-blown with unique decorative patterns for home and gallery.',
    year: '2025',
    medium: 'Recycled hand-blown glass',
    dimensions: 'Set of 3, 15–30 cm',
    price: '$950',
    status: 'available',
  },
  {
    id: 'a8',
    title: 'Geometric Recycled Lightfall',
    category: 'Stained Glass',
    image: 'https://images.pexels.com/photos/20590888/pexels-photo-20590888.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A modern abstract panel crafted from reclaimed stained glass with bold geometric patterns and vivid color blocking.',
    year: '2025',
    medium: 'Reclaimed stained glass, lead came',
    dimensions: '100 × 160 cm',
    price: '$5,200',
    status: 'available',
  },
  {
    id: 'a9',
    title: 'Spiral Recycled Orbs',
    category: 'Sculptures',
    image: 'https://images.pexels.com/photos/388848/pexels-photo-388848.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Vibrant orbs made from recycled glass with internal spirals, designed as a hanging installation for a garden pavilion.',
    year: '2024',
    medium: 'Recycled hand-blown glass',
    dimensions: 'Ø 15 cm each, set of 6',
    price: '$2,100',
    status: 'available',
  },
  {
    id: 'a10',
    title: 'Recycled Art Deco Table',
    category: 'Tables',
    image: 'https://images.pexels.com/photos/6775410/pexels-photo-6775410.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A colorful recycled glass table piece with an artistic floral design, perfect as a standalone statement piece.',
    year: '2025',
    medium: 'Recycled hand-blown and painted glass',
    dimensions: '35 × 18 cm',
    price: '$680',
    status: 'available',
  },
  {
    id: 'a11',
    title: 'Palace Recycled Windows',
    category: 'Windows',
    image: 'https://images.pexels.com/photos/20052007/pexels-photo-20052007.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Intricate windows crafted from reclaimed stained glass for a palace interior restoration, featuring ornate period patterns.',
    year: '2023',
    medium: 'Reclaimed restoration glass, lead came',
    dimensions: 'Variable, 8 panels',
    price: 'On request',
    status: 'sold',
  },
  {
    id: 'a12',
    title: 'Mosaic Recycled Symphony',
    category: 'Stained Glass',
    image: 'https://images.pexels.com/photos/34432232/pexels-photo-34432232.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A colorful panel made from reclaimed stained glass with abstract mosaic patterns, commissioned for a modern art gallery.',
    year: '2025',
    medium: 'Reclaimed stained glass, copper foil',
    dimensions: '110 × 170 cm',
    price: '$5,800',
    status: 'commission',
  },
];

export const services: Service[] = [
  {
    id: 'stained-glass',
    slug: 'stained-glass',
    title: 'Recycled Glass Windows',
    shortDescription: 'Bespoke recycled glass panels and windows for homes, churches, and commercial spaces.',
    description: 'From traditional restorations to contemporary installations, our studio transforms reclaimed glass into stunning windows. Each panel is hand-cut, leaded, and finished to last generations.',
    image: 'https://images.pexels.com/photos/206935/pexels-photo-206935.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'PanelsTopLeft',
    features: [
      'Custom design consultation',
      'Hand-cut and leaded construction',
      'Historical restoration & repair',
      'Architectural installation',
      'Protective glazing options',
    ],
    process: [
      { step: 'Consultation', detail: 'We discuss your vision, space, and light conditions to develop a concept.' },
      { step: 'Design', detail: 'Full-scale cartoons and color samples are created for your approval.' },
      { step: 'Fabrication', detail: 'Reclaimed glass is hand-cut, painted, fired, and leaded by master craftsmen.' },
      { step: 'Installation', detail: 'Professional installation with protective framing and weatherproofing.' },
    ],
  },
  {
    id: 'glass-blowing',
    slug: 'glass-blowing',
    title: 'Recycled Glass Sculptures',
    shortDescription: 'Hand-blown sculptures and art pieces shaped from reclaimed glass at the furnace.',
    description: 'Our hot shop is the heart of the studio. Using techniques passed down through generations, our artisans transform recycled and reclaimed glass into sculptures and one-of-a-kind art pieces.',
    image: 'https://images.pexels.com/photos/29893062/pexels-photo-29893062.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'Flame',
    features: [
      'Sculptural commissions',
      'Hand-blown vessels & vases',
      'Gallery exhibition pieces',
      'Collaborative artist editions',
      'Studio demonstrations',
    ],
    process: [
      { step: 'Concept', detail: 'We explore form, color, and scale to define your sculptural vision.' },
      { step: 'Prototyping', detail: 'Test pieces are created to refine technique and aesthetics.' },
      { step: 'Production', detail: 'Final pieces are blown from recycled glass and shaped at the furnace.' },
      { step: 'Finishing', detail: 'Cold-working, polishing, and signing of the completed work.' },
    ],
  },
  {
    id: 'lighting',
    slug: 'lighting',
    title: 'Recycled Glass Furniture',
    shortDescription: 'Murano-inspired chandeliers and sculptural furniture from upcycled glass.',
    description: 'Our furniture atelier creates chandeliers and sculptural pieces from recycled glass. Each fixture is composed of individually blown reclaimed glass elements, assembled around custom frames.',
    image: 'https://images.pexels.com/photos/36299919/pexels-photo-36299919.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'Lightbulb',
    features: [
      'Murano-style chandeliers',
      'Sculptural pendant lighting',
      'Architectural light features',
      'LED-integrated designs',
      'Restoration of vintage fixtures',
    ],
    process: [
      { step: 'Site Visit', detail: 'We assess your space, ceiling structure, and lighting needs.' },
      { step: 'Design', detail: 'Renderings and material samples define the fixture concept.' },
      { step: 'Glasswork', detail: 'Each glass element is blown from recycled glass and finished by hand.' },
      { step: 'Assembly', detail: 'Elements are wired, mounted, and tested before delivery.' },
    ],
  },
  {
    id: 'tableware',
    slug: 'tableware',
    title: 'Recycled Glass Tables',
    shortDescription: 'Functional art for the table — recycled glass vessels, bowls, and decorative pieces.',
    description: 'Our tableware line bridges functional objects and fine art using recycled glass. Each piece is individually crafted from reclaimed glass, making every vase, bowl, and vessel unique.',
    image: 'https://images.pexels.com/photos/31280744/pexels-photo-31280744.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'Wine',
    features: [
      'Hand-blown vases & vessels',
      'Decorative bowls & plates',
      'Limited edition collections',
      'Custom dinnerware sets',
      'Gift & corporate pieces',
    ],
    process: [
      { step: 'Selection', detail: 'Choose from our collection or commission a custom set.' },
      { step: 'Production', detail: 'Pieces are blown from recycled glass in batches to ensure cohesive style.' },
      { step: 'Quality', detail: 'Each piece is inspected, polished, and signed.' },
      { step: 'Delivery', detail: 'Carefully packaged and delivered with certificate of authenticity.' },
    ],
  },
  {
    id: 'restoration',
    slug: 'restoration',
    title: 'Recycled Glass Restoration',
    shortDescription: 'Expert restoration of historic stained glass using reclaimed materials.',
    description: 'We bring new life to historic stained glass and antique pieces using reclaimed glass. Our restoration team combines traditional techniques with modern conservation methods.',
    image: 'https://images.pexels.com/photos/19850125/pexels-photo-19850125.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'Hammer',
    features: [
      'Historic stained glass restoration',
      'Lead came replacement',
      'Glass crack repair & epoxy',
      'Protective glazing installation',
      'Documentation & appraisal',
    ],
    process: [
      { step: 'Assessment', detail: 'We document the piece’s condition and historical context.' },
      { step: 'Treatment Plan', detail: 'A detailed restoration plan is developed and approved.' },
      { step: 'Restoration', detail: 'Damaged elements are repaired with matching reclaimed materials.' },
      { step: 'Reinstallation', detail: 'The restored piece is reinstalled with protective measures.' },
    ],
  },
  {
    id: 'workshops',
    slug: 'workshops',
    title: 'Recycled Glass Workshops',
    shortDescription: 'Hands-on recycled glassmaking experiences for all skill levels.',
    description: 'Experience the magic of recycled glassmaking firsthand. Our studio offers workshops led by master artisans, from beginner introductions to advanced techniques.',
    image: 'https://images.pexels.com/photos/10166995/pexels-photo-10166995.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'GraduationCap',
    features: [
      'Beginner recycled glass blowing intro',
      'Stained glass fundamentals',
      'Lampworking & bead making',
      'Advanced master classes',
      'Private group experiences',
    ],
    process: [
      { step: 'Book', detail: 'Choose a workshop date and skill level that suits you.' },
      { step: 'Safety Briefing', detail: 'We begin with studio safety and tool orientation.' },
      { step: 'Hands-on', detail: 'Work directly with recycled glass under expert guidance.' },
      { step: 'Take Home', detail: 'Your finished pieces are annealed and ready for pickup.' },
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    slug: 'art-of-stained-glass',
    title: 'The Living Art of Recycled Stained Glass',
    excerpt: 'How a thousand-year-old craft continues to shape contemporary architecture using reclaimed and recycled glass.',
    content: [
      'Stained glass is one of the oldest surviving art forms, yet it remains profoundly contemporary. For over a millennium, artisans have arranged pieces of colored glass within lead frameworks to tell stories, filter light, and transform spaces.',
      'In our studio, we approach every recycled stained glass commission as a dialogue between tradition and sustainability. We study the architecture, the path of the sun across the room, and the emotional register our client wants to achieve. A panel for a chapel demands reverence and stillness; a panel for a modern home may call for bold geometry and vivid color.',
      'The process itself has changed remarkably little. Reclaimed glass is still cut by hand using diamond-tipped tools. Painted details are still fired in a kiln at 650 degrees Celsius. Lead came — the H-shaped strips that hold the glass — is still stretched and bent by hand. What has changed is our source material: we now work primarily with recycled and reclaimed glass, giving new life to materials that would otherwise be lost.',
      'What makes recycled stained glass unlike any other medium is its relationship with light. A painting on canvas looks the same at noon and midnight. A stained glass window is a different piece of art with every passing hour. It is, in a sense, a collaboration between the artist, the sun, and the reclaimed glass itself.',
    ],
    image: 'https://images.pexels.com/photos/15937497/pexels-photo-15937497.jpeg?auto=compress&cs=tinysrgb&w=1200',
    author: 'Elena Vasquez',
    authorRole: 'Master Artisan',
    date: 'August 2, 2025',
    readTime: '6 min read',
    category: 'Craft',
  },
  {
    id: 'b2',
    slug: 'furnace-to-form',
    title: 'From Furnace to Form: Recycled Glass in the Hot Shop',
    excerpt: 'Step inside our glassblowing studio and follow a piece of reclaimed glass from molten gather to finished sculpture.',
    content: [
      'The furnace runs at 1100 degrees Celsius, twenty-four hours a day. It never sleeps. When we arrive in the morning, the recycled glass inside is a luminous orange pool, perfectly still, waiting.',
      'A blowpipe is dipped into the furnace and turned, gathering a blob of molten recycled glass on the end. It emerges glowing, almost liquid, and is immediately rolled on a steel marver to shape it. The first few seconds are a race against cooling — glass stiffens quickly once it leaves the heat.',
      'Color is added by rolling the gather over frit — crushed recycled colored glass — or by dipping it into a pot of opaque enamel. Each layer of color is reheated to fuse. A single piece may carry five or six layers, building depth and complexity from reclaimed materials.',
      'The glass is then blown — a small puff of air through the pipe creates a bubble inside the gather. From there, the artisan shapes the piece using wet newspaper pads, wooden blocks, and gravity. It is a dance of heat, timing, and instinct, learned over years of practice.',
      'Once shaped, the piece is transferred to an annealer — a kiln that cools slowly over 14 hours to room temperature. This prevents thermal shock and ensures the recycled glass will last for centuries. The next morning, it is cold-worked, polished, and signed. A day in the life of a single piece of recycled glass.',
    ],
    image: 'https://images.pexels.com/photos/29893062/pexels-photo-29893062.jpeg?auto=compress&cs=tinysrgb&w=1200',
    author: 'Marco Bianchi',
    authorRole: 'Hot Shop Director',
    date: 'July 18, 2025',
    readTime: '5 min read',
    category: 'Studio Life',
  },
  {
    id: 'b3',
    slug: 'murano-tradition',
    title: 'Murano: An Island of Recycled Glass',
    excerpt: 'Tracing the thousand-year legacy of Venetian glassmaking and how its recycled traditions influence our studio today.',
    content: [
      'In 1291, the glassmakers of Venice were ordered to move their furnaces to the island of Murano. The official reason was fire safety — the furnaces had already burned much of the city. But the move also served another purpose: it concentrated the industry’s secrets on an island the Republic could control.',
      'For centuries, Murano was the glassmaking capital of the world. Its artisans developed cristallo — a clear, soda-lime glass as transparent as rock crystal — and perfected techniques like millefiori, lattimo, and calcedonio. Murano glassmakers were forbidden on pain of death from leaving the Republic, lest their secrets escape.',
      'Today, Murano is still a living glassmaking center, and its traditions — including its historical practice of recycling glass cullet — inform our work deeply. Our chandeliers draw on Murano’s tradition of elaborate, multi-element fixtures. Our use of recycled color — vivid, unapologetic, layered — echoes the Venetian sensibility.',
      'But we are not copyists. We study Murano to understand what makes a piece feel alive: the confidence of the hand, the willingness to let recycled glass be glass — to celebrate its weight, its color, its imperfections. That is the Murano lesson we carry into every piece we make from reclaimed materials.',
    ],
    image: 'https://images.pexels.com/photos/35687707/pexels-photo-35687707.jpeg?auto=compress&cs=tinysrgb&w=1200',
    author: 'Sofia Romano',
    authorRole: 'Design Lead',
    date: 'July 3, 2025',
    readTime: '7 min read',
    category: 'Heritage',
  },
  {
    id: 'b4',
    slug: 'designing-with-light',
    title: 'Designing With Light: A Recycled Glass Philosophy',
    excerpt: 'Why light — not glass — is our true medium, and how recycled glass shapes every design decision we make.',
    content: [
      'Recycled glass is the material we shape, but light is the medium we design with. This distinction is the foundation of our studio philosophy.',
      'When we begin a commission, the first question is not "what should it look like?" but "what should the light do?" Should it be warm and diffused, like candlelight through a frosted pane of reclaimed glass? Should it be sharp and directional, casting colored shadows across a floor? Should it change character through the day?',
      'This approach means we think about recycled glass the way a composer thinks about notes. A single piece of reclaimed glass is not an object — it is an instruction to light. Red recycled glass tells light to be warm. Textured reclaimed glass tells light to scatter. Clear recycled glass tells light to pass through and carry the world with it.',
      'This philosophy shapes our material choices. We use recycled antique glass — mouth-blown from reclaimed materials, with subtle variations — because it gives light a living, breathing quality. We use recycled flash glass — a thin layer of color over clear reclaimed glass — because it allows us to cut through to create depth. Every choice is in service of light.',
      'When a client sees the finished piece for the first time, they are not looking at recycled glass. They are looking at light, shaped by reclaimed glass, filling their space. That is the moment we design for.',
    ],
    image: 'https://images.pexels.com/photos/33585894/pexels-photo-33585894.jpeg?auto=compress&cs=tinysrgb&w=1200',
    author: 'Elena Vasquez',
    authorRole: 'Master Artisan',
    date: 'June 20, 2025',
    readTime: '5 min read',
    category: 'Philosophy',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'James Whitford',
    role: 'Architect, Whitford & Co.',
    quote: 'The recycled glass panel they created for our project transformed the entire space. The craftsmanship is extraordinary — every piece of reclaimed glass feels intentional, alive with light.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Amara Okafor',
    role: 'Interior Designer',
    quote: 'I have worked with many glass studios, but none match the level of artistry and sustainability here. Their recycled glass chandelier is the centerpiece of my client\'s home.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Father Thomas Brennan',
    role: 'St. Augustine Parish',
    quote: 'The restoration of our 19th-century windows using reclaimed glass was handled with reverence and expertise. The studio understood the history and preserved it beautifully for future generations.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Lena Hoffmann',
    role: 'Gallery Owner',
    quote: 'Their recycled glass sculptures consistently sell out in my gallery. The combination of technical mastery and environmental vision is rare and remarkable.',
    rating: 5,
  },
];

export const portfolioCategories = [
  'All',
  'Chairs',
  'Furniture',
  'Windows',
  'Tables',
  'Sculptures',
  'Stained Glass',
];

export const studioStats = [
  { value: '25+', label: 'Years of Recycled Craft' },
  { value: '1,200+', label: 'Recycled Pieces Created' },
  { value: '40+', label: 'Exhibitions' },
  { value: '8', label: 'Master Artisans' },
];

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Custom Designs', path: '/custom-designs' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];
