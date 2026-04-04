import Dexie, { type EntityTable } from 'dexie';
import type { ParcelFeature } from '../utils/geojson';

export interface Field {
  id?: number;
  name: string;
  areaSqMeters: number;
  geojson: ParcelFeature;
  createdAt: string;
  status: 'Good' | 'Need Water' | 'Action Required';
}

export interface Crop {
  id?: number;
  fieldId: number;
  name: string; // e.g. "Tomatoes"
  plantingDate: string;
  estimatedHarvestTimeMonths: number;
  expenses: number;
}

export interface Task {
  id?: number;
  fieldId?: number;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
}

const db = new Dexie('GrowmoreDatabase') as Dexie & {
  fields: EntityTable<Field, 'id'>;
  crops: EntityTable<Crop, 'id'>;
  tasks: EntityTable<Task, 'id'>;
};

// Schema declaration:
db.version(1).stores({
  fields: '++id, name, createdAt', // primary key and indexed props
  crops: '++id, fieldId, name',
  tasks: '++id, fieldId, dueDate, completed'
});

export { db };
