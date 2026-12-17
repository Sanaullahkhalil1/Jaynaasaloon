export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'hair'
  | 'makeup'
  | 'facial'
  | 'waxing'
  | 'deals'
  | 'gallery'
  | 'contact'
  | 'book';

export interface ServiceTierPrice {
  shoulder: number;
  mid: number;
  waist: number;
}

export interface ServiceItem {
  id: string;
  category: 'hair' | 'makeup' | 'facial' | 'waxing' | 'packages' | 'bridal';
  title: string;
  tagline?: string;
  dealCode?: string;
  price?: number;
  tieredPrice?: ServiceTierPrice;
  customPriceLabel?: string;
  priceLabel?: string;
  inclusions: string[];
  freeGift?: string;
  highlightBadge?: string;
  popular?: boolean;
  image: string;
  imagePosition?: string;
  description: string;
  durationHours?: number;
  isLongBridal?: boolean;
}

export interface SingleServiceRate {
  name: string;
  price: number;
  category: string;
  note?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'bridal' | 'makeup' | 'hair' | 'skin' | 'studio' | 'promos';
  image: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatarImage: string;
  quote: string;
  service: string;
  location: string;
  rating: number;
  date?: string;
  verified?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
}
