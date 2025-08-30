'use client';

import { useState, useMemo } from 'react';
import { venues as allVenues } from '@/lib/data';
import type { Venue } from '@/lib/types';
import { VenueCard } from '@/components/venue-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

type SortOption = 'featured' | 'high-to-low' | 'low-to-high' | 'oldest';

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  const filteredAndSortedVenues = useMemo(() => {
    let venues: Venue[] = allVenues.filter((venue) =>
      venue.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
        venues.sort((a, b) => a.dateAdded.getTime() - b.dateAdded.getTime());
        break;
    }

    return venues;
  }, [searchTerm, sortOption]);

  return (
    <div className="container mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-headline text-primary">Find Your Perfect Venue</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Explore our collection of Banquets, Marquees, and Lawns for your special occasion.
        </p>
      </div>

      <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center p-4 rounded-lg shadow-md bg-card border">
        <div className="relative w-full md:w-1/2 lg:w-1/3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for a venue..."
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAndSortedVenues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
