import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Globe, 
  ShoppingCart, 
  Layers, 
  Palette, 
  PenTool,
  ArrowUpRight
} from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Custom Web Development',
    description: 'Bespoke websites built from scratch using React.js, Next.js, and modern frameworks. Fully responsive, SEO-optimized, and performance-driven.',
    features: ['React.js & Next.js', 'Responsive Design', 'SEO Optimized', 'Fast Performance'],
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Development',
    description: 'Powerful online stores that convert visitors into customers. Complete with payment integration, inventory management, and analytics.',
    features: ['Payment Integration', 'Inventory System', 'User Dashboard', 'Analytics'],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Layers,
    title: 'WordPress Development',
    description: 'Custom WordPress themes and plugins tailored to your brand. Easy-to-manage CMS solutions with stunning designs.',
    features: ['Custom Themes', 'Plugin Development', 'CMS Integration', 'Easy Management'],
    color: 'from-blue-600 to-indigo-600',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'User-centered design that delights. We create intuitive interfaces and seamless user experiences that keep visitors engaged.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing'],
    color: 'from-indigo-500 to-purple-600',
  },
  {
    icon: PenTool,
    title: 'Graphic Design',
    description: 'Stunning visuals that tell your brand story. From logos to marketing materials, we create designs that make an impact.',
    features: ['Logo Design', 'Brand Identity', 'Marketing Assets', 'Social Media'],
    color: 'from-purple-500 to-pink-500',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    setMousePosition({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setMousePosition({ x: 0, y: 0 }); }}
      style={{
        transform: isHovered 
          ? `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg) translateZ(20px)` 
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
      }}
      className="group relative"
    >
      <div className="relative bg-white rounded-2xl p-8 border border-dark-100 hover:border-blue-200 transition-colors duration-300 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 h-full">
        {/* Gradient top bar */}
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <service.icon className="w-7 h-7 text-white" />
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-dark-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-dark-500 text-sm leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6">
          {service.features.map((feature) => (
            <span key={feature} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
              {feature}
            </span>
          ))}
        </div>

        {/* Link */}
        <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm group/link cursor-pointer">
          <span>Learn More</span>
          <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-gradient-soft relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-blue-600 text-sm font-semibold mb-4 shadow-sm">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 mb-4">
            Solutions That
            <span className="text-gradient"> Drive Growth</span>
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            From concept to launch, we provide end-to-end web solutions tailored to your business needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
