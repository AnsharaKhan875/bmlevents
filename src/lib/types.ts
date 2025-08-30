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
  dateAdded: Date;
  capacity: number;
  location: string;
};

export type Service = {
  id: number;
  name: string;
  description: string;
  icon: React.ElementType;
};

export type Booking = {
  id: string;
  customerName: string;
  venueName: string;
  venueType: VenueType;
  bookingDate: Date;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
};
