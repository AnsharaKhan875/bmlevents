'use client';

import { useState, useEffect } from 'react';
import type { Venue, Service, Booking, VenueType, CateringItem } from './types';
import { venues, services, bookings } from './data';
import { cateringItems } from './catering-data';
import {
  Paintbrush,
  Utensils,
  CalendarDays,
  Music,
  Headset,
  Camera,
  Car,
  Star,
} from 'lucide-react';
import type { ElementType } from 'react';

const iconMap: { [key: string]: ElementType } = {
  Paintbrush,
  Utensils,
  CalendarDays,
  Music,
  Headset,
  Camera,
  Car,
  Star,
};

// Simulate async data fetching for hooks
function useStaticData<T>(data: T[]): [T[], boolean] {
  const [loading, setLoading] = useState(true);
  const [resolvedData, setResolvedData] = useState<T[]>([]);

  useEffect(() => {
    // Simulate a network delay
    const timer = setTimeout(() => {
      setResolvedData(data);
      setLoading(false);
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [data]);

  return [resolvedData, loading];
}

export function useVenues(type: VenueType): [Venue[], boolean] {
  const filteredVenues = venues.filter((venue) => venue.type === type);
  return useStaticData(filteredVenues);
}

export function useAllVenues(): [Venue[], boolean] {
  const sortedVenues = [...venues].sort((a, b) => b.dateAdded.getTime() - a.dateAdded.getTime());
  return useStaticData(sortedVenues);
}

export function useServices(): [Service[], boolean] {
  const servicesWithIcons = services.map((service) => ({
    ...service,
    icon: iconMap[service.icon as string] || Headset,
  }));
  return useStaticData(servicesWithIcons);
}

export function useBookings(): [Booking[], boolean] {
    const sortedBookings = [...bookings].sort((a, b) => b.bookingDate.getTime() - a.bookingDate.getTime());
    return useStaticData(sortedBookings);
}

export function useCateringMenu(): [CateringItem[], boolean] {
    return useStaticData(cateringItems);
}
