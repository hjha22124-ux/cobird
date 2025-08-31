// This is an AI powered chatbot flow.
'use server';

/**
 * @fileOverview A chatbot flow that leverages a large language model to generate intelligent,
 * context-aware responses to user queries. It may use a tool that decides when to incorporate up-to-date information, so that the responses remain current and helpful.
 *
 * - aiPoweredConversation - A function that handles the chatbot conversation process.
 * - AIPoweredConversationInput - The input type for the aiPoweredConversation function.
 * - AIPoweredConversationOutput - The return type for the aiPoweredConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredConversationInputSchema = z.object({
  query: z.string().describe('The user query.'),
  fileContent: z.string().optional().describe('The content of a file provided by the user.'),
});
export type AIPoweredConversationInput = z.infer<typeof AIPoweredConversationInputSchema>;

const AIPoweredConversationOutputSchema = z.object({
  response: z.string().describe('The chatbot response.'),
});
export type AIPoweredConversationOutput = z.infer<typeof AIPoweredConversationOutputSchema>;

export async function aiPoweredConversation(input: AIPoweredConversationInput): Promise<AIPoweredConversationOutput> {
  return aiPoweredConversationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredConversationPrompt',
  input: {schema: AIPoweredConversationInputSchema},
  output: {schema: AIPoweredConversationOutputSchema},
  prompt: `You are Co-Bird, a helpful, sky blue chatbot. Respond to the following user query with an intelligent and context-aware answer.
  
  {{#if fileContent}}
  The user has provided the following file content. Use it to answer their query if relevant.
  
  File Content:
  ---
  {{{fileContent}}}
  ---
  {{/if}}

  User Query: {{{query}}}`,
});

const aiPoweredConversationFlow = ai.defineFlow(
  {
    name: 'aiPoweredConversationFlow',
    inputSchema: AIPoweredConversationInputSchema,
    outputSchema: AIPoweredConversationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
