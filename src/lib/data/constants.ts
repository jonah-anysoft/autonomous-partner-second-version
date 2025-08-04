// Data-related constants

export const DATA_VERSION = '1.0.0';

export const DATA_EVENTS = {
  UPDATE: 'DATA_UPDATE',
  ERROR: 'DATA_ERROR',
  SYNC: 'DATA_SYNC',
} as const;

export const CACHE_KEYS = {
  USER_DATA: 'user_data',
  SETTINGS: 'settings',
  // Add more cache keys as needed
} as const;

export const DEFAULT_STATE = {
  users: [],
  // Add more default state properties as needed
} as const;