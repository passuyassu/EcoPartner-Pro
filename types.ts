export interface UserProfile {
  name: string;
  score: number;
  badges: Badge[];
  streak: number;
  lastActiveDate: string;
  history: CarbonEntry[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt?: string;
}

export interface CarbonEntry {
  id: string;
  date: string;
  category: 'Travel' | 'Food' | 'Energy';
  description: string;
  co2Amount: number; // in kg
  notes: string;
}

export interface WasteAnalysis {
  itemType: string;
  category: 'Recycle' | 'Compost' | 'Landfill' | 'Hazardous';
  confidence: number;
  disposalTip: string;
}

export interface TravelRoute {
  mode: 'Flight' | 'Train' | 'Bus' | 'EV' | 'Bike';
  co2: number;
  cost: number;
  duration: string;
  ecoScore: number;
  description: string;
}

export interface ClimateReport {
  id: string;
  type: string;
  location: string;
  severity: number;
  description: string;
  verified: boolean;
  upvotes: number;
}