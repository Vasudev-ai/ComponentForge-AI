'use server';
/**
 * @fileOverview An AI agent that can iteratively modify a UI component's code based on chat-style instructions.
 *
 * - modifyComponent - A function that handles the component modification process.
 * - ModifyComponentInput - The input type for the modifyComponent function.
 * - ModifyComponentOutput - The return type for the modifyComponent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModifyComponentInputSchema = z.object({
  code: z
    .string()
    .describe('The current code of the UI component.'),
  instruction: z.string().describe('A chat-style instruction to modify the component.'),
  techStack: z.string().describe('The tech stack of the component (e.g., HTML/CSS, React).'),
});
export type ModifyComponentInput = z.infer<typeof ModifyComponentInputSchema>;

const ModifyComponentOutputSchema = z.object({
  modifiedCode: z.string().describe('The modified code of the UI component.'),
});
export type ModifyComponentOutput = z.infer<typeof ModifyComponentOutputSchema>;

export async function modifyComponent(input: ModifyComponentInput): Promise<ModifyComponentOutput> {
  return modifyComponentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'modifyComponentPrompt',
  input: {schema: ModifyComponentInputSchema},
  output: {schema: ModifyComponentOutputSchema},
  prompt: `You are an AI that helps users modify UI component code based on instructions.

You will receive the current code of the component, a chat-style instruction to modify it, and the tech stack of the component.

Your task is to modify the code according to the instruction, while ensuring that the modified code is valid and functional.

Keep the existing code structure intact, and only modify the parts that are related to the instruction.

Tech Stack: {{{techStack}}}

Current Code:
\`\`\`{{{techStack}}}
{{{code}}}
\`\`\`

Instruction: {{{instruction}}}

Modified Code:
\`\`\`{{{techStack}}}
`,
});

const modifyComponentFlow = ai.defineFlow(
  {
    name: 'modifyComponentFlow',
    inputSchema: ModifyComponentInputSchema,
    outputSchema: ModifyComponentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      modifiedCode: output!.modifiedCode,
    };
  }
);
