
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  price?: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  title: string;
  category: string;
}

export enum BookingType {
  BRIDAL = 'Bridal',
  PARTY = 'Party',
  ENGAGEMENT = 'Engagement',
  MEHNDI = 'Mehndi',
  OTHER = 'Other'
}

export interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  facebook: string;
}
