import { PlaylistGeneratorClient } from "./playlist-generator-client";

export default function PlaylistGeneratorPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Personalized Playlist Generator
        </h1>
        <p className="text-muted-foreground">
          Let our AI craft the perfect playlist for you. Describe your listening habits and preferences.
        </p>
      </div>
      <PlaylistGeneratorClient />
    </div>
  );
}
