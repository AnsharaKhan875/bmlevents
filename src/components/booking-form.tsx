'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { CalendarIcon, User, Mail, Phone, ArrowRight, ArrowLeft, MessageSquare, MailCheck } from 'lucide-react';
import { useAllVenues } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';
import { getBookingConfirmation, type BookingConfirmationOutput } from '@/ai/flows/booking-confirmation-flow';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Terminal } from 'lucide-react';

const personalDetailsSchema = z.object({
  fullName: z.string().min(3, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
});

const bookingDetailsSchema = z.object({
  venueId: z.string().min(1, 'Please select a venue'),
  eventDate: z.date({ required_error: 'Please select an event date' }),
});

const formSchema = personalDetailsSchema.merge(bookingDetailsSchema);
type FormValues = z.infer<typeof formSchema>;

export function BookingForm() {
  const [venues, loadingVenues] = useAllVenues();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmationOutput | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);


  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      venueId: '',
      eventDate: undefined,
    },
  });

  useEffect(() => {
    const venueId = searchParams.get('venueId');
    if (venueId) {
      form.setValue('venueId', venueId);
    }
  }, [searchParams, form]);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsSubmitting(true);
    setSubmissionError(null);
    try {
        const selectedVenue = venues.find(v => v.id === data.venueId);
        if (!selectedVenue) {
            throw new Error("Selected venue not found.");
        }

        const result = await getBookingConfirmation({
            customerName: data.fullName,
            venueName: selectedVenue.name,
            eventDate: format(data.eventDate, 'PPP'),
        });
        setConfirmation(result);
        setStep(3); // Move to confirmation step
    } catch (e) {
        console.error(e);
        setSubmissionError("We couldn't process your booking request at this moment. Please try again later.");
    } finally {
        setIsSubmitting(false);
    }
  };

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
        isValid = await form.trigger(['fullName', 'email', 'phone']);
    } else if (step === 2) {
        isValid = await form.trigger(['venueId', 'eventDate']);
    }
    
    if (isValid) {
        setStep(s => s + 1);
    }
  };

  const prevStep = () => setStep(s => s - 1);
  
  const resetForm = () => {
    form.reset();
    setStep(1);
    setConfirmation(null);
    setSubmissionError(null);
  }

  if (loadingVenues) {
    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-64 mt-2" />
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </CardContent>
            <CardFooter>
                 <Skeleton className="h-10 w-24" />
            </CardFooter>
        </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-2xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {step === 1 && (
            <>
              <CardHeader>
                <CardTitle className="font-headline text-3xl flex items-center gap-2"><User /> Personal Details</CardTitle>
                <CardDescription>
                  Tell us a bit about yourself so we can get in touch. (Step 1 of 2)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Ahmed Khan" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="ahmed.khan@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="0300-1234567" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="justify-end">
                <Button type="button" onClick={nextStep}>
                  Next <ArrowRight className="ml-2" />
                </Button>
              </CardFooter>
            </>
          )}

          {step === 2 && (
             <>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-2"><Calendar /> Booking Details</CardTitle>
                    <CardDescription>Select your desired venue and date. (Step 2 of 2)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <FormField
                        control={form.control}
                        name="venueId"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Venue</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a venue" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                {venues.map(venue => (
                                    <SelectItem key={venue.id} value={venue.id}>{venue.name}</SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                        />

                     <FormField
                        control={form.control}
                        name="eventDate"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                            <FormLabel>Event Date</FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                <FormControl>
                                    <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                    )}
                                    >
                                    {field.value ? (
                                        format(field.value, "PPP")
                                    ) : (
                                        <span>Pick a date</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <CalendarComponent
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                                    initialFocus
                                />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                     {submissionError && (
                        <Alert variant="destructive">
                            <Terminal className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{submissionError}</AlertDescription>
                        </Alert>
                     )}
                </CardContent>
                <CardFooter className="justify-between">
                    <Button type="button" variant="outline" onClick={prevStep}>
                        <ArrowLeft className="mr-2" /> Back
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
                    </Button>
                </CardFooter>
             </>
          )}

           {step === 3 && confirmation && (
                <div className="p-8 md:p-12 space-y-8">
                    <div className="text-center">
                        <MailCheck className="h-16 w-16 text-green-500 mx-auto mb-4" />
                        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">Booking Request Sent!</h2>
                        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                            Thank you for your interest! We've sent the following confirmation to your email and phone. Our team will contact you shortly to finalize the details.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {/* Email Confirmation */}
                        <div className="p-4 border rounded-lg bg-card/50">
                            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2 text-primary"><Mail /> Email Confirmation</h3>
                            <div className="text-sm p-4 bg-background rounded prose prose-sm prose-p:text-foreground" dangerouslySetInnerHTML={{ __html: confirmation.emailContent }} />
                        </div>
                        
                        {/* SMS Confirmation */}
                        <div className="p-4 border rounded-lg bg-card/50">
                            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2 text-primary"><MessageSquare /> SMS Confirmation</h3>
                            <p className="text-sm p-4 bg-background rounded">{confirmation.smsMessage}</p>
                        </div>
                    </div>
                    <div className="text-center">
                        <Button onClick={resetForm}>Make Another Booking</Button>
                    </div>
                </div>
            )}
        </form>
      </Form>
    </Card>
  );
}
