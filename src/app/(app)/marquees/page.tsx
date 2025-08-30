import { venues } from '@/lib/data';
import { VenueCard } from '@/components/venue-card';
import { Tent } from 'lucide-react';

export default function MarqueesPage() {
  const marqueeVenues = venues.filter((v) => v.type === 'marquee');

  return (
    <div className="container mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <Tent className="h-10 w-10 text-primary" />
        <div>
            <h1 className="text-5xl font-headline text-primary">Our Marquees</h1>
            <p className="mt-1 text-lg text-muted-foreground">Luxury and comfort under a beautiful canopy.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {marqueeVenues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
