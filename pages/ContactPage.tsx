
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Facebook, Mail, Instagram, Clock } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { CONTACT_INFO } from '../constants';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="Connect With Us" 
          subtitle="We are located in the vibrant heart of Gulshan-e-Iqbal. Visit us for a luxury salon experience."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Details */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="p-8 bg-gold-50 rounded-sm"
              >
                <MapPin className="text-gold-500 w-8 h-8 mb-4" />
                <h4 className="font-serif text-xl text-plum mb-2">Our Studio</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{CONTACT_INFO.address}</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="p-8 bg-gold-50 rounded-sm"
              >
                <Phone className="text-gold-500 w-8 h-8 mb-4" />
                <h4 className="font-serif text-xl text-plum mb-2">Call Us</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{CONTACT_INFO.phone}</p>
                <p className="text-gray-600 text-sm leading-relaxed">0333 3927305</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-8 bg-gold-50 rounded-sm"
              >
                <Clock className="text-gold-500 w-8 h-8 mb-4" />
                <h4 className="font-serif text-xl text-plum mb-2">Hours</h4>
                <p className="text-gray-600 text-sm leading-relaxed">Mon-Sat: 11AM - 8PM</p>
                <p className="text-gray-600 text-sm leading-relaxed">Sun: 12PM - 7PM</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-8 bg-gold-50 rounded-sm"
              >
                <Instagram className="text-gold-500 w-8 h-8 mb-4" />
                <h4 className="font-serif text-xl text-plum mb-2">Socials</h4>
                <p className="text-gray-600 text-sm leading-relaxed">@flourishsalon_aqsadanish</p>
                <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="text-plum hover:text-gold-500 transition-colors text-sm">Follow on Facebook</a>
              </motion.div>
            </div>

            <div className="bg-plum p-10 text-white rounded-sm shadow-xl">
              <h4 className="text-2xl font-serif text-gold-soft mb-6">Location Branches</h4>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="font-medium">Gulshan:</span>
                  <span>021-34833323</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="font-medium">North:</span>
                  <span>021-36644878</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Johar:</span>
                  <span>021-34613005</span>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="h-[600px] w-full rounded-sm overflow-hidden shadow-2xl relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.530666014467!2d67.1009146!3d24.913988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f1107297e61%3A0xe54b4550d535359b!2sKDA%20Market%2C%20Block%203%20Gulshan-e-Iqbal%2C%20Karachi!5e0!3m2!1sen!2spk!4v1714856000000!5m2!1sen!2spk" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
