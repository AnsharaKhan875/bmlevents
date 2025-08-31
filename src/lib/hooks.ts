'use client';

import { useState, useEffect } from 'react';
import type { Venue, Service, Booking, VenueType } from './types';
import { venues, services, bookings } from './data';
import {
  Paintbrush,
  Utensils,
  CalendarDays,
  Music,
  Headset,
} from 'lucide-react';
import React from 'react';

const iconMap: { [key: string]: React.ElementType } = {
  Paintbrush,
  Utensils,
  CalendarDays,
  Music,
  Headset,
};

// Generic hook to simulate async data fetching from static data
function useStaticData<T>(data: T[]): [T[], boolean] {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate network delay
    const timer = setTimeout(() => {
      setItems(data);
      setLoading(false);
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [data]);

  return [items, loading];
}

export function useVenues(type: VenueType): [Venue[], boolean] {
  const [allVenues] = useStaticData<Venue>(venues);
  const [filteredVenues, setFilteredVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (allVenues.length > 0) {
      setFilteredVenues(allVenues.filter((v) => v.type === type));
      setLoading(false);
    }
  }, [allVenues, type]);

  return [filteredVenues, loading];
}


export function useAllVenues(): [Venue[], boolean] {
    const [allVenues, loading] = useStaticData<Venue>(venues);
    const [sortedVenues, setSortedVenues] = useState<Venue[]>([]);

    useEffect(() => {
        if(!loading) {
            const sorted = [...allVenues].sort((a,b) => b.dateAdded.getTime() - a.dateAdded.getTime());
            setSortedVenues(sorted);
        }
    }, [allVenues, loading]);

    return [sortedVenues, loading];
}

export function useServices(): [Service[], boolean] {
  const [staticServices, loading] = useStaticData<Service>(services);
  const [servicesWithIcons, setServicesWithIcons] = useState<Service[]>([]);

  useEffect(() => {
    if (!loading) {
      const updatedServices = staticServices.map((service) => {
        const iconName = service.icon as string;
        return {
          ...service,
          icon: iconMap[iconName] || Headset, // Default icon
        };
      });
      setServicesWithIcons(updatedServices);
    }
  }, [staticServices, loading]);

  return [servicesWithIcons, loading];
}

export function useBookings(): [Booking[], boolean] {
  const [allBookings, loading] = useStaticData<Booking>(bookings);
  const [sortedBookings, setSortedBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if(!loading){
        const sorted = [...allBookings].sort((a,b) => b.bookingDate.getTime() - a.bookingDate.getTime());
        setSortedBookings(sorted);
    }
  }, [allBookings, loading])

  return [sortedBookings, loading];
}
