'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating conversation topics.
 *
 * - generateConversationTopics - A function that generates conversation topics.
 * - GenerateConversationTopicsInput - The input type for the generateConversationTopics function.
 * - GenerateConversationTopicsOutput - The return type for the generateConversationTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConversationTopicsInputSchema = z.object({
  interests: z
    .string()
    .describe(
      'A comma separated list of interests that the user has.  These interests will be used as seeds to generate conversation topics.  For example:  "Movies, Music, Hiking".'
    ),
});
export type GenerateConversationTopicsInput = z.infer<typeof GenerateConversationTopicsInputSchema>;

const GenerateConversationTopicsOutputSchema = z.object({
  topics: z
    .string()
    .describe(
      'A comma separated list of suggested conversation topics. For example: "Discuss the latest movies, Share your favorite music, Plan a hiking trip".'
    ),
});
export type GenerateConversationTopicsOutput = z.infer<typeof GenerateConversationTopicsOutputSchema>;

export async function generateConversationTopics(input: GenerateConversationTopicsInput): Promise<GenerateConversationTopicsOutput> {
  return generateConversationTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConversationTopicsPrompt',
  input: {schema: GenerateConversationTopicsInputSchema},
  output: {schema: GenerateConversationTopicsOutputSchema},
  prompt: `You are a helpful chatbot assistant that suggests conversation topics based on user interests.

  Generate a list of conversation topics based on the following interests:

  Interests: {{{interests}}}

  Topics:`,
});

const generateConversationTopicsFlow = ai.defineFlow(
  {
    name: 'generateConversationTopicsFlow',
    inputSchema: GenerateConversationTopicsInputSchema,
    outputSchema: GenerateConversationTopicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
