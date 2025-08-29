export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  publishedAt: string;
  imageUrl: string;
  featured: boolean;
  readTime: number;
}

export const articles: Article[] = [
  {
    id: '1',
    title: 'Major Climate Summit Reaches Historic Agreement',
    excerpt: 'World leaders pledge ambitious carbon reduction targets as scientists warn of tipping points.',
    content: `In a groundbreaking development at the Global Climate Summit, representatives from over 190 countries have reached an unprecedented agreement on carbon emission reductions. The accord, dubbed the "Global Carbon Compact," commits signatory nations to achieve net-zero emissions by 2050.

Dr. Sarah Mitchell, lead climate scientist at the International Environmental Institute, hailed the agreement as "the most significant climate action we've seen in decades." The compact includes binding commitments for developed nations to reduce emissions by 50% within the next decade.

The agreement comes as new research indicates several climate tipping points may be closer than previously thought. Arctic ice loss has accelerated dramatically, with scientists observing record-low ice coverage for the third consecutive year.

"This is our moment," declared UN Climate Chief Maria Rodriguez. "The science is clear, the technology exists, and now we have the political will to act decisively."

The compact also establishes a $100 billion climate fund to help developing nations transition to renewable energy sources while adapting to climate impacts already underway.`,
    author: 'Emily Chen',
    category: 'news',
    publishedAt: '2024-01-15T10:30:00Z',
    imageUrl: '/api/placeholder/800/400',
    featured: true,
    readTime: 5
  },
  {
    id: '2',
    title: 'Tech Giants Face New AI Regulation Framework',
    excerpt: 'Government introduces comprehensive guidelines for artificial intelligence development and deployment.',
    content: `The Department of Technology announced sweeping new regulations for artificial intelligence development, marking the first comprehensive federal framework governing AI systems in commercial applications.

The regulations, effective immediately, require companies deploying AI systems to undergo safety assessments and provide transparency reports on algorithmic decision-making processes. Major tech companies have 90 days to comply with initial requirements.

"AI technology has tremendous potential to benefit society, but we must ensure it develops responsibly," said Technology Secretary James Walsh during today's press conference.

The framework addresses concerns about bias in AI systems, data privacy, and the potential displacement of human workers. Companies must now demonstrate that their AI systems undergo regular audits for fairness and accuracy.

Industry leaders have expressed mixed reactions to the announcement. While some praised the clarity the regulations provide, others worry about potential impacts on innovation and competitiveness in global markets.`,
    author: 'David Park',
    category: 'technology',
    publishedAt: '2024-01-14T14:20:00Z',
    imageUrl: '/api/placeholder/600/400',
    featured: false,
    readTime: 4
  },
  {
    id: '3',
    title: 'Championship Finals Set Stage for Historic Showdown',
    excerpt: 'Two undefeated teams prepare for what experts call the game of the decade.',
    content: `Sports fans are in for a treat as the Metro City Eagles and Capital Wolves prepare to face off in what many are calling the most anticipated championship final in recent history. Both teams enter the game with perfect records, setting up a clash between two offensive powerhouses.

The Eagles, led by quarterback Marcus Thompson, have averaged 35 points per game this season. Their high-octane offense has broken multiple league records, including most passing yards in a single season.

Meanwhile, the Wolves have dominated with their ground game, rushing for over 200 yards in their last eight consecutive games. Running back Carlos Martinez has emerged as a dark horse candidate for Most Valuable Player honors.

"This is why we play the game," said Eagles coach Linda Stevens. "Two great teams, both at the top of their game, competing for the ultimate prize."

The game is expected to draw the largest television audience in championship history, with over 50 million viewers anticipated to tune in. Kickoff is set for Sunday at 3 PM Eastern.`,
    author: 'Michael Rodriguez',
    category: 'sports',
    publishedAt: '2024-01-13T09:15:00Z',
    imageUrl: '/api/placeholder/600/400',
    featured: false,
    readTime: 3
  },
  {
    id: '4',
    title: 'The Future of Remote Work: A Cultural Shift',
    excerpt: 'Companies embrace hybrid models as employees demand greater flexibility and work-life balance.',
    content: `The pandemic may be behind us, but its impact on workplace culture continues to reshape how we think about work. A recent survey of 5,000 professionals reveals that 78% prefer hybrid or fully remote work arrangements, fundamentally changing employer-employee relationships.

Companies that initially resisted remote work are now embracing it as a competitive advantage in attracting top talent. Tech startup InnovateCorp recently went fully remote, citing increased productivity and employee satisfaction as key benefits.

"We've discovered that trust and results matter more than physical presence," explains InnovateCorp CEO Rachel Kim. "Our team is more creative and collaborative than ever, even while distributed across three time zones."

However, the shift isn't without challenges. Many organizations struggle with maintaining company culture and ensuring effective communication across distributed teams. Some employees report feelings of isolation and difficulty separating work from personal life.

Urban planners are also grappling with the implications. Downtown business districts, once bustling with office workers, are reimagining their purpose as mixed-use spaces combining residential, retail, and flexible workspace options.

The transformation appears permanent, with economists predicting that remote and hybrid work will remain the norm for knowledge workers well into the future.`,
    author: 'Lisa Thompson',
    category: 'business',
    publishedAt: '2024-01-12T11:45:00Z',
    imageUrl: '/api/placeholder/600/400',
    featured: false,
    readTime: 4
  },
  {
    id: '5',
    title: 'Broadway Returns: Theater District Embraces Innovation',
    excerpt: 'New productions blend traditional storytelling with cutting-edge technology to create immersive experiences.',
    content: `Broadway is experiencing a renaissance as theaters reopen with innovative productions that push the boundaries of traditional stage performance. The latest musical, "Digital Dreams," incorporates augmented reality elements that allow audience members to interact with the performance through mobile apps.

Director Maria Santos describes the production as "theater for the digital age." Audience members can choose different narrative perspectives and access character backstories through their smartphones, creating a personalized experience for each viewer.

"We're not replacing the magic of live theater," Santos explains. "We're enhancing it with technology that brings audiences closer to the story than ever before."

The Theater District has also embraced sustainability initiatives. The restored Majestic Theater now operates entirely on renewable energy, while several productions have eliminated paper programs in favor of digital alternatives.

Critics have praised the creative innovations while noting the importance of preserving theater's essential human elements. The New York Times theater critic praised "Digital Dreams" as "a bold step forward that honors Broadway's past while embracing its future."

Ticket sales have exceeded expectations, with several shows extending their runs through the fall season. Industry analysts predict that these technological integrations will become standard features in future productions.`,
    author: 'Angela Foster',
    category: 'culture',
    publishedAt: '2024-01-11T16:30:00Z',
    imageUrl: '/api/placeholder/600/400',
    featured: false,
    readTime: 4
  },
  {
    id: '6',
    title: 'Healthcare Innovation: AI Diagnostics Show Promise',
    excerpt: 'New artificial intelligence system demonstrates 95% accuracy in early disease detection.',
    content: `A groundbreaking AI diagnostic system developed by researchers at Metropolitan Medical Center has achieved a 95% accuracy rate in detecting early-stage diseases, potentially revolutionizing preventive healthcare.

The system, called MedAI-Pro, analyzes combination of medical imaging, blood work, and patient history to identify patterns associated with various conditions months before traditional diagnostic methods would catch them.

Dr. Patricia Williams, lead researcher on the project, explains that early detection could transform treatment outcomes: "When we catch diseases in their earliest stages, treatment options are more effective and less invasive. This technology could save countless lives."

The AI system has been particularly effective in identifying early-stage cancers, cardiovascular issues, and neurological conditions. In clinical trials involving 10,000 patients, MedAI-Pro correctly identified 95% of cases that were later confirmed through traditional diagnostic methods.

However, medical ethicists raise important questions about AI decision-making in healthcare. Dr. Robert Chen, a bioethicist at the university, emphasizes the need for human oversight: "AI should enhance, not replace, the doctor-patient relationship."

The FDA is currently reviewing the system for approval, with a decision expected within the next six months.`,
    author: 'Dr. Jennifer Liu',
    category: 'news',
    publishedAt: '2024-01-10T08:20:00Z',
    imageUrl: '/api/placeholder/600/400',
    featured: false,
    readTime: 3
  },
  {
    id: '7',
    title: 'The Rise of Sustainable Fashion: Industry Transformation',
    excerpt: 'Fashion brands pivot to eco-friendly practices as consumers demand ethical clothing options.',
    content: `The fashion industry is undergoing a dramatic transformation as brands respond to growing consumer demand for sustainable and ethically-produced clothing. Major retailers are investing billions in eco-friendly materials and manufacturing processes.

Sustainable fashion brand EcoWear has seen 300% growth in the past year, demonstrating the market appetite for environmentally conscious clothing. Their innovative use of recycled ocean plastic and organic cotton has set new industry standards.

"Consumers, especially younger generations, want to align their purchases with their values," explains EcoWear founder Maria Rodriguez. "Sustainability isn't just a trend – it's the future of fashion."

Traditional fashion giants are also adapting. GlobalStyle Corporation recently announced a commitment to achieve carbon neutrality by 2030, while implementing fair labor practices throughout their supply chain.

The shift extends beyond materials to include circular fashion concepts, where clothing is designed for longevity, repair, and eventual recycling. Several brands now offer take-back programs where customers can return worn garments for recycling into new products.

Fashion weeks around the world are showcasing sustainable collections, with designers proving that eco-friendly can also be stylish and innovative. The movement represents a fundamental shift in how the industry approaches design, production, and consumption.`,
    author: 'Sophie Martinez',
    category: 'culture',
    publishedAt: '2024-01-09T13:10:00Z',
    imageUrl: '/api/placeholder/600/400',
    featured: false,
    readTime: 4
  }
];

export function getArticleById(id: string): Article | undefined {
  return articles.find(article => article.id === id);
}

export function getArticlesByCategory(category: string): Article[] {
  return articles.filter(article => article.category === category);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter(article => article.featured);
}

export function searchArticles(query: string): Article[] {
  const lowercaseQuery = query.toLowerCase();
  return articles.filter(article => 
    article.title.toLowerCase().includes(lowercaseQuery) ||
    article.excerpt.toLowerCase().includes(lowercaseQuery) ||
    article.content.toLowerCase().includes(lowercaseQuery)
  );
}
