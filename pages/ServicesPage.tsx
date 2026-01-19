
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import SectionHeader from '../components/SectionHeader';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="Our Premium Services" 
          subtitle="Discover our range of professional makeup and beauty services tailored for the modern woman."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-plum/10 group-hover:bg-transparent transition-all" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif text-plum mb-4 group-hover:text-gold-500 transition-colors">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed font-light mb-8 flex-grow">
                  {service.description}
                </p>
                <Link 
                  to="/book" 
                  className="inline-block text-center py-3 border border-plum text-plum uppercase tracking-widest text-xs font-bold hover:bg-plum hover:text-white transition-all duration-300"
                >
                  Book This Service
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
