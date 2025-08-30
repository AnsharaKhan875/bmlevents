import type { Timestamp } from 'firebase/firestore';

export type VenueType = 'banquet' | 'marquee' | 'lawn';

export type Venue = {
  id: string;
  name: string;
  description: string;
  image: string;
  type: VenueType;
  price: number;
  rating: number;
  featured: boolean;
  dateAdded: Date | Timestamp;
  capacity: number;
  location: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType | string;
};

export type Booking = {
  id: string;
  customerName: string;
  venueName: string;
  venueType: VenueType;
  bookingDate: Date | Timestamp;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
};
