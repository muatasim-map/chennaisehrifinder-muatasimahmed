
import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { ListingCard } from './components/ListingCard';
import { BottomNav } from './components/BottomNav';
import { IslamicPattern } from './components/Pattern'; // Import Pattern
import { SAMPLE_DATA } from './constants';
import { Search } from 'lucide-react';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  // Filter Logic
  const filteredData = useMemo(() => {
    return SAMPLE_DATA.filter((item) => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.features.some(f => f.toLowerCase().includes(searchTerm.toLowerCase())) ||
        item.specialNotes.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesArea = selectedArea ? item.area === selectedArea : true;

      return matchesSearch && matchesArea;
    });
  }, [searchTerm, selectedArea]);

  // Handle empty state
  const hasResults = filteredData.length > 0;

  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans relative">
      {/* Global Background Pattern */}
      <div className="fixed inset-0 z-0">
        <IslamicPattern opacity={0.03} variant="arabesque" className="text-primary-dark" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <Hero 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm}
        />
        
        <FilterBar 
          selectedArea={selectedArea}
          onSelectArea={setSelectedArea}
          totalSpots={filteredData.length}
        />

        <main className="flex-1 container mx-auto px-4 py-8 max-w-[1440px]">
          {!hasResults ? (
            <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
              <div className="bg-gray-100 p-6 rounded-full mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-800 mb-2">No Sehri spots found</h3>
              <p className="text-gray-500 max-w-xs mx-auto">
                Try adjusting your filters or searching for a different area.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedArea(null);
                }}
                className="mt-6 text-primary font-bold hover:underline"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in pb-24">
               {/* Grid View */}
               {filteredData.map(spot => (
                  <ListingCard key={spot.id} data={spot} />
               ))}
            </div>
          )}
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
