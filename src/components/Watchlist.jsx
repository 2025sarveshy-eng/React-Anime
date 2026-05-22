import React from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  if (watchlist.length === 0) {
    return (
      <Card className="bg-muted/30 border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
          <p>Your watchlist is empty.</p>
          <p className="text-sm mt-1">Add some shows from the catalog!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Watchlist</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {watchlist.map((anime) => (
          <div key={anime.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors border">
            <div className="h-16 w-16 md:h-12 md:w-12 flex-shrink-0 rounded overflow-hidden">
              <img src={anime.image} alt={anime.title} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm md:text-base truncate">{anime.title}</h4>
              <p className="text-xs text-muted-foreground">{anime.episodes} Episodes</p>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => removeFromWatchlist(anime.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default Watchlist;
