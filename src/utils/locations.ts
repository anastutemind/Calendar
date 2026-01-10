/**
 * Preset locations for astronomical calculations
 * Includes major cities across India and other countries
 */

import { PresetLocation, UserLocation } from '../types';

// Default location (New Delhi, India)
export const DEFAULT_LOCATION: UserLocation = {
  name: 'New Delhi',
  latitude: 28.6139,
  longitude: 77.2090,
  timezone: 'Asia/Kolkata',
  timezoneOffset: 5.5,
};

// Preset locations organized by country
export const PRESET_LOCATIONS: PresetLocation[] = [
  // India - Major Cities
  {
    id: 'new-delhi',
    name: 'New Delhi',
    country: 'India',
    latitude: 28.6139,
    longitude: 77.2090,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    country: 'India',
    latitude: 19.0760,
    longitude: 72.8777,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    country: 'India',
    latitude: 22.5726,
    longitude: 88.3639,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'chennai',
    name: 'Chennai',
    country: 'India',
    latitude: 13.0827,
    longitude: 80.2707,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    country: 'India',
    latitude: 12.9716,
    longitude: 77.5946,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    country: 'India',
    latitude: 17.3850,
    longitude: 78.4867,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    country: 'India',
    latitude: 23.0225,
    longitude: 72.5714,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'pune',
    name: 'Pune',
    country: 'India',
    latitude: 18.5204,
    longitude: 73.8567,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    country: 'India',
    latitude: 26.9124,
    longitude: 75.7873,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    country: 'India',
    latitude: 26.8467,
    longitude: 80.9462,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    country: 'India',
    latitude: 25.3176,
    longitude: 82.9739,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'ujjain',
    name: 'Ujjain',
    country: 'India',
    latitude: 23.1765,
    longitude: 75.7885,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'patna',
    name: 'Patna',
    country: 'India',
    latitude: 25.5941,
    longitude: 85.1376,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },

  // Pakistan
  {
    id: 'karachi',
    name: 'Karachi',
    country: 'Pakistan',
    latitude: 24.8607,
    longitude: 67.0011,
    timezone: 'Asia/Karachi',
    timezoneOffset: 5,
  },
  {
    id: 'lahore',
    name: 'Lahore',
    country: 'Pakistan',
    latitude: 31.5497,
    longitude: 74.3436,
    timezone: 'Asia/Karachi',
    timezoneOffset: 5,
  },
  {
    id: 'islamabad',
    name: 'Islamabad',
    country: 'Pakistan',
    latitude: 33.6844,
    longitude: 73.0479,
    timezone: 'Asia/Karachi',
    timezoneOffset: 5,
  },

  // Bangladesh
  {
    id: 'dhaka',
    name: 'Dhaka',
    country: 'Bangladesh',
    latitude: 23.8103,
    longitude: 90.4125,
    timezone: 'Asia/Dhaka',
    timezoneOffset: 6,
  },

  // Nepal
  {
    id: 'kathmandu',
    name: 'Kathmandu',
    country: 'Nepal',
    latitude: 27.7172,
    longitude: 85.3240,
    timezone: 'Asia/Kathmandu',
    timezoneOffset: 5.75,
  },

  // Sri Lanka
  {
    id: 'colombo',
    name: 'Colombo',
    country: 'Sri Lanka',
    latitude: 6.9271,
    longitude: 79.8612,
    timezone: 'Asia/Colombo',
    timezoneOffset: 5.5,
  },

  // Middle East
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    latitude: 25.2048,
    longitude: 55.2708,
    timezone: 'Asia/Dubai',
    timezoneOffset: 4,
  },
  {
    id: 'riyadh',
    name: 'Riyadh',
    country: 'Saudi Arabia',
    latitude: 24.7136,
    longitude: 46.6753,
    timezone: 'Asia/Riyadh',
    timezoneOffset: 3,
  },
  {
    id: 'mecca',
    name: 'Mecca',
    country: 'Saudi Arabia',
    latitude: 21.4225,
    longitude: 39.8262,
    timezone: 'Asia/Riyadh',
    timezoneOffset: 3,
  },

  // Southeast Asia
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    latitude: 1.3521,
    longitude: 103.8198,
    timezone: 'Asia/Singapore',
    timezoneOffset: 8,
  },
  {
    id: 'kuala-lumpur',
    name: 'Kuala Lumpur',
    country: 'Malaysia',
    latitude: 3.1390,
    longitude: 101.6869,
    timezone: 'Asia/Kuala_Lumpur',
    timezoneOffset: 8,
  },
  {
    id: 'jakarta',
    name: 'Jakarta',
    country: 'Indonesia',
    latitude: -6.2088,
    longitude: 106.8456,
    timezone: 'Asia/Jakarta',
    timezoneOffset: 7,
  },

  // UK/Europe
  {
    id: 'london',
    name: 'London',
    country: 'UK',
    latitude: 51.5074,
    longitude: -0.1278,
    timezone: 'Europe/London',
    timezoneOffset: 0,
  },

  // North America
  {
    id: 'new-york',
    name: 'New York',
    country: 'USA',
    latitude: 40.7128,
    longitude: -74.0060,
    timezone: 'America/New_York',
    timezoneOffset: -5,
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    country: 'USA',
    latitude: 34.0522,
    longitude: -118.2437,
    timezone: 'America/Los_Angeles',
    timezoneOffset: -8,
  },
  {
    id: 'toronto',
    name: 'Toronto',
    country: 'Canada',
    latitude: 43.6532,
    longitude: -79.3832,
    timezone: 'America/Toronto',
    timezoneOffset: -5,
  },

  // Australia
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    latitude: -33.8688,
    longitude: 151.2093,
    timezone: 'Australia/Sydney',
    timezoneOffset: 11,
  },
  {
    id: 'melbourne',
    name: 'Melbourne',
    country: 'Australia',
    latitude: -37.8136,
    longitude: 144.9631,
    timezone: 'Australia/Melbourne',
    timezoneOffset: 11,
  },

  // Africa
  {
    id: 'johannesburg',
    name: 'Johannesburg',
    country: 'South Africa',
    latitude: -26.2041,
    longitude: 28.0473,
    timezone: 'Africa/Johannesburg',
    timezoneOffset: 2,
  },
  {
    id: 'nairobi',
    name: 'Nairobi',
    country: 'Kenya',
    latitude: -1.2921,
    longitude: 36.8219,
    timezone: 'Africa/Nairobi',
    timezoneOffset: 3,
  },
];

/**
 * Search locations by name
 */
export function searchLocations(query: string): PresetLocation[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];

  return PRESET_LOCATIONS.filter(
    loc => loc.name.toLowerCase().includes(lowerQuery) ||
           loc.country.toLowerCase().includes(lowerQuery)
  ).slice(0, 10); // Limit to 10 results
}

/**
 * Get location by ID
 */
export function getLocationById(id: string): PresetLocation | undefined {
  return PRESET_LOCATIONS.find(loc => loc.id === id);
}

/**
 * Create custom location
 */
export function createCustomLocation(
  name: string,
  latitude: number,
  longitude: number,
  timezoneOffset: number
): UserLocation {
  return {
    name,
    latitude,
    longitude,
    timezone: 'Custom',
    timezoneOffset,
  };
}

/**
 * Validate coordinates
 */
export function validateCoordinates(lat: number, lng: number): boolean {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

/**
 * Format coordinates for display
 */
export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`;
}
