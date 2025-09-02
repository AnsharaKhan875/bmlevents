'use client';

import { useServices } from '@/lib/hooks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ConciergeBell, Sparkles, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import React, { useState } from 'react';
import type { Service } from '@/lib/types';
import {
  getDecorationIdeas,
  type DecorationIdeasOutput,
} from '@/ai/flows/decoration-ideas-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const eventTypes = [
  'Mehndi',
  'Mayon',
  'Haldi',
  'Shadi',
  'Walima',
  'Shalima',
  'Engagement',
  'Birthday Party',
  'Corporate Gala',
];

export default function ServicesPage() {
  const [services, loading] = useServices();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleCardClick = (service: Service) => {
    if (service.id === '1') { // Event Decoration
      setSelectedService(service);
      setIsDialogOpen(true);
    }
    // For other services, they will be links
  };

  const renderCardContent = (service: Service) => {
    const IconComponent = service.icon as React.ElementType;
    const isDecorationService = service.id === '1';
    const isCateringService = service.id === '2';

    const card = (
      <Card
        onClick={() => isDecorationService && handleCardClick(service)}
        className={`relative text-center shadow-lg transition-shadow duration-300 h-full flex flex-col overflow-hidden ${
          isDecorationService || isCateringService
            ? 'hover:shadow-2xl hover:scale-105 cursor-pointer'
            : 'cursor-default'
        }`}
      >
        {service.image && (
          <div className="absolute inset-0">
             <Image 
                src={service.image} 
                alt={service.name} 
                fill 
                className="object-cover" 
                data-ai-hint="dining hall"
             />
             <div className="absolute inset-0 bg-black/50" />
          </div>
        )}
        <CardHeader className="relative z-10">
          <div className="mx-auto bg-primary/20 p-4 rounded-full w-fit backdrop-blur-sm">
            <IconComponent className="h-10 w-10 text-primary" />
          </div>
        </CardHeader>
        <CardContent className="relative z-10 flex-grow flex flex-col justify-between p-4">
          <div>
            <CardTitle className={`font-headline text-2xl mb-2 ${service.image ? 'text-white' : 'text-primary'}`}>
              {service.name}
            </CardTitle>
            <p className={`${service.image ? 'text-gray-200' : 'text-muted-foreground'}`}>
              {service.description}
            </p>
          </div>
          {isDecorationService && (
              <div className="flex items-center justify-center mt-4 text-sm font-medium text-accent">
                  <Sparkles className="h-4 w-4 mr-2"/>
                  Try AI Idea Generator
              </div>
          )}
        </CardContent>
      </Card>
    );

    if (isCateringService) {
        return <Link href="/catering" className="h-full block">{card}</Link>;
    }

    return card;
  };

  return (
    <div className="container mx-auto">
      <div className="mb-12 text-center">
        <ConciergeBell className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-5xl font-headline text-primary">Our Services</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Everything you need to make your event unforgettable.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => <ServiceCardSkeleton key={i} />)
          : services.map((service) => (
              <div key={service.id}>
                {renderCardContent(service)}
              </div>
            ))}
      </div>
      {selectedService && (
        <DecorationDialog
          isOpen={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          service={selectedService}
        />
      )}
    </div>
  );
}

function ServiceCardSkeleton() {
  return (
    <Card className="text-center shadow-lg h-[260px]">
      <CardHeader>
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
        <Skeleton className="h-4 w-full mx-auto" />
        <Skeleton className="h-4 w-5/6 mx-auto mt-1" />
      </CardContent>
    </Card>
  );
}

function DecorationDialog({
  isOpen,
  onOpenChange,
  service,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  service: Service;
}) {
  const [eventType, setEventType] = useState('');
  const [ideas, setIdeas] = useState<DecorationIdeasOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!eventType) {
      setError('Please select an event type first.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setIdeas(null);
    try {
      const result = await getDecorationIdeas({ eventType });
      setIdeas(result);
    } catch (e) {
      console.error(e);
      setError('Sorry, we couldn\'t generate ideas at this moment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Reset state on close
      setEventType('');
      setIdeas(null);
      setError(null);
      setIsLoading(false);
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline text-3xl text-primary">
            <Sparkles />
            {service.name} Idea Generator
          </DialogTitle>
          <DialogDescription>
            Select an event type and let our AI generate some creative decoration ideas for you!
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-center gap-4">
            <Select onValueChange={setEventType} value={eventType}>
              <SelectTrigger className="md:w-[240px]">
                <SelectValue placeholder="Select an event type" />
              </SelectTrigger>
              <SelectContent>
                {eventTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleGenerate} disabled={isLoading || !eventType}>
              {isLoading ? (
                'Generating...'
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" /> Generate Ideas
                </>
              )}
            </Button>
          </div>
          {error && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>

        {isLoading && (
            <div className="grid md:grid-cols-3 gap-6">
                {Array.from({length: 3}).map((_, i) => (
                    <div key={i} className="space-y-3">
                        <Skeleton className="h-[200px] w-full rounded-lg" />
                        <Skeleton className="h-6 w-2/3" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                ))}
            </div>
        )}

        {ideas && (
          <div className="max-h-[60vh] overflow-y-auto pr-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ideas.decorationIdeas.map((idea, index) => (
                <div key={index} className="space-y-4">
                    <div className="overflow-hidden rounded-lg">
                        <Image 
                            src={idea.imageUrl}
                            alt={idea.title}
                            width={400}
                            height={400}
                            className="object-cover w-full h-auto aspect-square transition-transform duration-300 hover:scale-110"
                        />
                    </div>
                    <div className="space-y-1">
                        <h3 className="font-headline text-2xl text-primary">{idea.title}</h3>
                        <p className="text-sm text-muted-foreground">{idea.description}</p>
                    </div>
                </div>
                ))}
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
