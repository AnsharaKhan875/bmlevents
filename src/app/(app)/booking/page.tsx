'use client';

import { Suspense } from 'react';
import { BookingForm } from '@/components/booking-form';

export default function BookingPage() {
  return (
    <Suspense fallback={<BookingFormSkeleton />}>
      <BookingForm />
    </Suspense>
  );
}

function BookingFormSkeleton() {
    return <div>Loading...</div>
}
