/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Driver {
  steamId: string;
  username: string;
  truckersmpId?: string;
  avatarUrl?: string;
  status: 'idle' | 'driving' | 'offline';
  currentCity?: string;
  targetCity?: string;
  truckModel?: string;
}

export interface JobLog {
  id: string;
  driverName: string;
  steamId: string;
  sourceCity: string;
  targetCity: string;
  sourceCompany: string;
  targetCompany: string;
  cargo: string;
  cargoWeight: number; // in tons
  income: number; // in EUR
  fuelConsumed: number; // in Liters
  damage: number; // percentage
  distance: number; // in km
  truckModel: string;
  completedAt: string;
  status: 'started' | 'delivered' | 'cancelled';
}

export interface DriverApplication {
  id: string;
  username: string;
  discordId: string;
  truckersmpUrl: string;
  age: number;
  hours: number;
  about: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
  role: 'driver' | 'dispatcher' | 'assistant';
}
