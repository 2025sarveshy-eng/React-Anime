import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AnimeCard from './components/AnimeCard';
import Watchlist from './components/Watchlist';
import mockAnimeData from './data/anime.json';

function App() {
  const [animes, setAnimes] = useState([]);

  useEffect(() => {
    // Simulate fetching data
    setAnimes(mockAnimeData);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-screen-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-1">Anime Catalog</h2>
              <p className="text-muted-foreground">Browse and add shows to your binge watchlist.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {animes.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Watchlist />
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}

export default App;
