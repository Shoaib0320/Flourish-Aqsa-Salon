
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import SectionHeader from '../components/SectionHeader';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Banner Image Placeholder - User can replace with official cover */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=2000"
            alt="Flourish Salon Banner"
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="mb-8 inline-block p-4 border border-gold-soft/30 rounded-full backdrop-blur-sm"
          >
             <span className="text-4xl md:text-6xl font-serif tracking-tighter">FLOURISH</span>
             <div className="h-[1px] w-full bg-gold-soft/50 my-2" />
             <span className="text-xs md:text-sm uppercase tracking-[0.4em]">Salon By Aqsa Danish</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-4xl md:text-7xl font-serif mb-6 drop-shadow-lg"
          >
            Elegance in Every Stroke
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto tracking-wide"
          >
            Complete Makeup & Beauty Solutions Under One Roof. Specialized in luxury bridal and high-fashion makeup.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/book"
              className="bg-gold-500 text-white px-10 py-4 rounded-sm text-sm uppercase tracking-widest hover:bg-gold-400 transition-all duration-300 shadow-xl w-full sm:w-auto"
            >
              Book Appointment
            </Link>
            <Link
              to="/services"
              className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-sm text-sm uppercase tracking-widest hover:bg-white hover:text-plum transition-all duration-300 w-full sm:w-auto"
            >
              View Services
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="relative z-10 p-4 border border-gold-soft">
                <img
                  src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800"
                  alt="About Flourish Salon"
                  className="w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-plum/5 -z-0 hidden md:block" />
              <div className="absolute top-1/2 -left-12 -translate-y-1/2 bg-white p-8 shadow-2xl hidden md:block z-20 max-w-xs">
                 <p className="text-plum font-serif text-2xl mb-2">15+ Years</p>
                 <p className="text-gray-500 text-sm uppercase tracking-widest">Of Artistry & Excellence</p>
              </div>
            </motion.div>

            <div className="flex-1 space-y-8">
              <span className="text-gold-500 text-sm uppercase tracking-[0.3em] font-medium">Expert Artistry</span>
              <h2 className="text-4xl md:text-5xl font-serif text-plum leading-tight">
                Where Beauty Meets Professionalism
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                At Flourish Salon, Aqsa Danish and her team believe that makeup is not just about changing faces, but enhancing the natural beauty that lies within every woman. Our high-end studio in Karachi offers a serene environment where we transform your vision into reality.
              </p>
              <div className="space-y-4">
                {[
                  'Certified Professional Makeup Artists',
                  'High-End Luxury International Products',
                  'Exclusive Bridal Packages',
                  'Personalized Client Care'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-5 h-5 rounded-full bg-gold-100 flex items-center justify-center">
                      <Star className="w-3 h-3 text-gold-500 fill-gold-500" />
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center text-plum font-bold tracking-widest uppercase text-sm border-b-2 border-plum pb-1 hover:text-gold-500 hover:border-gold-500 transition-all group"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-gold-50">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Our Signature Services"
            subtitle="Explore our range of premium beauty solutions designed for your most important moments."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 rounded-sm"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 transform group-hover:-translate-y-4 transition-transform duration-500">
                  <h3 className="text-2xl font-serif text-white mb-2">{service.title}</h3>
                  <p className="text-gold-100/80 text-sm mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center text-gold-soft text-xs uppercase tracking-[0.2em] font-bold"
                  >
                    View Details <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Quote */}
      <section className="py-24 bg-plum text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-soft rounded-full blur-[100px]" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <SectionHeader title="A Touch of Magic" light />
          <blockquote className="max-w-4xl mx-auto italic text-2xl md:text-3xl font-serif text-gold-soft leading-relaxed mb-8">
            "Your beauty is our passion. Every bride is a masterpiece in the making, and we take pride in being part of your journey towards your big day."
          </blockquote>
          <p className="text-white uppercase tracking-[0.3em] font-medium text-sm">— Aqsa Danish</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
