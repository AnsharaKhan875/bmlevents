import type { Timestamp } from 'firebase/firestore';

export type VenueType = 'banquet' | 'marquee' | 'lawn';

export type Venue = {
  id: number;
  name: string;
  description: string;
  image: string;
  type: VenueType;
  price: number;
  rating: number;
  featured: boolean;
  dateAdded: Timestamp;
  capacity: number;
  location: string;
};

export type Service = {
  id: number;
  name: string;
  description: string;
  icon: React.ElementType | string;
};

export type Booking = {
  id: string;
  customerName: string;
  venueName: string;
  venueType: VenueType;
  bookingDate: Timestamp;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
};
