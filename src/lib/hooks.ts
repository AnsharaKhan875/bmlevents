'use client';

import { useState, useEffect, useMemo } from 'react';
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
  queryConstraints: any[] = []
): [T[], boolean] {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  const memoizedQueryConstraints = useMemo(() => queryConstraints, [JSON.stringify(queryConstraints)]);


  useEffect(() => {
    const collRef = collection(db, collectionName);
    const q = query(collRef, ...memoizedQueryConstraints);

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
  }, [collectionName, memoizedQueryConstraints]);

  return [data, loading];
}

export function useVenues(
  type?: 'banquet' | 'marquee' | 'lawn'
): [Venue[], boolean] {
  const queryConstraints = type ? [where('type', '==', type)] : [];
  return useCollection<Venue>('venues', queryConstraints);
}

export function useAllVenues(): [Venue[], boolean] {
  const queryConstraints = [orderBy('dateAdded', 'desc')];
  return useCollection<Venue>('venues', queryConstraints);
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
  const queryConstraints = [orderBy('bookingDate', 'desc')];
  const [bookings, loading] = useCollection<Booking>('bookings', queryConstraints);
  return [bookings, loading];
}
