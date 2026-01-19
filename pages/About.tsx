
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';

const About: React.FC = () => {
  return (
    <div className="pt-32">
      <section className="container mx-auto px-4 mb-24">
        <SectionHeader 
          title="The Story of Flourish" 
          subtitle="A journey from a passion for makeup to becoming Karachi's most sought-after luxury bridal salon."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-gray-600 leading-loose"
          >
            <h3 className="text-3xl font-serif text-plum mb-4">Meet Aqsa Danish</h3>
            <p>
              With over a decade of experience in the beauty industry, Aqsa Danish has carved a niche as a visionary makeup artist known for her impeccable technique and artistic flair. Her journey began with a simple belief: every woman possesses a unique beauty that deserves to be celebrated.
            </p>
            <p>
              Under her leadership, Flourish Salon has evolved into a premier destination for bridal and party makeup in Karachi. We don't just apply makeup; we create memories. Our approach is holistic, focusing on skin preparation, premium products, and a deep understanding of facial features to create looks that are timeless.
            </p>
            <p>
              Located in the heart of Gulshan-e-Iqbal, our salon is designed to be a sanctuary of luxury. We use only the finest international brands—including Dior, MAC, Charlotte Tilbury, and Huda Beauty—to ensure that our clients receive nothing but the best.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1596462502278-27bfad450516?auto=format&fit=crop&q=80&w=1000" 
              alt="Aqsa Danish at Work" 
              className="w-full rounded-sm shadow-2xl relative z-10"
            />
            <div className="absolute -top-10 -right-10 w-full h-full border-2 border-gold-soft -z-0" />
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gold-50 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-8 bg-white rounded-sm shadow-sm hover:shadow-lg transition-all">
              <div className="text-plum font-serif text-4xl mb-4">Quality</div>
              <p className="text-gray-600 font-light">We use only premium, authentic international brands to ensure the health of your skin and long-lasting results.</p>
            </div>
            <div className="p-8 bg-white rounded-sm shadow-sm hover:shadow-lg transition-all">
              <div className="text-plum font-serif text-4xl mb-4">Artistry</div>
              <p className="text-gray-600 font-light">Each member of our team is trained in the latest techniques, ensuring every look is a work of art.</p>
            </div>
            <div className="p-8 bg-white rounded-sm shadow-sm hover:shadow-lg transition-all">
              <div className="text-plum font-serif text-4xl mb-4">Elegance</div>
              <p className="text-gray-600 font-light">Our signature style is refined, sophisticated, and glamorous—designed to make you shine.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
