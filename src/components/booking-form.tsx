'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { CalendarIcon, User, Mail, Phone, ArrowRight, ArrowLeft, MessageSquare, MailCheck, PartyPopper, CreditCard, Calendar, Utensils, ChefHat, CheckSquare } from 'lucide-react';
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
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import Link from 'next/link';


const eventTypes = [
  'Wedding',
  'Mehndi',
  'Walima',
  'Engagement',
  'Birthday Party',
  'Corporate Gala',
  'Anniversary',
  'Other',
];

const personalDetailsSchema = z.object({
  fullName: z.string().min(3, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
});

const eventDetailsSchema = z.object({
  eventType: z.string().min(1, 'Please select an event type'),
});

const bookingDetailsSchema = z.object({
  venueId: z.string().min(1, 'Please select a venue'),
  eventDate: z.date({ required_error: 'Please select an event date' }),
});

const menuSelectionSchema = z.object({
    cateringChoice: z.enum(['bml', 'own'], { required_error: 'Please select a catering option'}),
});

const paymentDetailsSchema = z.object({
  paymentMethod: z.enum(['50-50', '100'], { required_error: 'Please select a payment option'}),
  paymentConfirmation: z.boolean().refine(val => val === true, {
    message: "You must confirm the payment to proceed."
  }),
});

const formSchema = personalDetailsSchema
    .merge(eventDetailsSchema)
    .merge(bookingDetailsSchema)
    .merge(menuSelectionSchema)
    .merge(paymentDetailsSchema);
    
type FormValues = z.infer<typeof formSchema>;

export function BookingForm() {
  const [venues, loadingVenues] = useAllVenues();
  const searchParams = useSearchParams();
  const router = useRouter();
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
      eventType: '',
      venueId: '',
      eventDate: undefined,
      cateringChoice: undefined,
      paymentMethod: undefined,
      paymentConfirmation: false,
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
            eventType: data.eventType,
            email: data.email,
            phone: data.phone,
        });
        setConfirmation(result);
        setStep(6); // Move to confirmation step
    } catch (e) {
        console.error(e);
        setSubmissionError("We couldn't process your booking request at this moment. Please try again later.");
        // If submission fails, stay on the last step of the form to show the error
        setStep(5);
    } finally {
        setIsSubmitting(false);
    }
  };

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
        isValid = await form.trigger(['fullName', 'email', 'phone']);
    } else if (step === 2) {
        isValid = await form.trigger(['eventType']);
    } else if (step === 3) {
        isValid = await form.trigger(['venueId', 'eventDate']);
    } else if (step === 4) {
        isValid = await form.trigger(['cateringChoice']);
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
                  Tell us a bit about yourself so we can get in touch. (Step 1 of 5)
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
                <CardTitle className="font-headline text-3xl flex items-center gap-2"><PartyPopper /> Event Details</CardTitle>
                <CardDescription>What type of event are you planning? (Step 2 of 5)</CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="eventType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Event Type</FormLabel>
                      <Select onValuechange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an event type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {eventTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="justify-between">
                <Button type="button" variant="outline" onClick={prevStep}>
                  <ArrowLeft className="mr-2" /> Back
                </Button>
                <Button type="button" onClick={nextStep}>
                  Next <ArrowRight className="ml-2" />
                </Button>
              </CardFooter>
            </>
          )}

          {step === 3 && (
             <>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-2"><Calendar /> Venue & Date</CardTitle>
                    <CardDescription>Select your desired venue and date. (Step 3 of 5)</CardDescription>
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
                </CardContent>
                <CardFooter className="justify-between">
                    <Button type="button" variant="outline" onClick={prevStep}>
                        <ArrowLeft className="mr-2" /> Back
                    </Button>
                    <Button type="button" onClick={nextStep}>
                        Next <ArrowRight className="ml-2" />
                    </Button>
                </CardFooter>
             </>
          )}

          {step === 4 && (
            <>
              <CardHeader>
                <CardTitle className="font-headline text-3xl flex items-center gap-2"><Utensils /> Catering</CardTitle>
                <CardDescription>Choose your catering preference. (Step 4 of 5)</CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                    control={form.control}
                    name="cateringChoice"
                    render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormLabel>Catering Options</FormLabel>
                        <FormControl>
                        <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-2"
                        >
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent/50 has-[[data-state=checked]]:bg-accent/80 transition-colors">
                                <FormControl>
                                    <RadioGroupItem value="bml" />
                                </FormControl>
                                <FormLabel className="font-normal w-full cursor-pointer">
                                    <span className="font-semibold">Use BML's In-house Catering</span>
                                    <p className="text-sm text-muted-foreground">Let us handle the food with our exquisite menu.</p>
                                    <Button size="sm" variant="link" asChild className="p-0 h-auto">
                                        <Link href="/catering" target="_blank">View Our Menu</Link>
                                    </Button>
                                </FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent/50 has-[[data-state=checked]]:bg-accent/80 transition-colors">
                                <FormControl>
                                    <RadioGroupItem value="own" />
                                </FormControl>
                                <FormLabel className="font-normal w-full cursor-pointer">
                                     <span className="font-semibold">Use My Own Caterer</span>
                                    <p className="text-sm text-muted-foreground">I will arrange for my own catering service.</p>
                                </FormLabel>
                            </FormItem>
                        </RadioGroup>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </CardContent>
              <CardFooter className="justify-between">
                <Button type="button" variant="outline" onClick={prevStep}>
                  <ArrowLeft className="mr-2" /> Back
                </Button>
                <Button type="button" onClick={nextStep}>
                    Next <ArrowRight className="ml-2" />
                </Button>
              </CardFooter>
            </>
          )}

          {step === 5 && (
            <>
              <CardHeader>
                <CardTitle className="font-headline text-3xl flex items-center gap-2"><CreditCard /> Payment & Confirmation</CardTitle>
                <CardDescription>Choose your payment option and confirm your booking. (Step 5 of 5)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormLabel>Payment Option</FormLabel>
                        <FormControl>
                        <RadioGroup
                            onValueChange={(value) => {
                                field.onChange(value)
                                form.setValue('paymentConfirmation', false); // Reset confirmation on change
                            }}
                            defaultValue={field.value}
                            className="flex flex-col space-y-2"
                        >
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent/50 has-[[data-state=checked]]:bg-accent/80 transition-colors">
                                <FormControl>
                                    <RadioGroupItem value="50-50" />
                                </FormControl>
                                <FormLabel className="font-normal w-full cursor-pointer">
                                    <span className="font-semibold">50% Advance, 50% on Event Day</span>
                                    <p className="text-sm text-muted-foreground">Pay half now to secure your booking, and the remaining half on the day of the event.</p>
                                </FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent/50 has-[[data-state=checked]]:bg-accent/80 transition-colors">
                                <FormControl>
                                    <RadioGroupItem value="100" />
                                </FormControl>
                                <FormLabel className="font-normal w-full cursor-pointer">
                                     <span className="font-semibold">100% Advance Payment</span>
                                    <p className="text-sm text-muted-foreground">Pay the full amount now and get everything settled.</p>
                                </FormLabel>
                            </FormItem>
                        </RadioGroup>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                
                {form.watch('paymentMethod') && (
                    <div className="space-y-4 p-4 border-l-4 border-primary bg-primary/10 rounded-r-lg">
                        <h4 className="font-semibold text-primary">Payment Instructions</h4>
                        <p className="text-sm text-muted-foreground">
                            Please transfer the required amount to one of the accounts below. After the transfer, check the box to confirm your booking.
                        </p>
                        <div className="text-xs grid grid-cols-2 gap-4">
                            <div>
                                <p className="font-bold">Bank Transfer</p>
                                <ul className="list-disc list-inside">
                                    <li>HBL: 0123-45678901-23 (BML Events)</li>
                                    <li>Meezan Bank: 9876-54321098-76 (BML Events)</li>
                                    <li>Bank Al Habib: 1122-33445566-77 (BML Events)</li>
                                </ul>
                            </div>
                             <div>
                                <p className="font-bold">Mobile Wallet</p>
                                 <ul className="list-disc list-inside">
                                    <li>JazzCash: 0300-1234567</li>
                                    <li>Easypaisa: 0345-9876543</li>
                                </ul>
                            </div>
                        </div>
                        <FormField
                            control={form.control}
                            name="paymentConfirmation"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 mt-4">
                                <FormControl>
                                    <Checkbox
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel>
                                        I have completed the payment transaction.
                                    </FormLabel>
                                    <FormMessage className="text-xs" />
                                </div>
                                </FormItem>
                            )}
                        />
                    </div>
                )}

                {submissionError && (
                    <Alert variant="destructive" className="mt-4">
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
                <Button type="submit" disabled={isSubmitting || !form.watch('paymentMethod')}>
                  {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
                </Button>
              </CardFooter>
            </>
          )}

           {step === 6 && confirmation && (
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

    