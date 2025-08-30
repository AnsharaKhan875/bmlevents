import { venues } from '@/lib/data';
import { VenueCard } from '@/components/venue-card';
import { Wind } from 'lucide-react';

export default function LawnsPage() {
  const lawnVenues = venues.filter((v) => v.type === 'lawn');

  return (
    <div className="container mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <Wind className="h-10 w-10 text-primary" />
        <div>
            <h1 className="text-5xl font-headline text-primary">Our Lawns</h1>
            <p className="mt-1 text-lg text-muted-foreground">Celebrate in the beauty of nature's embrace.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lawnVenues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
