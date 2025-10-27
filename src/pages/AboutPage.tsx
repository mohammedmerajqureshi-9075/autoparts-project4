import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Award, Users, Wrench, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AboutPage = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          backgroundPosition: '50% 100%',
          ease: 'none',
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (statsRef.current) {
        const statElements = statsRef.current.querySelectorAll('.stat-item');
        statElements.forEach((stat) => {
          const valueElement = stat.querySelector('.stat-value');
          if (valueElement) {
            const endValue = parseInt(valueElement.getAttribute('data-value') || '0');

            ScrollTrigger.create({
              trigger: stat,
              start: 'top 80%',
              onEnter: () => {
                gsap.to(valueElement, {
                  innerHTML: endValue,
                  duration: 2,
                  snap: { innerHTML: 1 },
                  ease: 'power1.out',
                });
              },
            });
          }
        });
      }

      if (teamRef.current) {
        gsap.from(teamRef.current.children, {
          scrollTrigger: {
            trigger: teamRef.current,
            start: 'top 70%',
          },
          scale: 0.8,
          opacity: 0,
          y: 50,
          stagger: 0.15,
          duration: 0.6,
          ease: 'back.out(1.7)',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: 25, label: 'Years Experience', suffix: '+' },
    { value: 50000, label: 'Happy Customers', suffix: '+' },
    { value: 500, label: 'Products', suffix: '+' },
    { value: 99, label: 'Satisfaction Rate', suffix: '%' },
  ];

  const team = [
    {
      name: 'Michael Chen',
      role: 'Chief Engineer',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Sarah Johnson',
      role: 'Performance Specialist',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'David Martinez',
      role: 'Quality Director',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Emily Roberts',
      role: 'Customer Success',
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const values = [
    {
      Icon: Award,
      title: 'Quality First',
      description: 'Every product undergoes rigorous testing to meet our exacting standards',
    },
    {
      Icon: Users,
      title: 'Customer Focus',
      description: 'Your satisfaction drives everything we do, from selection to support',
    },
    {
      Icon: Wrench,
      title: 'Expert Knowledge',
      description: 'Decades of automotive expertise inform our product recommendations',
    },
    {
      Icon: TrendingUp,
      title: 'Continuous Innovation',
      description: 'We stay ahead of industry trends to bring you the latest technology',
    },
  ];

  return (
    <div className="min-h-screen pt-20 bg-[#0d0d0d]">
      <div
        ref={parallaxRef}
        className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundPosition: '50% 0%',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 z-10"></div>
        <div className="container mx-auto px-4 lg:px-8 z-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-7xl font-black mb-6"
          >
            ABOUT <span className="text-[#e50914]">US</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto"
          >
            Powering automotive excellence since 1999
          </motion.p>
        </div>
      </div>

      <section className="py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-black mb-6">
                OUR <span className="text-[#e50914]">MISSION</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                At Auto Parts, we're passionate about delivering the highest quality automotive components to
                enthusiasts and professionals alike. Our commitment to excellence drives us to source only the
                best products from trusted manufacturers worldwide.
              </p>
              <p className="text-gray-400 leading-relaxed mb-4">
                With over two decades of experience in the automotive industry, we understand what it takes to
                keep vehicles performing at their peak. Our team of experts is dedicated to providing not just
                parts, but solutions that enhance performance, safety, and reliability.
              </p>
              <p className="text-gray-400 leading-relaxed">
                We believe that every vehicle deserves the best care, and we're here to make that happen through
                our extensive product selection, competitive pricing, and unmatched customer service.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-2xl overflow-hidden"
            >
              <img
                src="https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Workshop"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section ref={statsRef} className="py-20 bg-gradient-to-b from-[#0d0d0d] to-[#1a1a1a]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="stat-item text-center"
              >
                <div className="text-5xl md:text-6xl font-black text-[#e50914] mb-2">
                  <span className="stat-value" data-value={stat.value}>
                    0
                  </span>
                  {stat.suffix}
                </div>
                <p className="text-gray-400 font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">
              OUR <span className="text-[#e50914]">VALUES</span>
            </h2>
            <p className="text-gray-400 text-lg">The principles that guide our business</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-[#0d0d0d] to-[#2e2e2e] p-8 rounded-2xl border border-[#2e2e2e] hover:border-[#e50914] transition-colors"
              >
                <value.Icon className="w-12 h-12 text-[#e50914] mb-4" />
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">
              MEET THE <span className="text-[#e50914]">TEAM</span>
            </h2>
            <p className="text-gray-400 text-lg">Expert professionals dedicated to your success</p>
          </div>

          <div ref={teamRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="group"
              >
                <div className="relative h-80 rounded-2xl overflow-hidden mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-[#e50914] font-semibold">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
