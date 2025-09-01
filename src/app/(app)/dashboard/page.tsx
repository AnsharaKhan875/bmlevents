
'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Venue, VenueType } from '@/lib/types';
import { useAllVenues } from '@/lib/hooks';
import { VenueCard } from '@/components/venue-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Building2, Search, Tent, Wind } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type SortOption = 'featured' | 'high-to-low' | 'low-to-high' | 'oldest';

const venueTypes: { name: VenueType; label: string; icon: React.ElementType }[] = [
    {
        name: 'banquet',
        label: 'Banquets',
        icon: Building2,
    },
    {
        name: 'marquee',
        label: 'Marquees',
        icon: Tent,
    },
    {
        name: 'lawn',
        label: 'Lawns',
        icon: Wind,
    }
]

export default function DashboardPage() {
  const [allVenues, loading] = useAllVenues();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredAndSortedVenues = useMemo(() => {
    let venues: Venue[] = [...(allVenues || [])];
    
    if (searchTerm) {
        venues = venues.filter((venue) =>
            venue.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    switch (sortOption) {
      case 'featured':
        venues.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);
        break;
      case 'high-to-low':
        venues.sort((a, b) => b.price - a.price);
        break;
      case 'low-to-high':
        venues.sort((a, b) => a.price - b.price);
        break;
      case 'oldest':
        // Ensure dateAdded is a Date object for correct comparison
        venues.sort((a, b) => new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime());
        break;
    }

    return venues;
  }, [allVenues, searchTerm, sortOption]);

  const venuesByType = (type: VenueType) => {
    return filteredAndSortedVenues.filter(venue => venue.type === type);
  }

  return (
    <div className="container mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-headline text-primary">Welcome to BML Events</h1>
        <p className="mt-2 text-lg text-muted-foreground">
            Your premier destination for finding the perfect venue.
        </p>
      </div>

      <Tabs defaultValue="banquet" className="w-full mb-12">
        <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto">
            {venueTypes.map(vt => (
                <TabsTrigger key={vt.name} value={vt.name}>
                    <vt.icon className="mr-2 h-4 w-4"/>
                    {vt.label}
                </TabsTrigger>
            ))}
        </TabsList>
        {venueTypes.map(vt => (
            <TabsContent key={vt.name} value={vt.name}>
                {!isMounted || loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <CardSkeleton key={i} />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                        {venuesByType(vt.name).map((venue) => (
                            <VenueCard key={venue.id} venue={venue} />
                        ))}
                    </div>
                )}
            </TabsContent>
        ))}
      </Tabs>

      <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center p-4 rounded-lg shadow-md bg-card border">
        <div className="relative w-full md:w-1/2 lg:w-1/3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search all venues by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="w-full md:w-auto">
          <Select onValueChange={(value: SortOption) => setSortOption(value)} defaultValue={sortOption}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="high-to-low">Price: High to Low</SelectItem>
              <SelectItem value="low-to-high">Price: Low to High</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {!isMounted || loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
                <CardSkeleton key={i} />
            ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedVenues.map((venue) => (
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
    )
}
