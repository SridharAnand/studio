'use server';

/**
 * @fileOverview A personalized playlist generation AI agent.
 *
 * - generatePersonalizedPlaylist - A function that handles the personalized playlist generation process.
 * - GeneratePersonalizedPlaylistInput - The input type for the generatePersonalizedPlaylist function.
 * - GeneratePersonalizedPlaylistOutput - The return type for the generatePersonalizedPlaylist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedPlaylistInputSchema = z.object({
  listeningHistory: z
    .string()
    .describe(
      'A detailed history of the users listening habits, including songs, artists and genres.'
    ),
  preferences: z
    .string()
    .describe(
      'The users stated music preferences, including preferred genres, artists, and moods.'
    ),
});
export type GeneratePersonalizedPlaylistInput = z.infer<
  typeof GeneratePersonalizedPlaylistInputSchema
>;

const GeneratePersonalizedPlaylistOutputSchema = z.object({
  playlistName: z.string().describe('The name of the generated playlist.'),
  songList: z.array(z.string()).describe('A list of songs for the playlist.'),
  description: z.string().describe('A description of the playlist.'),
});
export type GeneratePersonalizedPlaylistOutput = z.infer<
  typeof GeneratePersonalizedPlaylistOutputSchema
>;

export async function generatePersonalizedPlaylist(
  input: GeneratePersonalizedPlaylistInput
): Promise<GeneratePersonalizedPlaylistOutput> {
  return generatePersonalizedPlaylistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedPlaylistPrompt',
  input: {schema: GeneratePersonalizedPlaylistInputSchema},
  output: {schema: GeneratePersonalizedPlaylistOutputSchema},
  prompt: `You are a world class AI music curator. Create a personalized playlist for the user based on their listening history and stated preferences. The playlist should contain songs that the user will enjoy. Return a JSON object that contains a playlistName, songList (array of songs), and a description of the playlist.

Listening History: {{{listeningHistory}}}
Preferences: {{{preferences}}}
`,
});

const generatePersonalizedPlaylistFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedPlaylistFlow',
    inputSchema: GeneratePersonalizedPlaylistInputSchema,
    outputSchema: GeneratePersonalizedPlaylistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

