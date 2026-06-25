// src/App.jsx
import React, { useState, useEffect } from 'react';
import Chart from './components/Chart';
import Toolbar from './components/Toolbar';
import IndicatorControls from './components/IndicatorControls';
import WatchlistManager from './components/WatchlistManager';
import { ToolbarProvider } from './context/ToolbarContext';

export default function App() {
  const [selectedWatchlist, setSelectedWatchlist] = useState(null);

  // Load default watchlist on mount (first one or create empty)
  useEffect(() => {
    const stored = localStorage.getItem('watchlists');
    if (stored) {
      const wl = JSON.parse(stored).watchlists[0];
      setSelectedWatchlist(wl);
    }
  }, []);

  return (
    <ToolbarProvider>
      <div className="flex h-screen bg-gray-900 text-gray-100 font-inter">
        <aside className="w-64 border-r border-gray-800 p-4 overflow-y-auto">
          <WatchlistManager
            selectedWatchlist={selectedWatchlist}
            setSelectedWatchlist={setSelectedWatchlist}
          />
        </aside>
        <div className="flex-1 flex flex-col">
          <div className="flex-1 relative">
            {selectedWatchlist && (
              <Chart watchlist={selectedWatchlist} />
            )}
            <Toolbar />
          </div>
          <footer className="border-t border-gray-800 p-2">
            <IndicatorControls />
          </footer>
        </div>
      </div>
    </ToolbarProvider>
  );
}
