'use client';

import { VenueCard } from '@/components/venue-card';
import { useVenues } from '@/lib/hooks';
import { Building2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function BanquetsPage() {
  const [banquetVenues, loading] = useVenues('banquet');

  return (
    <div className="container mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <Building2 className="h-10 w-10 text-primary" />
        <div>
          <h1 className="text-5xl font-headline text-primary">Our Banquets</h1>
          <p className="mt-1 text-lg text-muted-foreground">
            Elegance and sophistication for your grand events.
          </p>
        </div>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {banquetVenues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      )}
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[200px] w-full rounded-xl" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}
