/**
 * Core TypeScript interfaces for the Healthcare SaaS application.
 * All shared types are defined here for consistency across features.
 */

/** Represents a patient in the system */
export interface Patient {
  /** Unique identifier for the patient */
  id: string;
  /** Patient's first name */
  firstName: string;
  /** Patient's last name */
  lastName: string;
  /** Patient's email address */
  email: string;
  /** Patient's age */
  age: number;
  /** Patient's gender */
  gender: 'Male' | 'Female' | 'Other';
  /** Primary medical condition */
  condition: string;
  /** Current patient status */
  status: PatientStatus;
  /** Date of last visit (ISO string) */
  lastVisit: string;
  /** Assigned doctor's name */
  assignedDoctor: string;
  /** Patient's phone number */
  phone: string;
  /** URL to patient's avatar image */
  avatarUrl?: string;
  /** Department the patient belongs to */
  department: string;
  /** Priority level */
  priority: 'low' | 'medium' | 'high' | 'critical';
}

/** Patient status enum */
export type PatientStatus = 'active' | 'inactive' | 'critical' | 'discharged' | 'pending';

/** Authenticated user from Firebase */
export interface AppUser {
  /** Firebase UID */
  uid: string;
  /** User's display name */
  displayName: string | null;
  /** User's email */
  email: string | null;
  /** User's photo URL */
  photoURL: string | null;
}

/** In-app notification */
export interface AppNotification {
  /** Unique notification ID */
  id: string;
  /** Notification title */
  title: string;
  /** Notification body message */
  message: string;
  /** Notification type */
  type: 'info' | 'success' | 'warning' | 'error';
  /** Whether the notification has been read */
  read: boolean;
  /** Timestamp (ISO string) */
  timestamp: string;
}

/** Analytics data point for charts */
export interface AnalyticsDataPoint {
  /** Label (e.g., month name, department name) */
  label: string;
  /** Numeric value */
  value: number;
  /** Optional secondary value */
  secondaryValue?: number;
}

/** Dashboard stat card data */
export interface StatCard {
  /** Stat title */
  title: string;
  /** Stat value */
  value: number | string;
  /** Change percentage */
  change: number;
  /** Whether the change is positive */
  isPositive: boolean;
  /** Icon identifier */
  icon: string;
  /** Accent color class */
  color: string;
}

/** View mode for patient list */
export type ViewMode = 'grid' | 'list';
