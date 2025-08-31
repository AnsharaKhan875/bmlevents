'use server';
/**
 * @fileOverview An AI flow for generating event decoration ideas with images.
 *
 * - getDecorationIdeas - A function that generates decoration ideas for a given event type.
 * - DecorationIdeasInput - The input type for the getDecorationIdeas function.
 * - DecorationIdeasOutput - The return type for the getDecorationIdeas function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DecorationIdeasInputSchema = z.object({
  eventType: z.string().describe('The type of event, e.g., Mehndi, Walima, Corporate Gala.'),
});
export type DecorationIdeasInput = z.infer<typeof DecorationIdeasInputSchema>;

const DecorationIdeaSchema = z.object({
  title: z.string().describe('A catchy title for the decoration theme or idea.'),
  description: z.string().describe('A detailed description of the decoration idea, explaining the concept, color palette, key elements, and overall vibe.'),
  imagePrompt: z.string().describe('A concise, descriptive prompt for an image generation model to create a visual representation of this idea. This prompt should be optimized for creating a beautiful, high-quality photograph of the event setup.'),
  imageUrl: z.string().url().describe('The URL of the generated image for this idea.'),
});

const DecorationIdeasOutputSchema = z.object({
  decorationIdeas: z.array(DecorationIdeaSchema).describe('A list of 3 creative and distinct decoration ideas.'),
});
export type DecorationIdeasOutput = z.infer<typeof DecorationIdeasOutputSchema>;


export async function getDecorationIdeas(
  input: DecorationIdeasInput
): Promise<DecorationIdeasOutput> {
  return decorationIdeasFlow(input);
}


const textGenerationPrompt = ai.definePrompt({
  name: 'decorationTextPrompt',
  input: { schema: DecorationIdeasInputSchema },
  output: { schema: z.object({ decorationIdeas: z.array(DecorationIdeaSchema.omit({ imageUrl: true })) }) },
  prompt: `
    You are an expert event planner for BML Events, specializing in creative and elegant event decorations in Pakistan.
    A user wants decoration ideas for a "{{eventType}}" event.

    Generate 3 distinct and creative decoration ideas suitable for a "{{eventType}}".
    For each idea, provide a compelling title, a detailed description, and a concise but rich 'imagePrompt'.
    The description should cover the theme, color palette, key decorative elements (e.g., floral arrangements, lighting, stage design, table centerpieces), and the overall atmosphere it would create.
    The imagePrompt should be a single sentence that vividly describes the scene for an AI image generator to create a stunning, photorealistic image. For example: "A lavish Mehndi stage decorated with marigolds and jasmine, with amber uplighting and colorful drapes under a canopy of fairy lights."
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
    // 1. Generate the text-based ideas and image prompts first.
    const { output: textOutput } = await textGenerationPrompt(input);
    if (!textOutput) {
      throw new Error('Failed to generate decoration ideas.');
    }

    // 2. Generate an image for each idea in parallel.
    const ideasWithImages = await Promise.all(
      textOutput.decorationIdeas.map(async (idea) => {
        const { media } = await ai.generate({
          model: 'googleai/imagen-4.0-fast-generate-001',
          prompt: idea.imagePrompt,
        });

        return {
          ...idea,
          imageUrl: media.url!, // The URL is a data URI
        };
      })
    );

    return { decorationIdeas: ideasWithImages };
  }
);
