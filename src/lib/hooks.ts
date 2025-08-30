'use client';

import { useState, useEffect } from 'react';
import {
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
  Query,
  DocumentData,
} from 'firebase/firestore';
import { db } from './firebase';
import { Venue, Service, Booking } from './types';
import {
  Paintbrush,
  Utensils,
  CalendarDays,
  Music,
  Headset,
  Building2,
  Tent,
  Wind,
} from 'lucide-react';
import React from 'react';

const iconMap: { [key: string]: React.ElementType } = {
  Paintbrush,
  Utensils,
  CalendarDays,
  Music,
  Headset,
};

function useCollection<T>(
  collectionName: string,
  queries?: ((q: Query) => Query)[]
): [T[], boolean] {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let q: Query<DocumentData> = collection(db, collectionName);
    if (queries) {
      queries.forEach((queryFn) => {
        q = queryFn(q);
      });
    }

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const result: T[] = snapshot.docs.map((doc) => {
          const docData = doc.data();
          // Convert Firestore Timestamps to JS Dates
          const convertedData = Object.keys(docData).reduce((acc, key) => {
            if (docData[key] && typeof docData[key].toDate === 'function') {
              acc[key] = docData[key].toDate();
            } else {
              acc[key] = docData[key];
            }
            return acc;
          }, {} as any);
          return { id: doc.id, ...convertedData } as T;
        });
        setData(result);
        setLoading(false);
      },
      (error) => {
        console.error(`Error fetching ${collectionName}: `, error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [collectionName, queries]);

  return [data, loading];
}

export function useVenues(
  type?: 'banquet' | 'marquee' | 'lawn'
): [Venue[], boolean] {
  const queries = type ? [(q: Query) => where(q, 'type', '==', type)] : [];
  const [venues, loading] = useCollection<Venue>('venues', queries);
  return [venues, loading];
}

export function useAllVenues(): [Venue[], boolean] {
  return useCollection<Venue>('venues');
}

export function useServices(): [Service[], boolean] {
  const [services, loading] = useCollection<Service>('services');

  const servicesWithIcons = services.map((service) => {
    const iconName = service.icon as string;
    return {
      ...service,
      icon: iconMap[iconName] || Headset, // Default icon
    };
  });

  return [servicesWithIcons, loading];
}

export function useBookings(): [Booking[], boolean] {
  const [bookings, loading] = useCollection<Booking>('bookings', [
    (q: Query) => orderBy(q, 'bookingDate', 'desc'),
  ]);
  return [bookings, loading];
}
