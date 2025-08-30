import { venues } from '@/lib/data';
import { VenueCard } from '@/components/venue-card';
import { Building2 } from 'lucide-react';

export default function BanquetsPage() {
  const banquetVenues = venues.filter((v) => v.type === 'banquet');

  return (
    <div className="container mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <Building2 className="h-10 w-10 text-primary" />
        <div>
            <h1 className="text-5xl font-headline text-primary">Our Banquets</h1>
            <p className="mt-1 text-lg text-muted-foreground">Elegance and sophistication for your grand events.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {banquetVenues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
