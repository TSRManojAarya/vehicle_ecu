import React from 'react';

export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  TECHNICIAN = 'TECHNICIAN',
  CUSTOMER = 'CUSTOMER',
}

export enum VehicleStatus {
  AVAILABLE = 'Available',
  IN_USE = 'In Use',
  MAINTENANCE = 'Under Maintenance',
  RETIRED = 'Retired',
}

export enum ECUServiceType {
  REPAIR = 'Repair',
  REMAPPING = 'Remapping',
  CLONING = 'Cloning',
  DIAGNOSTICS = 'Diagnostics',
}

export enum JobStatus {
  RECEIVED = 'Received',
  DIAGNOSING = 'Diagnosing',
  IN_PROGRESS = 'In Progress',
  TESTING = 'Testing',
  COMPLETED = 'Completed',
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  plateNumber: string;
  status: VehicleStatus;
  ownerId: string;
  imageUrl?: string;
}

export interface ECUJob {
  id: string;
  vehicleId: string;
  vehicleName: string; // Denormalized for display
  serviceType: ECUServiceType;
  status: JobStatus;
  technicianId?: string;
  technicianName?: string;
  description: string;
  cost: number;
  createdAt: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
}

export interface Booking {
  id: string;
  customerId?: string;
  customerName: string;
  serviceType: string;
  date: string;
  time: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  vehicleInfo: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  token?: string;
}

export interface StatMetric {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ComponentType<any>;
  color: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  vehicleCount: number;
  lastVisit: string;
  status: 'Active' | 'Inactive';
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minLevel: number;
  price: number;
  location: string;
}