'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Venue, Service, Booking, VenueType } from './types';
import { db } from './firebase';
import {
  collection,
  onSnapshot,
  query,
  where,
  Query,
  DocumentData,
  Timestamp,
  orderBy,
} from 'firebase/firestore';
import { services as staticServices } from './data';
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
import React from 'react';

const iconMap: { [key: string]: React.ElementType } = {
  Paintbrush,
  Utensils,
  CalendarDays,
  Music,
  Headset,
  Camera,
  Car,
  Star,
};

function processDoc(doc: DocumentData) {
  const data = doc.data();
  // Convert Firestore Timestamps to JS Dates
  for (const key in data) {
    if (data[key] instanceof Timestamp) {
      data[key] = data[key].toDate();
    }
  }
  return { id: doc.id, ...data };
}

function useCollection<T>(path: string, q?: Query): [T[], boolean] {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  // Memoize the query to prevent re-renders
  const memoizedQuery = useMemo(() => {
    if (q) return q;
    const coll = collection(db, path);
    return query(coll);
  }, [path, q]); // This will only re-create the query if the path or query object changes

  useEffect(() => {
    setLoading(true);
    const unsubscribe = onSnapshot(
      memoizedQuery,
      (snapshot) => {
        const result: T[] = [];
        snapshot.forEach((doc) => {
          result.push(processDoc(doc) as T);
        });
        setData(result);
        setLoading(false);
      },
      (error) => {
        console.error(`Error fetching collection ${path}:`, error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [memoizedQuery, path]);

  return [data, loading];
}

export function useVenues(type: VenueType): [Venue[], boolean] {
  const venuesCollection = collection(db, 'venues');
  const venuesQuery = query(venuesCollection, where('type', '==', type));
  return useCollection<Venue>('venues', venuesQuery);
}

export function useAllVenues(): [Venue[], boolean] {
  const venuesCollection = collection(db, 'venues');
  const venuesQuery = query(venuesCollection, orderBy('dateAdded', 'desc'));
  return useCollection<Venue>('venues', venuesQuery);
}

export function useServices(): [Service[], boolean] {
  // Services can remain static as they don't change often
  const [servicesWithIcons, setServicesWithIcons] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const updatedServices = staticServices.map((service) => ({
      ...service,
      icon: iconMap[service.icon as string] || Headset,
    }));
    setServicesWithIcons(updatedServices);
    setLoading(false);
  }, []);

  return [servicesWithIcons, loading];
}

export function useBookings(): [Booking[], boolean] {
  const bookingsCollection = collection(db, 'bookings');
  const bookingsQuery = query(bookingsCollection, orderBy('bookingDate', 'desc'));
  return useCollection<Booking>('bookings', bookingsQuery);
}
