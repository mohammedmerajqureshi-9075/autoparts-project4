import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-gradient-to-br from-[#e50914] to-[#b00710] rounded-full flex items-center justify-center shadow-2xl glow-effect"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-28 right-8 z-50 w-80 h-96 bg-[#1a1a1a] rounded-2xl shadow-2xl border border-[#2e2e2e] overflow-hidden"
          >
            <div className="h-full flex flex-col">
              <div className="bg-gradient-to-r from-[#e50914] to-[#b00710] p-4">
                <h3 className="font-bold">Need Help?</h3>
                <p className="text-xs opacity-90">We're here to assist you</p>
              </div>
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="bg-[#2e2e2e] rounded-lg p-3 mb-2">
                  <p className="text-sm">Hi! How can we help you today?</p>
                </div>
              </div>
              <div className="p-4 border-t border-[#2e2e2e]">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="w-full bg-[#2e2e2e] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e50914]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChat;
