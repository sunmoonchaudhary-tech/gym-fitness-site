export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'starter' | 'main' | 'dessert' | 'wine';
  tags: string[];
  dietaryNotes?: string;
  pairing?: string;
  image: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  area: string;
  tableId?: string;
  specialOccasion: 'none' | 'birthday' | 'anniversary' | 'business' | 'other';
  dietaryRestrictions: string;
  notes?: string;
  timestamp: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  content: string;
  date: string;
  source: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'dish' | 'interior' | 'cellar';
  description: string;
}

export interface Table {
  id: string;
  number: number;
  seats: number;
  x: number; // grid or canvas coordinates
  y: number;
}

export interface SeatingArea {
  id: string;
  name: string;
  description: string;
  premiumSurcharge: number;
  tables: Table[];
}

export interface NewsletterSubscriber {
  email: string;
  timestamp: string;
}
