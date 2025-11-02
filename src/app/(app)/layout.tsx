import { Header } from "@/components/header";
import { MusicPlayerBar } from "@/components/music-player-bar";
import { SidebarNav } from "@/components/sidebar-nav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-foreground">
      <SidebarNav />
      <main className="ml-72 pb-24">
        <Header />
        <div className="p-8">
          {children}
        </div>
      </main>
      <MusicPlayerBar />
    </div>
  );
}
