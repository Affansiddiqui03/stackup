import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Code, Eye } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Khareedlo E-Commerce',
    description: 'A premium fashion e-commerce platform featuring Pakistan\'s top brands with advanced filtering, cart management, and seamless checkout.',
    image: '/images/project-ecommerce.jpg',
    tech: ['React.js', 'Tailwind CSS', 'Node.js'],
    category: 'E-Commerce',
    link: '#',
  },
  {
    id: 2,
    title: 'Wilde Restaurant',
    description: 'An elegant luxury restaurant website with reservation system, menu showcase, and immersive visual experience for fine dining.',
    image: '/images/project-restaurant.jpg',
    tech: ['React.js', 'Framer Motion', 'Tailwind CSS'],
    category: 'Restaurant',
    link: '#',
  },
  {
    id: 3,
    title: 'Corporate Solutions',
    description: 'A modern corporate website with team profiles, service showcases, and client portal for a leading business consultancy firm.',
    image: '/images/project-corporate.jpg',
    tech: ['WordPress', 'PHP', 'Custom Theme'],
    category: 'Corporate',
    link: '#',
  },
  {
    id: 4,
    title: 'Creative Portfolio',
    description: 'A stunning personal portfolio website with 3D animations, interactive project showcases, and smooth page transitions.',
    image: '/images/project-portfolio.jpg',
    tech: ['React.js', 'Three.js', 'GSAP'],
    category: 'Portfolio',
    link: 'https://shaharyar-portfolio-qqv4.vercel.app/',
  },
  {
    id: 5,
    title: 'Blog Platform',
    description: 'A feature-rich WordPress blog with custom themes, SEO optimization, and social media integration for content creators.',
    image: '/images/project-wordpress.jpg',
    tech: ['WordPress', 'Custom Theme', 'SEO'],
    category: 'Blog',
    link: '#',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    setMousePosition({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setMousePosition({ x: 0, y: 0 }); }}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg) scale(1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
      }}
      className="group relative"
    >
      <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500">
        {/* Image Container */}
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            animate={{
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/40 to-transparent flex items-end justify-between p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
              >
                <Eye className="w-5 h-5 text-white" />
              </a>
              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
                <Code className="w-5 h-5 text-white" />
              </button>
            </div>
          </motion.div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-dark-800 text-xs font-semibold rounded-full">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-dark-900 mb-2 group-hover:text-blue-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-dark-500 text-sm leading-relaxed mb-4">
            {project.description}
          </p>
          
          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-md">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{
            boxShadow: isHovered 
              ? '0 0 40px rgba(59, 130, 246, 0.3), inset 0 0 40px rgba(59, 130, 246, 0.05)' 
              : '0 0 0px rgba(59, 130, 246, 0)',
          }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 mb-4">
            Featured
            <span className="text-gradient"> Projects</span>
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            Explore our latest work and see how we bring ideas to life with stunning digital experiences.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Portfolio Links */}
      </div>
    </section>
  );
}
