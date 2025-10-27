import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      Icon: Phone,
      title: 'Phone',
      details: ['1-800-AUTO-PART', 'Mon-Fri: 8AM - 8PM'],
    },
    {
      Icon: Mail,
      title: 'Email',
      details: ['info@autoparts.com', 'support@autoparts.com'],
    },
    {
      Icon: MapPin,
      title: 'Address',
      details: ['123 Performance Blvd', 'Detroit, MI 48201'],
    },
    {
      Icon: Clock,
      title: 'Business Hours',
      details: ['Mon-Fri: 8AM - 8PM', 'Sat-Sun: 9AM - 6PM'],
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-[#0d0d0d] to-[#1a1a1a]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-black mb-4">
            GET IN <span className="text-[#e50914]">TOUCH</span>
          </h1>
          <p className="text-gray-400 text-lg">We're here to help with your automotive needs</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-[#1a1a1a] to-[#2e2e2e] p-8 rounded-2xl border border-[#2e2e2e] hover:border-[#e50914] transition-colors text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#e50914] to-[#b00710] rounded-full flex items-center justify-center mx-auto mb-4">
                <info.Icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{info.title}</h3>
              {info.details.map((detail, i) => (
                <p key={i} className="text-gray-400 text-sm">
                  {detail}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-3xl font-black mb-6">
              SEND US A <span className="text-[#e50914]">MESSAGE</span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2e2e2e] rounded-lg focus:outline-none focus:border-[#e50914] transition-colors"
                  />
                </motion.div>

                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2e2e2e] rounded-lg focus:outline-none focus:border-[#e50914] transition-colors"
                  />
                </motion.div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2e2e2e] rounded-lg focus:outline-none focus:border-[#e50914] transition-colors"
                  />
                </motion.div>

                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2e2e2e] rounded-lg focus:outline-none focus:border-[#e50914] transition-colors"
                  />
                </motion.div>
              </div>

              <motion.div whileFocus={{ scale: 1.02 }}>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2e2e2e] rounded-lg focus:outline-none focus:border-[#e50914] transition-colors resize-none"
                ></textarea>
              </motion.div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-[#e50914] to-[#b00710] rounded-lg font-bold text-lg flex items-center justify-center space-x-2 glow-effect"
              >
                <span>SEND MESSAGE</span>
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="relative h-[600px] rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale"
            ></iframe>
            <div className="absolute bottom-8 left-8 right-8 z-20 bg-[#1a1a1a]/90 backdrop-blur-md p-6 rounded-xl border border-[#2e2e2e]">
              <h3 className="text-xl font-bold mb-2">Visit Our Store</h3>
              <p className="text-gray-400 text-sm">
                Come visit our showroom to see our products in person and speak with our experts.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-[#e50914]/10 to-[#b00710]/10 p-8 md:p-12 rounded-2xl border border-[#e50914]/20 text-center"
        >
          <h2 className="text-3xl font-black mb-4">NEED IMMEDIATE ASSISTANCE?</h2>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Our customer support team is available 24/7 to answer your questions and help you find the perfect
            parts for your vehicle.
          </p>
          <motion.a
            href="tel:1-800-AUTO-PART"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#e50914] to-[#b00710] rounded-full font-bold glow-effect"
          >
            <Phone className="w-5 h-5" />
            <span>CALL NOW: 1-800-AUTO-PART</span>
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
