import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Zap, Target, Heart } from 'lucide-react';

const values = [
  { icon: Shield, title: 'Trust', desc: 'We build lasting relationships through transparency and honesty.' },
  { icon: Zap, title: 'Innovation', desc: 'Cutting-edge solutions using the latest technologies.' },
  { icon: Target, title: 'Precision', desc: 'Attention to detail in every pixel and line of code.' },
  { icon: Heart, title: 'Passion', desc: 'Genuine care for your success drives everything we do.' },
];

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
            About Us
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 mb-4">
            Our Core <span className="text-gradient">Values</span>
          </h2>

          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            The principles that define how we build, design and deliver every project.
          </p>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-2xl p-6 text-center group hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 service-icon-bg rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-7 h-7 text-blue-600" />
                </div>

                <h4 className="text-lg font-bold text-dark-900 mb-2">
                  {value.title}
                </h4>

                <p className="text-sm text-dark-500 leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}