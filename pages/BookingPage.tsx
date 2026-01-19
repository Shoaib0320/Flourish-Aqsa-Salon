
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, User, Phone, Mail, FileText } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { BookingType } from '../types';

const BookingPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    type: BookingType.BRIDAL,
    date: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <div className="pt-48 pb-32 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto bg-white p-12 shadow-2xl rounded-sm border-t-4 border-gold-500"
        >
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-serif text-plum mb-4">Appointment Requested!</h2>
          <p className="text-gray-600 mb-8 font-light">
            Thank you for choosing Flourish Salon. We have received your booking request for <strong>{formData.date}</strong>. Our team will contact you within 24 hours to confirm your appointment.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="text-plum uppercase tracking-widest text-sm font-bold border-b-2 border-plum hover:text-gold-500 hover:border-gold-500 transition-colors"
          >
            Make Another Booking
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-gold-50">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="Reserve Your Session" 
          subtitle="Step into a world of luxury and transformation. Fill out the form below to request your preferred date and time."
        />

        <div className="max-w-4xl mx-auto flex flex-col lg:flex-row shadow-2xl rounded-sm overflow-hidden bg-white">
          <div className="bg-plum lg:w-1/3 p-10 text-white flex flex-col justify-center space-y-8">
            <h3 className="text-2xl font-serif text-gold-soft">Why Book With Us?</h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="mr-4 mt-1 bg-white/10 p-2 rounded-full"><CheckCircle className="w-4 h-4 text-gold-soft" /></div>
                <p className="text-sm font-light text-gray-300">Guaranteed artist availability for your event date.</p>
              </li>
              <li className="flex items-start">
                <div className="mr-4 mt-1 bg-white/10 p-2 rounded-full"><CheckCircle className="w-4 h-4 text-gold-soft" /></div>
                <p className="text-sm font-light text-gray-300">Personalized consultation before the transformation.</p>
              </li>
              <li className="flex items-start">
                <div className="mr-4 mt-1 bg-white/10 p-2 rounded-full"><CheckCircle className="w-4 h-4 text-gold-soft" /></div>
                <p className="text-sm font-light text-gray-300">Exclusive access to our bridal dressing suite.</p>
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="lg:w-2/3 p-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                <div className="flex items-center border-b border-gray-300 focus-within:border-gold-500 transition-colors py-2">
                  <User className="w-4 h-4 text-gray-400 mr-3" />
                  <input 
                    required 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    type="text" 
                    placeholder="E.g. Sara Ahmed" 
                    className="w-full bg-transparent outline-none text-plum" 
                  />
                </div>
              </div>
              <div className="relative">
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                <div className="flex items-center border-b border-gray-300 focus-within:border-gold-500 transition-colors py-2">
                  <Phone className="w-4 h-4 text-gray-400 mr-3" />
                  <input 
                    required 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    type="tel" 
                    placeholder="E.g. 0333 1234567" 
                    className="w-full bg-transparent outline-none text-plum" 
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                <div className="flex items-center border-b border-gray-300 focus-within:border-gold-500 transition-colors py-2">
                  <Mail className="w-4 h-4 text-gray-400 mr-3" />
                  <input 
                    required 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    type="email" 
                    placeholder="E.g. sara@example.com" 
                    className="w-full bg-transparent outline-none text-plum" 
                  />
                </div>
              </div>
              <div className="relative">
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Event Type</label>
                <div className="flex items-center border-b border-gray-300 focus-within:border-gold-500 transition-colors py-2">
                  <FileText className="w-4 h-4 text-gray-400 mr-3" />
                  <select 
                    name="type" 
                    value={formData.type} 
                    onChange={handleChange} 
                    className="w-full bg-transparent outline-none text-plum appearance-none"
                  >
                    {Object.values(BookingType).map(val => (
                      <option key={val} value={val}>{val}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="relative">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Preferred Date</label>
              <div className="flex items-center border-b border-gray-300 focus-within:border-gold-500 transition-colors py-2">
                <Calendar className="w-4 h-4 text-gray-400 mr-3" />
                <input 
                  required 
                  name="date" 
                  value={formData.date} 
                  onChange={handleChange} 
                  type="date" 
                  className="w-full bg-transparent outline-none text-plum" 
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Additional Message</label>
              <textarea 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                rows={4} 
                placeholder="Share any specific details or questions..." 
                className="w-full bg-gray-50 outline-none p-4 text-plum border border-gray-200 rounded-sm focus:border-gold-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-plum text-white py-4 rounded-sm uppercase tracking-widest text-sm font-bold shadow-xl hover:bg-plum-dark hover:scale-[1.02] transition-all duration-300"
            >
              Request Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
