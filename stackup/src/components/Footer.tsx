import { motion } from 'framer-motion';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/stackup.png';

const footerLinks = {
  services: [
    { name: 'Custom Web Development', href: '#services' },
    { name: 'E-Commerce Solutions', href: '#services' },
    { name: 'WordPress Development', href: '#services' },
    { name: 'UI/UX Design', href: '#services' },
    { name: 'Graphic Design', href: '#services' },
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark-950 text-white relative overflow-hidden">
      {/* Top gradient line */ }
      <div className="h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */ }
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
  <div className="relative w-10 h-10 flex items-center justify-center">
    <img
      src={logo}
      alt="StackUp Logo"
      className="w-10 h-10 object-contain rounded-lg"
    />
  </div>
  <div className="flex flex-col">
    <span className="text-lg font-bold tracking-tight">StackUp</span>
    <span className="text-[10px] font-medium tracking-[0.2em] uppercase -mt-1 text-blue-400">
      Web Agency
    </span>
  </div>
</div>
            <p className="text-dark-400 text-sm leading-relaxed mb-6">
              Building premium websites that drive results. We transform your digital vision into reality with trust and precision.
            </p>
            <div className="space-y-3">
              <a href="mailto:stackupwebagency@gmail.com" className="flex items-center gap-3 text-dark-400 hover:text-blue-400 transition-colors text-sm">
                <Mail className="w-4 h-4" />
                stackupwebagency@gmail.com
              </a>
              <a href="tel:+923222970998" className="flex items-center gap-3 text-dark-400 hover:text-blue-400 transition-colors text-sm">
                <Phone className="w-4 h-4" />
                +92 322 297 0998
              </a>
              <div className="flex items-center gap-3 text-dark-400 text-sm">
                <MapPin className="w-4 h-4" />
                Remote - Worldwide
              </div>
            </div>
          </div>

          {/* Services */ }
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              { footerLinks.services.map((link) => (
                <li key={ link.name }>
                  <a
                    href={ link.href }
                    onClick={ (e) => { e.preventDefault(); scrollToSection(link.href); } }
                    className="text-dark-400 hover:text-blue-400 transition-colors text-sm"
                  >
                    { link.name }
                  </a>
                </li>
              )) }
            </ul>
          </div>

          {/* Company */ }
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3">
              { footerLinks.company.map((link) => (
                <li key={ link.name }>
                  <a
                    href={ link.href }
                    onClick={ (e) => { e.preventDefault(); scrollToSection(link.href); } }
                    className="text-dark-400 hover:text-blue-400 transition-colors text-sm"
                  >
                    { link.name }
                  </a>
                </li>
              )) }
            </ul>
          </div>

          {/* CTA */ }
          <div>
            <h4 className="text-white font-bold mb-6">Start a Project</h4>
            <p className="text-dark-400 text-sm mb-6">
              Ready to elevate your online presence? Let's discuss your next project.
            </p>
            <motion.a
              href="#contact"
              onClick={ (e) => { e.preventDefault(); scrollToSection('#contact'); } }
              whileHover={ { scale: 1.05 } }
              whileTap={ { scale: 0.95 } }
              className="inline-block btn-primary text-white px-6 py-3 rounded-full text-sm font-semibold"
            >
              Get a Free Quote
            </motion.a>
          </div>
        </div>

        {/* Bottom bar */ }
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © { new Date().getFullYear() } StackUp Web Agency. All rights reserved.
          </p>
          <p className="text-dark-500 text-sm">
            Crafted with passion by <span className="text-blue-400">StackUp Team</span>
          </p>
        </div>
      </div>

      {/* Scroll to top button */ }
      <motion.button
        onClick={ scrollToTop }
        className="fixed bottom-24 right-6 w-12 h-12 bg-dark-800 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-dark-700 transition-colors z-40 border border-white/10"
        whileHover={ { scale: 1.1 } }
        whileTap={ { scale: 0.9 } }
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}
