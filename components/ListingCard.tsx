
import React from 'react';
import { 
  MapPin, Clock, Flag, Navigation, 
  Phone, Users, Building2, 
  CheckCircle2, AlertTriangle, CalendarDays
} from 'lucide-react';
import { SehriSpot } from '../types';
import { IslamicPattern } from './Pattern';

interface ListingCardProps {
  data: SehriSpot;
}

export const ListingCard: React.FC<ListingCardProps> = ({ data }) => {
  
  // Helper for Report Link (WhatsApp)
  const handleReportClick = () => {
    const message = `Assalamu Alaikum, I want to report an issue or update details for ${data.name}, ${data.area}.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Helper for Maps Link
  const handleDirectionsClick = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.address + ", Chennai")}`, '_blank');
  };

  const isFree = data.foodType === 'Free';
  const isVerified = data.verified;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-100 hover:scale-[1.02] hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.4)] hover:border-gold hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden h-full flex flex-col">
      
      {/* Background Pattern */}
      <IslamicPattern opacity={0.05} variant="geometric-star" className="text-gray-600" />

      {/* Decorative top border */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 ${isFree ? 'bg-primary' : 'bg-gold'} z-10`} />

      {/* Content Wrapper */}
      <div className="flex-1 relative z-10">
        
        {/* Header: Name & Badges */}
        <div className="flex justify-between items-start mb-3 mt-2">
          <div className="flex-1 pr-3">
            <h3 className="text-xl font-brand font-bold text-primary-dark uppercase tracking-wide leading-tight">
              {data.name}
            </h3>
          </div>
          
          <div className="flex flex-col items-end gap-1.5">
             {/* Verification Badge */}
             {isVerified ? (
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-wider shadow-sm border border-green-100">
                <CheckCircle2 size={12} className="stroke-[3]" />
                Verified
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[10px] font-bold uppercase tracking-wider shadow-sm border border-orange-100">
                <AlertTriangle size={12} className="stroke-[3]" />
                Unverified
              </div>
            )}

            {/* Food Type Badge */}
            <div className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm border ${isFree ? 'bg-primary/5 text-primary border-primary/20' : 'bg-amber-50 text-amber-700 border-amber-100'}`}>
               {data.foodType}
            </div>

            {/* Last Verified Date */}
            <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-stone-400">
              <CalendarDays size={10} className="text-stone-300" />
              <span>Verified {data.lastVerified}</span>
            </div>
          </div>
        </div>

        {/* Location & Venue Type */}
        <div className="flex flex-col gap-1 mb-5">
           <div className="flex items-center text-gray-500 gap-1.5">
            <MapPin size={15} className="text-gold shrink-0" />
            <span className="text-sm font-semibold text-gray-600 tracking-tight truncate">{data.area}</span>
          </div>
           {/* Distance Indicator */}
           <div className="flex items-center text-xs text-stone-400 gap-1.5 pl-0.5">
              <Navigation size={12} className="text-stone-300" />
              <span>{data.distance} away</span>
           </div>
          <div className="flex items-center text-gray-400 gap-1.5 pl-0.5 mt-1">
            <Building2 size={14} className="shrink-0" />
            <span className="text-xs font-medium uppercase tracking-wide">{data.venueType}</span>
          </div>
        </div>

        {/* Timing Box */}
        <div className="bg-[#faf8f3]/80 backdrop-blur-sm rounded-xl p-4 flex items-start gap-4 border border-[#efe9dc] mb-5 relative overflow-hidden">
          <div className="w-10 h-10 rounded-full bg-white border border-gold/20 flex items-center justify-center shrink-0 shadow-sm text-primary mt-0.5">
              <Clock size={18} className="stroke-[2]" />
          </div>
          <div className="flex flex-col relative z-10">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-0.5">Distribution Time</span>
            <span className="text-sm font-bold text-primary-dark leading-tight">{data.timing}</span>
          </div>
        </div>
        
        {/* Target Audience Tags */}
        {data.targetAudience && data.targetAudience.length > 0 && (
          <div className="mb-5">
             <div className="flex items-center gap-1.5 mb-2 text-xs text-gray-400 font-bold uppercase tracking-wider">
               <Users size={12} />
               <span>Target Audience</span>
             </div>
             <div className="flex flex-wrap gap-2">
               {data.targetAudience.map((aud, idx) => (
                 <span key={idx} className="bg-stone-100 text-stone-600 text-[10px] font-medium px-2 py-1 rounded-md border border-stone-200">
                   {aud}
                 </span>
               ))}
             </div>
          </div>
        )}

        {/* Notes */}
        {data.specialNotes && (
          <div className="mb-5 bg-stone-50/50 rounded-lg p-3 border border-stone-100">
             <p className="text-xs text-stone-600 leading-relaxed flex items-start gap-1.5">
               <span className="bg-[#FFD700] text-black font-bold uppercase tracking-wider px-1.5 py-0.5 rounded text-[10px] shrink-0 mt-0.5">Note:</span>
               <span>{data.specialNotes}</span>
             </p>
          </div>
        )}

      </div>

      {/* Divider */}
      <div className="h-px w-full bg-gray-100 mb-4 relative z-10"></div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 relative z-10">
        <button 
          onClick={handleReportClick}
          className="flex items-center justify-center gap-2 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 hover:border-red-100 border border-transparent transition-all duration-200 text-xs font-bold bg-white shadow-sm"
        >
          <Flag size={16} />
          <span>Report</span>
        </button>
        
        {data.phones.length > 0 ? (
           <a 
             href={`tel:${data.phones[0]}`}
             className="flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-white hover:bg-primary-dark transition-all duration-200 text-xs font-bold shadow-md shadow-primary/20"
           >
             <Phone size={16} />
             <span>Call</span>
           </a>
        ) : (
          <button 
             onClick={handleDirectionsClick}
             className="flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-white hover:bg-primary-dark transition-all duration-200 text-xs font-bold shadow-md shadow-primary/20"
           >
             <Navigation size={16} />
             <span>Directions</span>
           </button>
        )}
      </div>
    </div>
  );
};
