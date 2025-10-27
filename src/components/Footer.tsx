import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const socialIcons = [
    { Icon: Facebook, href: '#' },
    { Icon: Twitter, href: '#' },
    { Icon: Instagram, href: '#' },
    { Icon: Youtube, href: '#' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#0d0d0d] to-[#1a1a1a] pt-16 pb-8">
      <div className="absolute inset-0 bg-gradient-to-r from-[#e50914]/5 via-transparent to-[#e50914]/5 animate-pulse"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#e50914] to-[#b00710] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AP</span>
              </div>
              <span className="text-xl font-bold tracking-wider">AUTO PARTS</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium automotive parts and accessories for performance enthusiasts. Quality you can trust.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-[#e50914]">Quick Links</h3>
            <ul className="space-y-2">
              {['Shop All', 'New Arrivals', 'Best Sellers', 'Clearance'].map((item) => (
                <li key={item}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-[#e50914]">Support</h3>
            <ul className="space-y-2">
              {['FAQ', 'Shipping Info', 'Returns', 'Warranty'].map((item) => (
                <li key={item}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-[#e50914]">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-[#e50914]" />
                <span>1-800-AUTO-PART</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-[#e50914]" />
                <span>info@autoparts.com</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-[#e50914] mt-1" />
                <span>123 Performance Blvd, Detroit, MI 48201</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © 2025 Auto Parts. All rights reserved.
            </p>

            <div className="flex items-center space-x-4">
              {socialIcons.map(({ Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-[#2e2e2e] flex items-center justify-center hover:bg-[#e50914] transition-colors group"
                >
                  <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
