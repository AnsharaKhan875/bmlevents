'use server';
/**
 * @fileOverview An AI flow for generating a welcome email upon user signup.
 *
 * - sendWelcomeEmail - A function that generates and "sends" a welcome email.
 * - WelcomeEmailInput - The input type for the sendWelcomeEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sendEmail } from '@/services/notification-service';

const WelcomeEmailInputSchema = z.object({
  firstName: z.string().describe("The user's first name."),
  email: z.string().email().describe("The user's email address."),
});
export type WelcomeEmailInput = z.infer<typeof WelcomeEmailInputSchema>;

export async function sendWelcomeEmail(input: WelcomeEmailInput): Promise<void> {
  await signupConfirmationFlow(input);
}

const welcomePrompt = ai.definePrompt({
  name: 'welcomeEmailPrompt',
  input: { schema: WelcomeEmailInputSchema },
  prompt: `
    You are the customer service manager for BML Events.
    A new user named "{{firstName}}" has just signed up for an account.

    Your task is to generate the HTML content for a warm and friendly welcome email.

    - Start with a personal greeting to "{{firstName}}".
    - Thank them for joining BML Events.
    - Briefly mention what they can do with their new account (e.g., browse venues, book events, get decoration ideas).
    - Encourage them to log in and start exploring.
    - End with a professional closing from "The BML Events Team".
    - The output MUST be a single block of HTML. Do not use markdown. Use <p>, <strong>, and <a> tags.
  `,
});

const signupConfirmationFlow = ai.defineFlow(
  {
    name: 'signupConfirmationFlow',
    inputSchema: WelcomeEmailInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    // 1. Generate the email content
    const textOutput = await welcomePrompt(input);
    const emailContent = textOutput.text;

    if (!emailContent) {
      throw new Error('Failed to generate welcome email content.');
    }

    // 2. "Send" the email using the notification service
    await sendEmail({
      to: input.email,
      subject: 'Welcome to BML Events! Your Account is Ready.',
      html: emailContent,
    });
  }
);
