export interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  coverImage: string;
  rating: number;
  description: string;
  pages: number;
  publisher: string;
  category: string;
  reviews: Review[];
}

export const MOCK_BOOKS: Book[] = [
  {
    id: "1",
    title: "The Silent Echo",
    author: "Elena Vance",
    price: 15000,
    coverImage: "https://loremflickr.com/200/300/mystery,forest",
    rating: 4.6,
    category: "Fiction",
    pages: 320,
    publisher: "Aether Publishing",
    description: "In the quiet town of Blackwood, a centuries-old secret whispers through the trees. When Maya, an archivist, discovers a hidden diary in the town library, she is pulled into a mystery that connects her own family's history with the disappearance of the town's founding family in 1894. A beautifully written, suspenseful tale of memory, legacy, and the ghosts of our past.",
    reviews: [
      { id: "r1", reviewerName: "Sarah Miller", rating: 5, comment: "I couldn't put it down! The atmosphere was so rich and the mystery kept me guessing until the very end." },
      { id: "r2", reviewerName: "David K.", rating: 4, comment: "Excellent pacing and beautiful prose. Elena Vance is a writer to watch." }
    ]
  },
  {
    id: "2",
    title: "Atomic Architectures",
    author: "Marcus Chen",
    price: 40000,
    coverImage: "https://loremflickr.com/200/300/coding,server",
    rating: 4.8,
    category: "Technology",
    pages: 480,
    publisher: "TechPress Media",
    description: "Designing scalable systems doesn't have to be overwhelming. Atomic Architectures breaks down complex software systems into fundamental building blocks, teaching you how to design microservices and distributed systems that are resilient, maintainable, and highly performant. A must-read for any modern software developer or architect.",
    reviews: [
      { id: "r3", reviewerName: "Alex H.", rating: 5, comment: "This is the clean code book of the microservices era. Essential reading." },
      { id: "r4", reviewerName: "Maya Patel", rating: 4.5, comment: "Very practical examples. It changed how I structure my React-Native applications." }
    ]
  },
  {
    id: "3",
    title: "The Capital Mindset",
    author: "Raymond Dalio",
    price: 25000,
    coverImage: "https://loremflickr.com/200/300/finance,office",
    rating: 4.4,
    category: "Business",
    pages: 350,
    publisher: "Apex Press",
    description: "What separates successful investors from the rest? Raymond Dalio shares his principles of decision-making, risk assessment, and market cycles. Learn how to cultivate a mindset of radical truth and radical transparency to build wealth and run organizations effectively.",
    reviews: [
      { id: "r5", reviewerName: "John Smith", rating: 4, comment: "Insightful principles that apply to both business and personal growth." },
      { id: "r6", reviewerName: "Leah W.", rating: 5, comment: "A masterpiece of financial wisdom." }
    ]
  },
  {
    id: "4",
    title: "Mindfulness in Motion",
    author: "Dr. Clara Rose",
    price: 13000,
    coverImage: "https://loremflickr.com/200/300/meditation,calm",
    rating: 4.7,
    category: "Self-Help",
    pages: 210,
    publisher: "Harmony Books",
    description: "Discover the power of micro-meditations and active mindfulness. Dr. Clara Rose provides practical exercises for incorporating calm and focus into your hectic daily routines. Perfect for busy professionals seeking balance in an increasingly chaotic world.",
    reviews: [
      { id: "r7", reviewerName: "Emily G.", rating: 5, comment: "The exercises are short and highly effective. I feel less stressed already." }
    ]
  },
  {
    id: "5",
    title: "Cosmic Horizons",
    author: "Dr. Neil Tyson",
    price: 30000,
    coverImage: "https://loremflickr.com/200/300/galaxy,space",
    rating: 4.9,
    category: "Science",
    pages: 410,
    publisher: "Stellar Editions",
    description: "An awe-inspiring journey through the universe, from the big bang to black holes and the search for extraterrestrial life. Dr. Tyson explains the complex laws of astrophysics with clarity, wit, and passion, inviting readers to appreciate our tiny, wonderful place in the cosmos.",
    reviews: [
      { id: "r8", reviewerName: "Mark L.", rating: 5, comment: "Tyson makes astrophysics feel accessible and poetic. Highly recommended!" }
    ]
  },
  {
    id: "6",
    title: "Shadow of the Citadel",
    author: "Richard A. Knaak",
    price: 16000,
    coverImage: "https://loremflickr.com/200/300/castle,fantasy",
    rating: 4.5,
    category: "Fiction",
    pages: 450,
    publisher: "Dragonfly Press",
    description: "The first book in the epic fantasy series 'The Shattered Realms'. When an ancient dark magic threatens to consume the kingdom of Valoria, a young rogue and a disgraced knight must forge an unlikely alliance to find the lost citadel and recover the only weapon that can stop it.",
    reviews: [
      { id: "r9", reviewerName: "Brendan T.", rating: 5, comment: "Classic high fantasy at its absolute best. Fantastic world-building." }
    ]
  },
  {
    id: "7",
    title: "JavaScript: The Next Level",
    author: "Douglas Crockford",
    price: 35000,
    coverImage: "https://loremflickr.com/200/300/javascript,technology",
    rating: 4.7,
    category: "Technology",
    pages: 310,
    publisher: "O'Reilly & Co",
    description: "JavaScript has evolved rapidly. Douglas Crockford dives deep into the modern features of ECMAScript, closures, asynchronous patterns, and meta-programming, showing you how to write expressive, reliable code in JavaScript's modern era.",
    reviews: [
      { id: "r10", reviewerName: "Toby S.", rating: 4.5, comment: "Crockford does it again. Crucial for understanding ESNext patterns." }
    ]
  },
  {
    id: "8",
    title: "Startup Scalability",
    author: "Eric Ries",
    price: 26000,
    coverImage: "https://loremflickr.com/200/300/startup,chart",
    rating: 4.3,
    category: "Business",
    pages: 290,
    publisher: "Crown Business",
    description: "Scaling a business is harder than launching one. Eric Ries builds on his lean principles to offer a roadmap for mid-stage startups seeking to manage hypergrowth without losing their agility and entrepreneurial spirit.",
    reviews: [
      { id: "r11", reviewerName: "Fiona C.", rating: 4, comment: "Very practical advice for managers dealing with rapid scaling." }
    ]
  },
  {
    id: "9",
    title: "Creative Catalyst",
    author: "Julie Cameron",
    price: 17000,
    coverImage: "https://loremflickr.com/200/300/art,paint",
    rating: 4.6,
    category: "Self-Help",
    pages: 250,
    publisher: "TarcherPerigee",
    description: "Unleash your creative potential. Cameron provides a 6-week program of daily writing exercises and artistic excursions designed to break through mental blocks and unlock your unique artistic voice.",
    reviews: [
      { id: "r12", reviewerName: "Anna P.", rating: 5, comment: "This book changed my relationship with my art. Truly catalytic." }
    ]
  },
  {
    id: "10",
    title: "Origins of Life",
    author: "Richard Dawkins",
    price: 22500,
    coverImage: "https://loremflickr.com/200/300/nature,evolution",
    rating: 4.5,
    category: "Science",
    pages: 380,
    publisher: "Oxford University Press",
    description: "An elegant, comprehensive exploration of evolutionary biology. Dawkins traces the history of life from the first self-replicating molecules to the complex diversity of the modern biosphere.",
    reviews: [
      { id: "r13", reviewerName: "Gene S.", rating: 4.5, comment: "Lucid explanations and compelling arguments. A classic science text." }
    ]
  },
  {
    id: "11",
    title: "The Last Horizon",
    author: "Elena Vance",
    price: 16000,
    coverImage: "https://loremflickr.com/200/300/spaceship,cosmos",
    rating: 4.4,
    category: "Fiction",
    pages: 360,
    publisher: "Aether Publishing",
    description: "A thrilling sci-fi adventure set on the edge of the galaxy. A crew of salvage miners discovers an ancient spaceship containing technology that could either save humanity or cause its absolute destruction.",
    reviews: []
  },
  {
    id: "12",
    title: "React Native Deep Dive",
    author: "Marcus Chen",
    price: 45000,
    coverImage: "https://loremflickr.com/200/300/programming,mobile",
    rating: 4.9,
    category: "Technology",
    pages: 520,
    publisher: "TechPress Media",
    description: "Master native bridge communications, complex gestures, and performance optimizations. This book provides deep under-the-hood insights into React Native internals, Hermes engine tuning, and writing native modules in Swift and Kotlin.",
    reviews: [
      { id: "r14", reviewerName: "Devin J.", rating: 5, comment: "The ultimate guide for senior React Native developers." }
    ]
  },
  {
    id: "13",
    title: "Niche Marketing Secrets",
    author: "Raymond Dalio",
    price: 20000,
    coverImage: "https://loremflickr.com/200/300/marketing,target",
    rating: 4.2,
    category: "Business",
    pages: 200,
    publisher: "Apex Press",
    description: "Stop trying to appeal to everyone. Niche Marketing Secrets shows you how to identify highly profitable, under-served segments in any market and build products and campaigns that dominate those spaces.",
    reviews: []
  },
  {
    id: "14",
    title: "Sleep & Performance",
    author: "Dr. Clara Rose",
    price: 14500,
    coverImage: "https://loremflickr.com/200/300/sleep,bed",
    rating: 4.6,
    category: "Self-Help",
    pages: 240,
    publisher: "Harmony Books",
    description: "Sleep is your superpower. Dr. Clara Rose examines the neuroscience of sleep and circadian rhythms, offering actionable advice to optimize your sleep quality and unlock cognitive performance.",
    reviews: [
      { id: "r15", reviewerName: "Ken B.", rating: 5, comment: "Applying these rules completely changed my daily energy levels." }
    ]
  },
  {
    id: "15",
    title: "Quantum Realities",
    author: "Dr. Neil Tyson",
    price: 32000,
    coverImage: "https://loremflickr.com/200/300/quantum,physics",
    rating: 4.8,
    category: "Science",
    pages: 430,
    publisher: "Stellar Editions",
    description: "Enter the bizarre world of quantum mechanics. Dr. Neil Tyson explains superposition, entanglement, and quantum computing, guiding readers through the mind-bending theories that describe reality at its smallest scales.",
    reviews: []
  }
];
