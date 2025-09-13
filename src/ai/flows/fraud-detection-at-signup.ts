'use server';
/**
 * @fileOverview This file implements a fraud detection flow that analyzes user signup behavior.
 *
 * - analyzeSignup - Analyzes user signup data to detect potentially fraudulent activity.
 * - AnalyzeSignupInput - The input type for the analyzeSignup function.
 * - AnalyzeSignupOutput - The return type for the analyzeSignup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSignupInputSchema = z.object({
  ipAddress: z
    .string()
    .describe('The IP address from which the user is signing up.'),
  userAgent: z
    .string()
    .describe('The user agent string of the user signing up.'),
  email: z.string().email().describe('The email address used for signup.'),
  signupTimestamp: z
    .number()
    .describe('The timestamp of when the signup occurred.'),
});
export type AnalyzeSignupInput = z.infer<typeof AnalyzeSignupInputSchema>;

const AnalyzeSignupOutputSchema = z.object({
  isSuspicious: z
    .boolean()
    .describe(
      'Whether or not the signup is considered suspicious based on the provided data.'
    ),
  reason: z
    .string()
    .describe(
      'The reason why the signup is considered suspicious, if applicable.'
    )
    .optional(),
});
export type AnalyzeSignupOutput = z.infer<typeof AnalyzeSignupOutputSchema>;

export async function analyzeSignup(input: AnalyzeSignupInput): Promise<AnalyzeSignupOutput> {
  return analyzeSignupFlow(input);
}

const analyzeSignupPrompt = ai.definePrompt({
  name: 'analyzeSignupPrompt',
  input: {schema: AnalyzeSignupInputSchema},
  output: {schema: AnalyzeSignupOutputSchema},
  prompt: `You are a fraud detection expert analyzing user signups for potentially fraudulent activity.

  Based on the following information, determine if the signup is suspicious.  Focus on patterns and anomalies that could indicate fraudulent intent.

  IP Address: {{{ipAddress}}}
  User Agent: {{{userAgent}}}
  Email: {{{email}}}
  Signup Timestamp: {{{signupTimestamp}}}

  Consider factors such as:
    - Suspicious IP addresses (e.g., those associated with VPNs or known fraud sources).
    - Unusual user agents (e.g., those associated with bots or automated scripts).
    - Email addresses that are disposable or associated with fake accounts.
    - Rapid account creation from the same IP address.

  If the signup is suspicious, provide a reason for your determination.
  Your output should be concise and to the point.
  Return a JSON object with 'isSuspicious' and optional 'reason' field.
  `,
});

const analyzeSignupFlow = ai.defineFlow(
  {
    name: 'analyzeSignupFlow',
    inputSchema: AnalyzeSignupInputSchema,
    outputSchema: AnalyzeSignupOutputSchema,
  },
  async input => {
    const {output} = await analyzeSignupPrompt(input);
    return output!;
  }
);
