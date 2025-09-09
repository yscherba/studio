// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting product categories or keywords related to the currently displayed products.
 *
 * The flow takes a description of the current products and suggests related categories or keywords.
 * It exports:
 *   - `suggestProductCategories`: The main function to call the flow.
 *   - `SuggestProductCategoriesInput`: The input type for the `suggestProductCategories` function.
 *   - `SuggestProductCategoriesOutput`: The output type for the `suggestProductCategories` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProductCategoriesInputSchema = z.object({
  productDescription: z
    .string()
    .describe(
      'A description of the currently displayed products, including their names and categories.'
    ),
});

export type SuggestProductCategoriesInput = z.infer<
  typeof SuggestProductCategoriesInputSchema
>;

const SuggestProductCategoriesOutputSchema = z.object({
  suggestedCategories: z
    .array(z.string())
    .describe(
      'An array of suggested product categories or keywords related to the displayed products.'
    ),
});

export type SuggestProductCategoriesOutput = z.infer<
  typeof SuggestProductCategoriesOutputSchema
>;

export async function suggestProductCategories(
  input: SuggestProductCategoriesInput
): Promise<SuggestProductCategoriesOutput> {
  return suggestProductCategoriesFlow(input);
}

const suggestProductCategoriesPrompt = ai.definePrompt({
  name: 'suggestProductCategoriesPrompt',
  input: {schema: SuggestProductCategoriesInputSchema},
  output: {schema: SuggestProductCategoriesOutputSchema},
  prompt: `You are an e-commerce expert. Based on the description of the currently displayed products, suggest related product categories or keywords that the user might be interested in.

Current product description: {{{productDescription}}}

Suggested categories/keywords:`, //Crucially, the prompt MUST be formatted using Handlebars syntax.
});

const suggestProductCategoriesFlow = ai.defineFlow(
  {
    name: 'suggestProductCategoriesFlow',
    inputSchema: SuggestProductCategoriesInputSchema,
    outputSchema: SuggestProductCategoriesOutputSchema,
  },
  async input => {
    const {output} = await suggestProductCategoriesPrompt(input);
    return output!;
  }
);
