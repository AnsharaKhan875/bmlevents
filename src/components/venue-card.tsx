import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Venue } from '@/lib/types';
import { Star, Users, CalendarCheck, MapPin } from 'lucide-react';
import { Badge } from './ui/badge';
import { venueTypes } from '@/lib/data';

type VenueCardProps = {
  venue: Venue;
};

export function VenueCard({ venue }: VenueCardProps) {
  const VenueIcon = venueTypes.find(vt => vt.name === venue.type)?.icon;
  const formattedPrice = new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
  }).format(venue.price);

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <CardHeader className="p-0 relative">
        <Image
          src={venue.image}
          alt={venue.name}
          width={600}
          height={400}
          className="object-cover w-full h-48"
          data-ai-hint={`${venue.type} hall`}
        />
        {venue.featured && (
          <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">
            Featured
          </Badge>
        )}
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <div className='flex justify-between items-start'>
            <CardTitle className="font-headline text-2xl mb-2 text-primary">{venue.name}</CardTitle>
            {VenueIcon && <VenueIcon className="h-6 w-6 text-muted-foreground" />}
        </div>
        <CardDescription className="mb-4 text-base">{venue.description}</CardDescription>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="font-bold">{venue.location}</span>
            </div>
            <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-accent fill-accent" />
                <span className="font-bold">{venue.rating}</span>
            </div>
            <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{venue.capacity} guests</span>
            </div>
        </div>
        <p className="text-xl font-bold text-primary mt-4">{formattedPrice}
            <span className="text-sm font-normal text-muted-foreground"> /event</span>
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0 bg-transparent">
        <Button asChild className="w-full text-lg bg-primary hover:bg-primary/90">
            <Link href={`/booking?venueId=${venue.id}`}>
                <CalendarCheck className="mr-2 h-5 w-5" /> Book Now
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
