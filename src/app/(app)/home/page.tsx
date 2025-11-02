import { SongCard } from "@/components/song-card";
import { madeForYou, newReleases } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="mb-6 font-headline text-3xl font-bold tracking-tight">
          New Releases
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {newReleases.map((album) => (
            <SongCard
              key={album.id}
              imageUrl={album.cover.imageUrl}
              imageHint={album.cover.imageHint}
              title={album.name}
              subtitle={album.description}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 font-headline text-3xl font-bold tracking-tight">
          Made For You
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {madeForYou.map((playlist) => (
            <SongCard
              key={playlist.id}
              imageUrl={playlist.cover.imageUrl}
              imageHint={playlist.cover.imageHint}
              title={playlist.name}
              subtitle={playlist.description}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
