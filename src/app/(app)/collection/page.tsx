import { SongCard } from "@/components/song-card";
import { newReleases } from "@/lib/data";

export default function CollectionPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-headline text-3xl font-bold tracking-tight">Your Library</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {newReleases.slice(0,4).map((album) => (
            <SongCard
              key={album.id}
              imageUrl={album.cover.imageUrl}
              imageHint={album.cover.imageHint}
              title={album.name}
              subtitle={album.description}
            />
          ))}
        </div>
    </div>
  );
}
