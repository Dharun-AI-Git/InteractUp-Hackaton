export type CityDot = {
  name: string;
  lat: number;
  lon: number;
  /** relative weight of the marker */
  weight: number;
  intl?: boolean;
};

/** Approximate coordinates — used only to place dots on the 3D globe. */
export const cities: CityDot[] = [
  { name: "New Delhi", lat: 28.61, lon: 77.21, weight: 1.0 },
  { name: "Mumbai", lat: 19.08, lon: 72.88, weight: 0.9 },
  { name: "Bengaluru", lat: 12.97, lon: 77.59, weight: 0.9 },
  { name: "Chennai", lat: 13.08, lon: 80.27, weight: 0.8 },
  { name: "Kolkata", lat: 22.57, lon: 88.36, weight: 0.8 },
  { name: "Pune", lat: 18.52, lon: 73.86, weight: 0.7 },
  { name: "Hyderabad", lat: 17.39, lon: 78.49, weight: 0.7 },
  { name: "Ahmedabad", lat: 23.02, lon: 72.57, weight: 0.6 },
  { name: "Jaipur", lat: 26.91, lon: 75.79, weight: 0.6 },
  { name: "Lucknow", lat: 26.85, lon: 80.95, weight: 0.5 },
  { name: "Kochi", lat: 9.93, lon: 76.27, weight: 0.5 },
  { name: "Guwahati", lat: 26.14, lon: 91.74, weight: 0.4 },
  { name: "Chandigarh", lat: 30.73, lon: 76.78, weight: 0.5 },
  { name: "Bhopal", lat: 23.26, lon: 77.41, weight: 0.4 },
  { name: "Patna", lat: 25.59, lon: 85.14, weight: 0.4 },
  { name: "Indore", lat: 22.72, lon: 75.86, weight: 0.4 },
  { name: "Dubai", lat: 25.2, lon: 55.27, weight: 0.45, intl: true },
  { name: "Singapore", lat: 1.35, lon: 103.82, weight: 0.45, intl: true },
  { name: "London", lat: 51.51, lon: -0.13, weight: 0.4, intl: true },
  { name: "Toronto", lat: 43.65, lon: -79.38, weight: 0.4, intl: true },
  { name: "New York", lat: 40.71, lon: -74.01, weight: 0.4, intl: true },
  { name: "Sydney", lat: -33.87, lon: 151.21, weight: 0.4, intl: true },
];
