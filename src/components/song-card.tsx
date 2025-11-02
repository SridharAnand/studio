import Image from "next/image";
import { Play } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

type SongCardProps = {
  imageUrl: string;
  imageHint: string;
  title: string;
  subtitle: string;
  isArtist?: boolean;
};

export function SongCard({ imageUrl, imageHint, title, subtitle, isArtist = false }: SongCardProps) {
  return (
    <Card className="group relative overflow-hidden border-0 bg-secondary transition-colors hover:bg-accent/50">
      <CardContent className="p-4">
        <div className="space-y-4">
          <div className="relative aspect-square">
            <Image
              src={imageUrl}
              alt={title}
              fill
              className={cn("object-cover transition-transform group-hover:scale-105", isArtist ? "rounded-full" : "rounded-md")}
              data-ai-hint={imageHint}
            />
          </div>
          <div className="space-y-1">
            <h3 className="font-headline text-base font-medium truncate">{title}</h3>
            <p className="text-sm text-muted-foreground truncate">{subtitle}</p>
          </div>
        </div>
        <Button
          size="icon"
          className="absolute bottom-24 right-6 h-12 w-12 rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-all group-hover:bottom-28 group-hover:opacity-100"
        >
          <Play className="h-6 w-6 fill-current" />
        </Button>
      </CardContent>
    </Card>
  );
}
