"use server";

import {
  generatePersonalizedPlaylist,
  type GeneratePersonalizedPlaylistInput,
  type GeneratePersonalizedPlaylistOutput,
} from '@/ai/flows/personalized-playlist-generation';
import { z } from 'zod';

const InputSchema = z.object({
  listeningHistory: z.string().min(10, "Please provide more detail about your listening history."),
  preferences: z.string().min(10, "Please provide more detail about your preferences."),
});

type State = {
  status: "success" | "error" | "idle";
  message?: string;
  data?: GeneratePersonalizedPlaylistOutput;
}

export async function generatePlaylistAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = InputSchema.safeParse({
    listeningHistory: formData.get('listeningHistory'),
    preferences: formData.get('preferences'),
  });

  if (!validatedFields.success) {
    return {
      status: "error",
      message: validatedFields.error.flatten().fieldErrors.listeningHistory?.[0] || validatedFields.error.flatten().fieldErrors.preferences?.[0] || "Invalid input."
    };
  }

  try {
    const result = await generatePersonalizedPlaylist(validatedFields.data);
    return {
        status: "success",
        data: result,
    }
  } catch (error) {
    return {
      status: "error",
      message: "Failed to generate playlist. Please try again.",
    };
  }
}
