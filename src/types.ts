export type TransportMode = 'metro' | 'bus' | 'shuttle' | 'carpool' | 'rideshare' | 'walking' | 'scooter';

export interface RouteSegment {
  id: string;
  mode: TransportMode;
  title: string;
  from: string;
  to: string;
  durationMinutes: number;
  distanceKm: number;
  cost: number;
  co2Grams: number;
  instructions: string;
  color: string;
  coordinates: { lat: number; lng: number }[];
}

export interface RouteOption {
  id: string;
  title: string;
  type: 'AI_OPTIMIZED' | 'FASTEST' | 'CHEAPEST' | 'ECO_FRIENDLY' | 'BALANCED';
  summary: string;
  modes: TransportMode[];
  totalDurationMinutes: number;
  totalCost: number;
  totalDistanceKm: number;
  co2Kg: number;
  co2SavingsPercent: number;
  weeklyTimeSavedHours: number;
  monthlyCostSaved: number;
  convenienceScore: number; // 1-10
  stressScore: number; // 1-10 (lower is better)
  segments: RouteSegment[];
  aiReasoning: string;
  trafficLevel: 'LOW' | 'MODERATE' | 'HEAVY' | 'SEVERE';
  recommendedDepartureTime: string;
}

export interface CommuteInput {
  source: string;
  destination: string;
  sourceCoords?: { lat: number; lng: number };
  destCoords?: { lat: number; lng: number };
  officeArrivalTime: string; // e.g. "09:00"
  officeDepartureTime: string; // e.g. "17:30"
  preferredModes: TransportMode[];
  dailyBudgetMax: number;
  priority: 'speed' | 'cost' | 'sustainability' | 'balanced';
  allowCarpool: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  company: string;
  department: string;
  homeAddress: string;
  officeAddress: string;
  defaultOfficeHours: { start: string; end: string };
  defaultBudget: number;
  preferredModes: TransportMode[];
  vehicleDetails?: {
    makeModel?: string;
    fuelType?: 'electric' | 'hybrid' | 'petrol' | 'diesel' | 'none';
    seatsCount?: number;
  };
}

export interface CarpoolMatch {
  id: string;
  colleagueName: string;
  role: string;
  department: string;
  avatar: string;
  origin: string;
  destination: string;
  officeHours: string;
  matchPercentage: number;
  detourMinutes: number;
  pricePerTrip: number;
  co2SavedPerTripKg: number;
  verifiedEmployee: boolean;
  rating: number;
  seatsAvailable: number;
}

export interface SavedRoute {
  id: string;
  createdAt: string;
  title: string;
  source: string;
  destination: string;
  routeOption: RouteOption;
  alertEnabled: boolean;
  notes?: string;
}

export interface CommuteHistoryItem {
  id: string;
  date: string; // YYYY-MM-DD
  routeTitle: string;
  modesUsed: TransportMode[];
  durationMinutes: number;
  cost: number;
  co2SavedKg: number;
  trafficDelayMinutes: number;
  rating: number;
}

export interface TrafficAlert {
  id: string;
  location: string;
  severity: 'LOW' | 'MODERATE' | 'HEAVY' | 'CRITICAL';
  description: string;
  impactedModes: TransportMode[];
  estimatedDelayMinutes: number;
  updatedAt: string;
}

export interface WeatherInfo {
  condition: 'Sunny' | 'Partly Cloudy' | 'Rainy' | 'Thunderstorm' | 'Foggy';
  tempCelsius: number;
  impactMessage: string;
}

export interface CommuteStats {
  todayCommute?: RouteOption;
  weeklyTimeSavedHours: number;
  monthlyCostSavedDollars: number;
  carbonEmissionsReducedKg: number;
  totalTripsLogged: number;
  favoriteMode: TransportMode;
}
