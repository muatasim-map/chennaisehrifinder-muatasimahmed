
export type SehriStatus = "Open Now" | "Opens Soon" | "Closed";

export interface SehriSpot {
  id: number;
  name: string;
  area: string;
  address: string;
  timing: string;
  status: SehriStatus;
  
  // New Fields from V2 Dataset
  venueType: string;
  foodType: "Free" | "Paid" | string;
  targetAudience?: string[];
  phones: string[];
  contactPersons?: string[];
  
  // Restored UI Fields
  distance: string;
  verified: boolean;
  lastVerified: string;
  
  // Existing fields mapped
  preBooking: boolean;
  specialNotes: string;
  features: string[];
}

export type SortOption = "Nearest" | "Opens Soon" | "Area";

export interface FilterState {
  area: string | null;
  foodType: string | null;
  openNow: boolean;
}
