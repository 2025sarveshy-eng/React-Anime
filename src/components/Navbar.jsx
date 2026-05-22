import React from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import { Badge } from '@/components/ui/badge';
import { Tv } from 'lucide-react';

const Navbar = () => {
  const { totalEpisodes } = useWatchlist();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center px-4 mx-auto justify-between">
        <div className="flex items-center gap-2">
          <Tv className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl tracking-tight">Anime Binge Tracker</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Queued Episodes:</span>
            <Badge variant="secondary" className="text-sm px-2 py-0.5">
              {totalEpisodes}
            </Badge>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
