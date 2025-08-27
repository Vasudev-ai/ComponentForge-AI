'use server';
/**
 * @fileOverview A UI component generator AI agent.
 *
 * - generateComponent - A function that handles the component generation process.
 * - GenerateComponentInput - The input type for the generateComponent function.
 * - GenerateComponentOutput - The return type for the generateComponent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateComponentInputSchema = z.object({
  prompt: z.string().describe('A detailed description of the UI component to generate.'),
  techStack: z.enum(['HTML/CSS', 'React/JSX']).default('HTML/CSS').describe('The tech stack to use for the generated component.'),
});
export type GenerateComponentInput = z.infer<typeof GenerateComponentInputSchema>;

const GenerateComponentOutputSchema = z.object({
  code: z.string().describe('The generated code for the UI component.'),
});
export type GenerateComponentOutput = z.infer<typeof GenerateComponentOutputSchema>;

export async function generateComponent(input: GenerateComponentInput): Promise<GenerateComponentOutput> {
  return generateComponentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateComponentPrompt',
  input: {schema: GenerateComponentInputSchema},
  output: {schema: GenerateComponentOutputSchema},
  prompt: `You are a UI component generator. You will generate code for a UI component based on the user's description and the selected tech stack.

Description: {{{prompt}}}
Tech Stack: {{{techStack}}}

Please provide only the code, without any additional explanations or comments. The code should be well-formatted and ready to use.
`,
});

const generateComponentFlow = ai.defineFlow(
  {
    name: 'generateComponentFlow',
    inputSchema: GenerateComponentInputSchema,
    outputSchema: GenerateComponentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
