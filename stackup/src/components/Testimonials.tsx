import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Michael Thompson',
    role: 'CEO, TechVenture Inc.',
    country: 'United States',
    image: '/images/avatar1.jpg',
    rating: 5,
    text: 'StackUp Web Agency transformed our online presence completely. Shaharyar and his team delivered a stunning website that exceeded our expectations. The attention to detail and professionalism was outstanding. Highly recommended!',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Marketing Director, Global Brands',
    country: 'United Kingdom',
    image: '/images/avatar2.jpg',
    rating: 5,
    text: 'Working with StackUp was an absolute pleasure. They understood our vision from day one and delivered a website that perfectly represents our brand. The e-commerce functionality they built has significantly boosted our sales.',
  },
  {
    id: 3,
    name: 'David Okonkwo',
    role: 'Founder, StartupHub Africa',
    country: 'Nigeria',
    image: '/images/avatar3.jpg',
    rating: 5,
    text: 'Exceptional work! The team at StackUp delivered our project on time and within budget. Their expertise in React.js and modern web technologies is impressive. Our website loads incredibly fast and looks amazing on all devices.',
  },
  {
    id: 4,
    name: 'Sarah Mitchell',
    role: 'Owner, Boutique Fashion',
    country: 'Australia',
    image: '/images/avatar1.jpg',
    rating: 5,
    text: 'I needed a professional e-commerce website for my fashion brand, and StackUp delivered beyond my dreams. The design is elegant, the user experience is seamless, and my customers love it. Truly world-class service!',
  },
  {
    id: 5,
    name: 'Ahmed Hassan',
    role: 'Director, Digital Solutions UAE',
    country: 'UAE',
    image: '/images/avatar3.jpg',
    rating: 5,
    text: 'StackUp Web Agency is our go-to partner for all web development needs. Their WordPress expertise is unmatched, and they consistently deliver high-quality work. Trustworthy, professional, and incredibly talented team.',
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      rotateY: direction > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      rotateY: direction < 0 ? 15 : -15,
    }),
  };

  return (
    <section id="testimonials" className="section-padding bg-gradient-dark relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-300 text-sm font-semibold mb-4 border border-white/10">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Our Clients
            <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent"> Say</span>
          </h2>
          <p className="text-blue-200/60 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients from around the world have to say about working with us.
          </p>
        </motion.div>

        {/* 3D Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Card */}
          <div className="relative h-[400px] sm:h-[350px] perspective-1000" style={{ perspective: '1000px' }}>
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute inset-0"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="glass-dark rounded-3xl p-8 sm:p-10 h-full flex flex-col justify-between">
                  {/* Quote Icon */}
                  <Quote className="w-10 h-10 text-blue-400/30 mb-4" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 flex-1">
                    "{testimonials[currentIndex].text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-blue-400/30">
                      <img
                        src={testimonials[currentIndex].image}
                        alt={testimonials[currentIndex].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-bold">{testimonials[currentIndex].name}</h4>
                      <p className="text-blue-300/70 text-sm">{testimonials[currentIndex].role}</p>
                      <p className="text-blue-300/50 text-xs mt-0.5">{testimonials[currentIndex].country}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-blue-400 w-8' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
