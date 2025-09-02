import type { SVGProps } from 'react';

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
  dateAdded: Date;
  capacity: number;
  location: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType | string;
  image?: string;
};

export type Booking = {
  id: string;
  customerName: string;
  venueName: string;
  venueType: VenueType;
  bookingDate: Date;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
};

export type CateringCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Desserts' | 'Beverages';

export type CateringItem = {
    id: string;
    name: string;
    description: string;
    image: string;
    category: CateringCategory;
};
