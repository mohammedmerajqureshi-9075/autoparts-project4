import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ShoppingCart, Star, Truck, Shield, RefreshCw, ArrowLeft } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  brand?: string;
}

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
}

const ProductDetailPage = ({ product, onBack }: ProductDetailPageProps) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  const imageRef = useRef<HTMLDivElement>(null);
  const stickyBarRef = useRef<HTMLDivElement>(null);

  const images = [product.image, product.image, product.image, product.image];

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specs', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
  ];

  useEffect(() => {
    if (imageRef.current) {
      gsap.from(imageRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      });
    }

    const handleScroll = () => {
      if (stickyBarRef.current) {
        const scrollY = window.scrollY;
        if (scrollY > 500) {
          gsap.to(stickyBarRef.current, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out',
          });
        } else {
          gsap.to(stickyBarRef.current, {
            y: -100,
            duration: 0.3,
            ease: 'power2.out',
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [selectedImage]);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-[#0d0d0d] to-[#1a1a1a]">
      <div
        ref={stickyBarRef}
        className="fixed top-20 left-0 right-0 bg-[#0d0d0d]/95 backdrop-blur-md z-30 py-4 shadow-lg -translate-y-full"
      >
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
            <div>
              <h3 className="font-bold">{product.name}</h3>
              <p className="text-[#e50914] font-bold">${product.price.toFixed(2)}</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-[#e50914] to-[#b00710] rounded-lg font-bold flex items-center space-x-2 glow-effect"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>ADD TO CART</span>
          </motion.button>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <motion.button
          whileHover={{ x: -5 }}
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Shop</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div ref={imageRef} className="relative h-[500px] mb-4 overflow-hidden rounded-2xl">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`h-24 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                    selectedImage === index ? 'border-[#e50914]' : 'border-[#2e2e2e]'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm text-gray-400">{product.brand || 'Premium'}</span>
            </div>
            <h1 className="text-4xl font-black mb-4">{product.name}</h1>

            <div className="flex items-center space-x-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#e50914] text-[#e50914]" />
              ))}
              <span className="text-gray-400">(127 reviews)</span>
            </div>

            <div className="flex items-baseline space-x-4 mb-8">
              <span className="text-5xl font-black text-[#e50914]">${product.price.toFixed(2)}</span>
              <span className="text-2xl text-gray-500 line-through">${(product.price * 1.3).toFixed(2)}</span>
            </div>

            <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-[#2e2e2e] mb-8 space-y-4">
              <div className="flex items-center space-x-3">
                <Truck className="w-6 h-6 text-[#e50914]" />
                <div>
                  <p className="font-semibold">Free Shipping</p>
                  <p className="text-sm text-gray-400">On orders over $100</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-[#e50914]" />
                <div>
                  <p className="font-semibold">2-Year Warranty</p>
                  <p className="text-sm text-gray-400">Comprehensive coverage</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <RefreshCw className="w-6 h-6 text-[#e50914]" />
                <div>
                  <p className="font-semibold">30-Day Returns</p>
                  <p className="text-sm text-gray-400">Easy return policy</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-[#2e2e2e] rounded-lg hover:bg-[#3e3e3e] transition-colors font-bold"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 bg-[#2e2e2e] rounded-lg hover:bg-[#3e3e3e] transition-colors font-bold"
                >
                  +
                </button>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 bg-gradient-to-r from-[#e50914] to-[#b00710] rounded-lg font-bold text-lg flex items-center justify-center space-x-2 glow-effect"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>ADD TO CART</span>
              </motion.button>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">Category:</span>
              <span className="px-4 py-2 bg-[#2e2e2e] rounded-full text-sm font-semibold">{product.category}</span>
            </div>
          </div>
        </div>

        <div className="bg-[#1a1a1a] rounded-2xl border border-[#2e2e2e] overflow-hidden">
          <div className="flex border-b border-[#2e2e2e]">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ backgroundColor: '#2e2e2e' }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 font-bold transition-colors ${
                  activeTab === tab.id ? 'bg-[#2e2e2e] text-[#e50914]' : 'text-gray-400'
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-8"
          >
            {activeTab === 'description' && (
              <div className="space-y-4 text-gray-300">
                <p className="leading-relaxed">
                  This premium {product.name.toLowerCase()} is engineered for maximum performance and durability.
                  Crafted with precision and attention to detail, it delivers exceptional results for demanding
                  automotive applications.
                </p>
                <p className="leading-relaxed">
                  Our {product.category.toLowerCase()} products are tested under extreme conditions to ensure
                  reliability and longevity. Each component meets or exceeds OEM specifications while offering
                  superior performance characteristics.
                </p>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  ['Material', 'High-Grade Aluminum'],
                  ['Weight', '12.5 lbs'],
                  ['Finish', 'Anodized Black'],
                  ['Installation', 'Bolt-On'],
                  ['Warranty', '2 Years'],
                  ['Origin', 'Made in USA'],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between py-3 border-b border-[#2e2e2e]">
                    <span className="text-gray-400">{label}</span>
                    <span className="font-semibold">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {[1, 2, 3].map((review) => (
                  <div key={review} className="border-b border-[#2e2e2e] pb-6">
                    <div className="flex items-center space-x-2 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#e50914] text-[#e50914]" />
                      ))}
                    </div>
                    <p className="font-bold mb-2">Excellent Quality!</p>
                    <p className="text-gray-400 text-sm mb-2">
                      Outstanding product with perfect fitment and exceptional build quality. Highly recommended!
                    </p>
                    <p className="text-xs text-gray-500">John D. - Verified Purchase</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
