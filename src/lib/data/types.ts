// Define your data types here

export interface BaseData {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

// Example data types - modify according to your needs
export interface User extends BaseData {
  name: string;
  email: string;
}

export interface DataState {
  users: User[];
  // Add more state properties as needed
}

export type DataUpdateCallback = (state: DataState) => void;