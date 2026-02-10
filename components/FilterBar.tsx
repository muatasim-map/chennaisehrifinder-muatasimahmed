import React, { useState } from 'react';
import { ArrowUpDown, ChevronDown, Check, MapPin } from 'lucide-react';
import { AREAS } from '../constants';

interface FilterBarProps {
  selectedArea: string | null;
  onSelectArea: (area: string | null) => void;
  totalSpots: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({ 
  selectedArea, 
  onSelectArea, 
  totalSpots 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          
          {/* Area Selector Dropdown */}
          <div className="relative w-full sm:w-72 z-50">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="w-full flex items-center justify-between bg-white border border-stone-200 text-stone-700 py-3 px-4 rounded-xl shadow-sm hover:border-gold/50 hover:shadow-md transition-all group active:scale-[0.99]"
            >
               <div className="flex items-center gap-3 overflow-hidden">
                 <div className="p-1.5 rounded-full bg-cream group-hover:bg-gold/10 transition-colors">
                   <MapPin size={16} className="text-gold-bright" />
                 </div>
                 <div className="flex flex-col items-start truncate">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Select Area</span>
                    <span className={`truncate font-serif font-bold text-lg leading-none ${selectedArea ? 'text-primary-dark' : 'text-gray-600'}`}>
                      {selectedArea || "All Areas"}
                    </span>
                 </div>
               </div>
               <ChevronDown size={18} className={`text-gold-bright transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
              <>
                <div className="fixed inset-0 z-[-1]" onClick={() => setIsOpen(false)}></div>
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-stone-100 shadow-2xl max-h-[60vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
                  <div className="p-1.5 space-y-0.5">
                    <button
                        onClick={() => { onSelectArea(null); setIsOpen(false); }}
                        className={`w-full text-left px-3 py-3 rounded-lg text-sm flex items-center justify-between transition-colors ${!selectedArea ? 'bg-cream text-primary-dark font-bold' : 'text-gray-600 hover:bg-stone-50'}`}
                      >
                        <span className="font-medium">All Areas</span>
                        {!selectedArea && <Check size={16} className="text-gold-bright" />}
                      </button>
                    
                    {AREAS.map((area) => (
                      <button
                        key={area}
                        onClick={() => { onSelectArea(area); setIsOpen(false); }}
                        className={`w-full text-left px-3 py-3 rounded-lg text-sm flex items-center justify-between transition-colors ${selectedArea === area ? 'bg-cream text-primary-dark font-bold' : 'text-gray-600 hover:bg-stone-50'}`}
                      >
                        <span className="font-medium">{area}</span>
                        {selectedArea === area && <Check size={16} className="text-gold-bright" />}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Stats & Sort */}
          <div className="flex items-center justify-between sm:justify-end gap-4 text-sm text-gray-500 border-t sm:border-0 border-gray-100 pt-3 sm:pt-0">
             <span className="font-medium bg-stone-50 px-4 py-2 rounded-full border border-stone-100 text-stone-600">
               {totalSpots} spots found
             </span>
             <button className="flex items-center gap-2 hover:text-primary-dark transition-colors font-medium px-2 py-1">
               <ArrowUpDown size={16} className="text-gold-bright" />
               <span className="font-bold">Sort</span>
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};