"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { generatePlaylistAction } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Music } from 'lucide-react';

const initialState = {
  status: 'idle' as const,
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Generate Playlist
    </Button>
  );
}

export function PlaylistGeneratorClient() {
  const [state, formAction] = useFormState(generatePlaylistAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'error' && state.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Describe Your Taste</CardTitle>
          <CardDescription>The more details, the better the playlist.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="listeningHistory">Listening History</Label>
              <Textarea
                id="listeningHistory"
                name="listeningHistory"
                placeholder="Lately I've been listening to a lot of 80s synth-pop, indie rock from the 2010s, and some classic soul artists like Al Green..."
                rows={5}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferences">Preferences & Mood</Label>
              <Textarea
                id="preferences"
                name="preferences"
                placeholder="I'm looking for an upbeat playlist for a road trip. I like catchy melodies, strong basslines, and maybe some surprising deep cuts. No sad songs please!"
                rows={5}
                required
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Your AI-Generated Playlist</CardTitle>
          <CardDescription>Your custom-curated playlist will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
            {state.status === "success" && state.data ? (
                <div className="space-y-4">
                    <h3 className="text-xl font-bold font-headline">{state.data.playlistName}</h3>
                    <p className="text-sm text-muted-foreground">{state.data.description}</p>
                    <ul className="space-y-2">
                        {state.data.songList.map((song, index) => (
                            <li key={index} className="flex items-center gap-3 text-sm">
                                <Music className="h-4 w-4 text-muted-foreground" />
                                <span>{song}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full min-h-[300px]">
                    <Music className="h-12 w-12 mb-4" />
                    <p>Your playlist is waiting to be created.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
