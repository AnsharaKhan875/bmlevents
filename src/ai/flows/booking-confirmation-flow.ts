'use server';
/**
 * @fileOverview An AI flow for generating booking confirmation messages.
 *
 * - getBookingConfirmation - A function that generates email and SMS confirmation messages.
 * - BookingConfirmationInput - The input type for the getBookingCofirmation function.
 * - BookingConfirmationOutput - The return type for the getBookingConfirmation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sendEmail, sendSms } from '@/services/notification-service';

const BookingConfirmationInputSchema = z.object({
  customerName: z.string().describe('The full name of the customer.'),
  venueName: z.string().describe('The name of the venue being booked.'),
  eventDate: z
    .string()
    .describe(
      'The date of the event in a readable format (e.g., "Saturday, August 17, 2024").'
    ),
  eventType: z
    .string()
    .describe('The type of event being booked (e.g., "Wedding", "Birthday Party").'),
  email: z.string().email().describe('The customer\'s email address.'),
  phone: z.string().describe('The customer\'s phone number.'),
});
export type BookingConfirmationInput = z.infer<
  typeof BookingConfirmationInputSchema
>;

const BookingConfirmationOutputSchema = z.object({
  emailContent: z
    .string()
    .describe('The full HTML content for a professional confirmation email.'),
  smsMessage: z
    .string()
    .describe('A concise and friendly SMS confirmation message.'),
});
export type BookingConfirmationOutput = z.infer<
  typeof BookingConfirmationOutputSchema
>;

export async function getBookingConfirmation(
  input: BookingConfirmationInput
): Promise<BookingConfirmationOutput> {
  return bookingConfirmationFlow(input);
}

const confirmationPrompt = ai.definePrompt({
  name: 'bookingConfirmationPrompt',
  input: { schema: BookingConfirmationInputSchema.omit({ email: true, phone: true }) },
  output: { schema: BookingConfirmationOutputSchema },
  prompt: `
    You are a friendly and professional booking assistant for BML Events.
    A customer named "{{customerName}}" has just submitted a booking request for a "{{eventType}}" at the venue "{{venueName}}" on {{eventDate}}.

    Your task is to generate the content for a confirmation email and an SMS message.

    **For the emailContent:**
    - Start with a warm and personal greeting.
    - Confirm the booking details clearly (Event Type, Venue Name, Event Date).
    - Mention that this is a "provisional booking" and that your team will contact them within 24 hours to finalize everything, including payment details.
    - Include contact details for BML Events (e.g., a phone number like +92-300-1234567 and an email like info@bmlevents.com).
    - End with a professional closing.
    - The output MUST be a single block of HTML. Do not use markdown. Use inline styles for basic formatting if needed, but keep it clean and professional. Use <p>, <strong>, and <a> tags.

    **For the smsMessage:**
    - Keep it short and friendly (under 160 characters).
    - Confirm the event type, venue and date.
    - Mention that a confirmation email has been sent and the team will be in touch.
    - Example: "Hi {{customerName}}! Your booking request for your {{eventType}} at {{venueName}} on {{eventDate}} is received. A confirmation email is on its way. The BML Events team will call you soon to confirm. Thank you!"
  `,
});

const bookingConfirmationFlow = ai.defineFlow(
  {
    name: 'bookingConfirmationFlow',
    inputSchema: BookingConfirmationInputSchema,
    outputSchema: BookingConfirmationOutputSchema,
  },
  async (input) => {
    // 1. Generate the content for the messages
    const { output } = await confirmationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate booking confirmation content.');
    }

    // 2. "Send" the notifications using the notification service
    // In a real app, these would make API calls to services like SendGrid or Twilio.
    await sendEmail({
        to: input.email,
        subject: `Booking Confirmation for your ${input.eventType} at ${input.venueName}`,
        html: output.emailContent,
    });
    
    await sendSms({
        to: input.phone,
        body: output.smsMessage,
    });

    // 3. Return the generated content to the UI
    return output;
  }
);
