
import { Service, GalleryImage, ContactInfo } from './types';

export const SERVICES: Service[] = [
  {
    id: 'bridal',
    title: 'Bridal Makeup',
    description: 'Transforming you into a queen for your most special day with high-end luxury products.',
    image: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'party',
    title: 'Party Makeup',
    description: 'Glamorous and elegant looks tailored for any occasion, ensuring you stand out.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'engagement',
    title: 'Engagement Makeup',
    description: 'Soft, sophisticated and glowing looks for your first milestone celebration.',
    image: 'https://images.unsplash.com/photo-1512496011931-a2c3882a4981?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'mehndi',
    title: 'Mehndi Makeup',
    description: 'Traditional and vibrant looks that complement the colorful mehndi festivities.',
    image: 'https://images.unsplash.com/photo-1610991148731-313d3958043c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hair',
    title: 'Hair Styling',
    description: 'Expert styling from classic updos to modern waves and intricate braids.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'skin',
    title: 'Skin Treatments',
    description: 'Rejuvenating facials and treatments to ensure your skin is camera-ready.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
  }
];

export const GALLERY: GalleryImage[] = [
  { id: 1, url: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&q=80&w=1200', title: 'Traditional Bride', category: 'Bridal' },
  { id: 2, url: 'https://images.unsplash.com/photo-1512496011931-a2c3882a4981?auto=format&fit=crop&q=80&w=1200', title: 'Sophisticated Glow', category: 'Bridal' },
  { id: 3, url: 'https://images.unsplash.com/photo-1595475243692-392820991678?auto=format&fit=crop&q=80&w=1200', title: 'Engagement Look', category: 'Engagement' },
  { id: 4, url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1200', title: 'Party Glam', category: 'Party' },
  { id: 5, url: 'https://images.unsplash.com/photo-1610991148731-313d3958043c?auto=format&fit=crop&q=80&w=1200', title: 'Mehndi Vibes', category: 'Mehndi' },
  { id: 6, url: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&q=80&w=1200', title: 'Royal Bridal', category: 'Bridal' },
];

export const CONTACT_INFO: ContactInfo = {
  address: 'Plot no A-217, Block 3, KDA Market, Gulshan-e-Iqbal, Karachi, Pakistan',
  phone: '+92 333 3927305',
  whatsapp: '+923333927305',
  facebook: 'https://www.facebook.com/FlourishSalon1'
};
