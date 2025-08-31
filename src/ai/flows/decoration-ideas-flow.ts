'use server';
/**
 * @fileOverview An AI flow for generating event decoration ideas.
 *
 * - getDecorationIdeas - A function that generates decoration ideas for a given event type.
 * - DecorationIdeasInput - The input type for the getDecorationIdeas function.
 * - DecorationIdeasOutput - The return type for the getDecorationIdeas function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const DecorationIdeasInputSchema = z.object({
  eventType: z.string().describe('The type of event, e.g., Mehndi, Walima, Corporate Gala.'),
});
export type DecorationIdeasInput = z.infer<typeof DecorationIdeasInputSchema>;

export const DecorationIdeasOutputSchema = z.object({
  decorationIdeas: z.array(
    z.object({
      title: z.string().describe('A catchy title for the decoration theme or idea.'),
      description: z.string().describe('A detailed description of the decoration idea, explaining the concept, color palette, key elements, and overall vibe.'),
    })
  ).describe('A list of 3 creative and distinct decoration ideas.'),
});
export type DecorationIdeasOutput = z.infer<typeof DecorationIdeasOutputSchema>;


export async function getDecorationIdeas(
  input: DecorationIdeasInput
): Promise<DecorationIdeasOutput> {
  return decorationIdeasFlow(input);
}


const prompt = ai.definePrompt({
  name: 'decorationIdeasPrompt',
  input: { schema: DecorationIdeasInputSchema },
  output: { schema: DecorationIdeasOutputSchema },
  prompt: `
    You are an expert event planner for BML Events, specializing in creative and elegant event decorations in Pakistan.
    A user wants decoration ideas for a "{{eventType}}" event.

    Generate 3 distinct and creative decoration ideas suitable for a "{{eventType}}".
    For each idea, provide a compelling title and a detailed description.
    The description should cover the theme, color palette, key decorative elements (e.g., floral arrangements, lighting, stage design, table centerpieces), and the overall atmosphere it would create.
    The tone should be inspiring and professional.
  `,
});

const decorationIdeasFlow = ai.defineFlow(
  {
    name: 'decorationIdeasFlow',
    inputSchema: DecorationIdeasInputSchema,
    outputSchema: DecorationIdeasOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
