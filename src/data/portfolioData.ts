import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  tags: string[];
  image: string;
  images: string[];
  description: string;
  fullDescription: string;
  client: string;
  year: string;
  duration: string;
  tools: string[];
  liveUrl?: string;
  caseStudyUrl?: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial?: {
    text: string;
    author: string;
    position: string;
  };
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Abstract Design System",
    category: "Branding",
    tags: ["Design System", "Visual Identity", "Typography"],
    image: portfolio1,
    images: [portfolio1, portfolio2, portfolio3],
    description: "Modern geometric design system with purple gradients",
    fullDescription: "A comprehensive design system that establishes visual consistency across all brand touchpoints. This project involved creating a cohesive visual language that balances modern aesthetics with functional usability.",
    client: "Tech Startup",
    year: "2024",
    duration: "3 months",
    tools: ["Figma", "Adobe Illustrator", "Sketch"],
    liveUrl: "#",
    challenge: "The client needed a cohesive visual identity that could scale across multiple platforms while maintaining brand recognition and user engagement.",
    solution: "Developed a modular design system with geometric patterns, consistent color palette, and scalable typography that works across digital and print media.",
    results: [
      "40% increase in brand recognition",
      "Improved user engagement by 25%",
      "Streamlined design process by 60%"
    ],
    testimonial: {
      text: "The design system transformed our entire brand presence. It's both beautiful and incredibly functional.",
      author: "Sarah Johnson",
      position: "CEO, TechFlow"
    }
  },
  {
    id: 2,
    title: "Brand Identity Suite",
    category: "Branding",
    tags: ["Logo Design", "Brand Strategy", "Visual Identity"],
    image: portfolio2,
    images: [portfolio2, portfolio1, portfolio4],
    description: "Complete brand identity with logo and visual elements",
    fullDescription: "A complete brand identity overhaul for a growing business, including logo design, color palette, typography, and brand guidelines that reflect the company's values and vision.",
    client: "Local Business",
    year: "2023",
    duration: "2 months",
    tools: ["Adobe Creative Suite", "Figma", "Photoshop"],
    challenge: "Create a memorable brand identity that stands out in a competitive market while remaining approachable to the target audience.",
    solution: "Designed a clean, modern logo with supporting visual elements that communicate trust, innovation, and accessibility.",
    results: [
      "300% increase in social media engagement",
      "50% improvement in brand recall",
      "Successful market expansion"
    ]
  },
  {
    id: 3,
    title: "Mobile App Interface",
    category: "UI/UX Design",
    tags: ["Mobile Design", "User Experience", "Prototyping"],
    image: portfolio3,
    images: [portfolio3, portfolio5, portfolio6],
    description: "Clean mobile interface with intuitive user experience",
    fullDescription: "A user-centered mobile app design focusing on seamless navigation and engaging user interactions. The project involved extensive user research and iterative design improvements.",
    client: "Mobile App Startup",
    year: "2024",
    duration: "4 months",
    tools: ["Figma", "Principle", "InVision", "Maze"],
    liveUrl: "#",
    caseStudyUrl: "#",
    challenge: "Design an intuitive interface for a complex app while maintaining simplicity and ensuring accessibility for all users.",
    solution: "Implemented user-centered design methodology with extensive testing and iteration to create an interface that balances functionality with visual appeal.",
    results: [
      "4.8/5 app store rating",
      "95% user task completion rate",
      "30% increase in daily active users"
    ],
    testimonial: {
      text: "The app design exceeded our expectations. Users love the interface and our retention rates have never been better.",
      author: "Michael Chen",
      position: "Product Manager, AppTech"
    }
  },
  {
    id: 4,
    title: "Product Packaging",
    category: "Print Design",
    tags: ["Packaging", "Product Design", "Brand Extension"],
    image: portfolio4,
    images: [portfolio4, portfolio2, portfolio1],
    description: "Elegant packaging design with premium feel",
    fullDescription: "Luxury product packaging that communicates quality and attention to detail. The design needed to work across multiple product lines while maintaining brand consistency.",
    client: "Premium Goods Co.",
    year: "2023",
    duration: "6 weeks",
    tools: ["Adobe Illustrator", "Photoshop", "3D Mockups"],
    challenge: "Create packaging that reflects the premium nature of the products while being cost-effective and environmentally conscious.",
    solution: "Developed a sustainable packaging solution using eco-friendly materials with elegant design elements that enhance the unboxing experience.",
    results: [
      "25% increase in product sales",
      "Positive customer feedback on packaging",
      "Award nomination for sustainable design"
    ]
  },
  {
    id: 5,
    title: "Digital Illustrations",
    category: "Illustration",
    tags: ["Digital Art", "Custom Illustrations", "Creative Direction"],
    image: portfolio5,
    images: [portfolio5, portfolio3, portfolio6],
    description: "Creative digital artwork and illustrations",
    fullDescription: "A series of custom digital illustrations for various marketing campaigns and brand communications. Each piece tells a unique story while maintaining visual consistency.",
    client: "Marketing Agency",
    year: "2024",
    duration: "Ongoing",
    tools: ["Adobe Illustrator", "Procreate", "Photoshop"],
    challenge: "Create a diverse set of illustrations that work across different campaigns while maintaining a cohesive artistic style.",
    solution: "Developed a flexible illustration style guide that allows for creative expression while ensuring brand alignment across all pieces.",
    results: [
      "Featured in design publications",
      "200% increase in social engagement",
      "Extended contract for additional work"
    ]
  },
  {
    id: 6,
    title: "Website Design",
    category: "Web Design",
    tags: ["Web Design", "Responsive Design", "User Experience"],
    image: portfolio6,
    images: [portfolio6, portfolio1, portfolio3],
    description: "Modern website with clean layout and smooth interactions",
    fullDescription: "A responsive website design that prioritizes user experience and conversion optimization. The project included comprehensive UX research and A/B testing.",
    client: "E-commerce Business",
    year: "2024",
    duration: "3 months",
    tools: ["Figma", "Webflow", "Analytics Tools"],
    liveUrl: "#",
    challenge: "Redesign an outdated website to improve user engagement and increase conversion rates while maintaining SEO rankings.",
    solution: "Created a modern, responsive design with optimized user flows and improved information architecture based on user behavior data.",
    results: [
      "150% increase in conversion rate",
      "40% improvement in page load speed",
      "60% increase in average session duration"
    ],
    testimonial: {
      text: "Our new website has transformed our business. The design is beautiful and our customers find everything they need easily.",
      author: "Emma Rodriguez",
      position: "Marketing Director, ShopTech"
    }
  },
  {
    id: 6,
    title: "Website Design",
    category: "Web Design",
    tags: ["Web Design", "Responsive Design", "User Experience"],
    image: portfolio6,
    images: [portfolio6, portfolio1, portfolio3],
    description: "Modern website with clean layout and smooth interactions",
    fullDescription: "A responsive website design that prioritizes user experience and conversion optimization. The project included comprehensive UX research and A/B testing.",
    client: "E-commerce Business",
    year: "2024",
    duration: "3 months",
    tools: ["Figma", "Webflow", "Analytics Tools"],
    liveUrl: "#",
    challenge: "Redesign an outdated website to improve user engagement and increase conversion rates while maintaining SEO rankings.",
    solution: "Created a modern, responsive design with optimized user flows and improved information architecture based on user behavior data.",
    results: [
      "150% increase in conversion rate",
      "40% improvement in page load speed",
      "60% increase in average session duration"
    ],
    testimonial: {
      text: "Our new website has transformed our business. The design is beautiful and our customers find everything they need easily.",
      author: "Emma Rodriguez",
      position: "Marketing Director, ShopTech"
    }
  }
];

export const categories = [
  "All",
  "Branding",
  "UI/UX Design", 
  "Print Design",
  "Illustration",
  "Web Design"
];