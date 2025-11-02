import { Card, CardContent } from "@/components/ui/card";

const genres = [
  { name: "Pop", color: "bg-red-500" },
  { name: "Rock", color: "bg-blue-500" },
  { name: "Hip-Hop", color: "bg-purple-500" },
  { name: "Electronic", color: "bg-green-500" },
  { name: "Jazz", color: "bg-yellow-500" },
  { name: "Indie", color: "bg-pink-500" },
  { name: "Classical", color: "bg-indigo-500" },
  { name: "R&B", color: "bg-orange-500" },
];

export default function SearchPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-headline text-3xl font-bold tracking-tight">Browse All</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {genres.map((genre) => (
          <Card key={genre.name} className={`${genre.color} overflow-hidden`}>
            <CardContent className="p-4">
              <h3 className="font-headline text-xl font-semibold text-white">{genre.name}</h3>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
