import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const HomePage = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const brandsRef = useRef<HTMLDivElement>(null);

  const featuredProducts: Product[] = [
    {
      id: 1,
      name: 'Performance Brake Kit',
      price: 599.99,
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Brakes',
    },
    {
      id: 2,
      name: 'Turbo Charger',
      price: 1299.99,
      image: 'https://images.pexels.com/photos/279949/pexels-photo-279949.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Engine',
    },
    {
      id: 3,
      name: 'Carbon Fiber Spoiler',
      price: 899.99,
      image: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Exterior',
    },
    {
      id: 4,
      name: 'LED Headlight Kit',
      price: 349.99,
      image: 'https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Lighting',
    },
    {
      id: 5,
      name: 'Coilover Suspension',
      price: 1499.99,
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Suspension',
    },
    {
      id: 6,
      name: 'Performance Exhaust',
      price: 799.99,
      image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Exhaust',
    },
  ];

  const brands = ['BOSCH', 'BREMBO', 'KYB', 'BILSTEIN', 'DENSO', 'NGK', 'AISIN', 'MOBIL 1'];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
        .from(
          subtitleRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.5'
        );

      gsap.from(featuresRef.current?.children || [], {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%',
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });

      const brandsElement = brandsRef.current;
      if (brandsElement) {
        const brandItems = brandsElement.children;
        gsap.to(brandItems, {
          x: -100 * brandItems.length,
          duration: 20,
          repeat: -1,
          ease: 'none',
          modifiers: {
            x: gsap.utils.unitize((x) => parseFloat(x) % (100 * brandItems.length)),
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToShop = () => {
    document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={heroRef} className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        ></div>

        <div className="container mx-auto px-4 lg:px-8 z-20 text-center">
          <h1
            ref={titleRef}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 text-glow"
          >
            PERFORMANCE PARTS
            <br />
            <span className="text-[#e50914]">FOR EVERY VEHICLE</span>
          </h1>
          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Premium automotive components engineered for maximum performance and reliability
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToShop}
            className="px-8 py-4 bg-gradient-to-r from-[#e50914] to-[#b00710] rounded-full font-bold text-lg flex items-center space-x-2 mx-auto glow-effect hover:shadow-2xl transition-shadow"
          >
            <span>SHOP NOW</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-white/50 rounded-full"></div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-4 lg:px-8">
          <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                Icon: Zap,
                title: 'High Performance',
                description: 'Premium parts engineered for maximum power and efficiency',
              },
              {
                Icon: Shield,
                title: 'Quality Guaranteed',
                description: 'All products backed by comprehensive warranty coverage',
              },
              {
                Icon: TrendingUp,
                title: 'Expert Support',
                description: '24/7 technical assistance from automotive specialists',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-[#1a1a1a] to-[#2e2e2e] p-8 rounded-2xl border border-[#2e2e2e] hover:border-[#e50914] transition-colors"
              >
                <feature.Icon className="w-12 h-12 text-[#e50914] mb-4" />
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-products" className="py-20 bg-gradient-to-b from-[#0d0d0d] to-[#1a1a1a]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              FEATURED <span className="text-[#e50914]">PRODUCTS</span>
            </h2>
            <p className="text-gray-400 text-lg">Top-rated performance parts for enthusiasts</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#2e2e2e] hover:border-[#e50914] transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#e50914] text-white px-3 py-1 rounded-full text-sm font-bold">
                    {product.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-[#e50914] mb-4">
                    ${product.price.toFixed(2)}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 bg-gradient-to-r from-[#e50914] to-[#b00710] rounded-lg font-bold hover:glow-effect transition-shadow"
                  >
                    ADD TO CART
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0d0d0d] overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 mb-8">
          <h2 className="text-3xl font-black text-center">
            TRUSTED <span className="text-[#e50914]">BRANDS</span>
          </h2>
        </div>
        <div ref={brandsRef} className="flex space-x-16">
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="flex-shrink-0 text-4xl font-black text-gray-700 hover:text-[#e50914] transition-colors"
            >
              {brand}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
