import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

// ─── EmailJS Configuration ───────────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Add Gmail service → copy Service ID below
// 3. Create an Email Template with variables: {{from_name}}, {{from_email}}, {{message}}, {{to_email}}
// 4. Replace the three placeholders below and you're live.
const EMAILJS_SERVICE_ID  = 'service_9xr9nm6';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_zcvrtce';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'cXF-Hm2jorYv9r-l1';   // e.g. 'abcDEFghiJKLmno'
// ─────────────────────────────────────────────────────────────────────────────

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef    = useRef<HTMLFormElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status,   setStatus]   = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('loading');
    setErrorMsg('');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err: unknown) {
      console.error('EmailJS error:', err);
      setErrorMsg('Something went wrong. Please try again or reach us directly by email.');
      setStatus('error');
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Agency Email',
      value: 'stackupwebagency@gmail.com',
      href: 'mailto:stackupwebagency@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone / WhatsApp',
      value: '+92 322 297 0998',
      href: 'tel:+923222970998',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Remote — Worldwide',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-gradient-soft relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-100/30 to-transparent" />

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
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 mb-4">
            Let's Build Something
            <span className="text-gradient"> Amazing</span>
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            Ready to start your next project? We'd love to hear from you. Reach out and let's discuss how we can help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-dark-900 mb-6">Contact Information</h3>
              <div className="space-y-5">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 service-icon-bg rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                      <info.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-dark-400 mb-0.5">{info.label}</p>
                      <p className="text-dark-800 font-medium group-hover:text-blue-600 transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-5 h-5 text-green-500" />
                <h4 className="font-bold text-dark-900">Availability</h4>
              </div>
              <p className="text-dark-500 text-sm">
                We typically respond within 2–4 hours during business hours. Available for urgent projects and consultations.
              </p>
            </motion.div>

            <motion.a
              href="https://wa.me/923222970998"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold">Chat on WhatsApp</p>
                <p className="text-green-100 text-sm">Quick response guaranteed</p>
              </div>
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-2xl p-8 lg:p-10 shadow-xl">
              <h3 className="text-xl font-bold text-dark-900 mb-2">Send us a Message</h3>
              <p className="text-dark-500 text-sm mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              {/* Success */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-5">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-dark-900 mb-2">Message Sent! 🎉</h4>
                  <p className="text-dark-500 max-w-xs">
                    Thank you for reaching out. We've received your message and will reply within 2–4 hours.
                  </p>
                </motion.div>
              )}

              {/* Error banner */}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4 mb-6"
                >
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">{errorMsg}</p>
                </motion.div>
              )}

              {/* Form */}
              {status !== 'success' && (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <input type="hidden" name="to_email" value="stackupwebagency@gmail.com" />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-2">Your Name</label>
                      <input
                        type="text"
                        name="from_name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-dark-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white/80"
                        placeholder="Enter Your Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        name="from_email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-dark-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white/80"
                        placeholder="Enter Email Address"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-700 mb-2">Your Message</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-dark-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white/80 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={status !== 'loading' ? { scale: 1.02 } : {}}
                    whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
                    className="w-full btn-primary text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
