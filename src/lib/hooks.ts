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
  QueryConstraint,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Venue, Service, Booking } from './types';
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

function useCollection<T>(collectionName: string, ...queryConstraints: QueryConstraint[]): [T[], boolean] {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const collRef = collection(db, collectionName);
    const q = query(collRef, ...queryConstraints);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const result: T[] = snapshot.docs.map((doc) => {
          const docData = doc.data();
          const convertedData: { [key: string]: any } = {};
          for (const key in docData) {
            if (docData[key] && typeof docData[key].toDate === 'function') {
              convertedData[key] = docData[key].toDate();
            } else {
              convertedData[key] = docData[key];
            }
          }
          return { ...convertedData, id: doc.id } as T;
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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collectionName, JSON.stringify(queryConstraints)]);

  return [data, loading];
}

export function useVenues(type?: 'banquet' | 'marquee' | 'lawn'): [Venue[], boolean] {
  const constraints: QueryConstraint[] = [];
  if (type) {
    constraints.push(where('type', '==', type));
  }
  return useCollection<Venue>('venues', ...constraints);
}

export function useAllVenues(): [Venue[], boolean] {
  return useCollection<Venue>('venues', orderBy('dateAdded', 'desc'));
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
  const [bookings, loading] = useCollection<Booking>('bookings', orderBy('bookingDate', 'desc'));
  return [bookings, loading];
}
