export interface Stadium {
  id: string;
  name: string;
  city: string;
  country: string;
  countryCode: string;
  capacity: number;
  imageUrl: string;
  matches: string[];
  opened: number;
  description: string;
  coordinates: { lat: number; lng: number };
}
