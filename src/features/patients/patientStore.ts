import { create } from 'zustand';
import type { Patient, ViewMode } from '../../types';

/**
 * Mock patient data for the demo.
 */
const MOCK_PATIENTS: Patient[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    age: 34,
    gender: 'Female',
    condition: 'Type 2 Diabetes',
    status: 'active',
    lastVisit: '2026-03-15',
    assignedDoctor: 'Dr. Emily Chen',
    phone: '+1 (555) 123-4567',
    department: 'Endocrinology',
    priority: 'medium',
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Roberts',
    email: 'michael.roberts@email.com',
    age: 58,
    gender: 'Male',
    condition: 'Coronary Artery Disease',
    status: 'critical',
    lastVisit: '2026-03-18',
    assignedDoctor: 'Dr. James Wilson',
    phone: '+1 (555) 234-5678',
    department: 'Cardiology',
    priority: 'critical',
  },
  {
    id: '3',
    firstName: 'Priya',
    lastName: 'Patel',
    email: 'priya.patel@email.com',
    age: 29,
    gender: 'Female',
    condition: 'Asthma',
    status: 'active',
    lastVisit: '2026-03-10',
    assignedDoctor: 'Dr. Lisa Park',
    phone: '+1 (555) 345-6789',
    department: 'Pulmonology',
    priority: 'low',
  },
  {
    id: '4',
    firstName: 'James',
    lastName: 'Thompson',
    email: 'james.thompson@email.com',
    age: 72,
    gender: 'Male',
    condition: 'Chronic Kidney Disease',
    status: 'active',
    lastVisit: '2026-03-12',
    assignedDoctor: 'Dr. Ahmed Hassan',
    phone: '+1 (555) 456-7890',
    department: 'Nephrology',
    priority: 'high',
  },
  {
    id: '5',
    firstName: 'Elena',
    lastName: 'Martinez',
    email: 'elena.martinez@email.com',
    age: 45,
    gender: 'Female',
    condition: 'Rheumatoid Arthritis',
    status: 'inactive',
    lastVisit: '2026-02-28',
    assignedDoctor: 'Dr. Emily Chen',
    phone: '+1 (555) 567-8901',
    department: 'Rheumatology',
    priority: 'low',
  },
  {
    id: '6',
    firstName: 'David',
    lastName: 'Kim',
    email: 'david.kim@email.com',
    age: 41,
    gender: 'Male',
    condition: 'Hypertension',
    status: 'active',
    lastVisit: '2026-03-17',
    assignedDoctor: 'Dr. James Wilson',
    phone: '+1 (555) 678-9012',
    department: 'Cardiology',
    priority: 'medium',
  },
  {
    id: '7',
    firstName: 'Amanda',
    lastName: 'Foster',
    email: 'amanda.foster@email.com',
    age: 63,
    gender: 'Female',
    condition: 'COPD',
    status: 'critical',
    lastVisit: '2026-03-19',
    assignedDoctor: 'Dr. Lisa Park',
    phone: '+1 (555) 789-0123',
    department: 'Pulmonology',
    priority: 'critical',
  },
  {
    id: '8',
    firstName: 'Robert',
    lastName: 'Chen',
    email: 'robert.chen@email.com',
    age: 55,
    gender: 'Male',
    condition: 'Liver Cirrhosis',
    status: 'active',
    lastVisit: '2026-03-14',
    assignedDoctor: 'Dr. Ahmed Hassan',
    phone: '+1 (555) 890-1234',
    department: 'Gastroenterology',
    priority: 'high',
  },
  {
    id: '9',
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@email.com',
    age: 38,
    gender: 'Female',
    condition: 'Migraine',
    status: 'discharged',
    lastVisit: '2026-03-05',
    assignedDoctor: 'Dr. Emily Chen',
    phone: '+1 (555) 901-2345',
    department: 'Neurology',
    priority: 'low',
  },
  {
    id: '10',
    firstName: 'William',
    lastName: 'Davis',
    email: 'william.davis@email.com',
    age: 67,
    gender: 'Male',
    condition: 'Prostate Cancer',
    status: 'active',
    lastVisit: '2026-03-16',
    assignedDoctor: 'Dr. James Wilson',
    phone: '+1 (555) 012-3456',
    department: 'Oncology',
    priority: 'critical',
  },
  {
    id: '11',
    firstName: 'Jessica',
    lastName: 'Lee',
    email: 'jessica.lee@email.com',
    age: 26,
    gender: 'Female',
    condition: 'Anxiety Disorder',
    status: 'active',
    lastVisit: '2026-03-13',
    assignedDoctor: 'Dr. Lisa Park',
    phone: '+1 (555) 111-2222',
    department: 'Psychiatry',
    priority: 'medium',
  },
  {
    id: '12',
    firstName: 'Thomas',
    lastName: 'Wright',
    email: 'thomas.wright@email.com',
    age: 49,
    gender: 'Male',
    condition: 'Herniated Disc',
    status: 'pending',
    lastVisit: '2026-03-11',
    assignedDoctor: 'Dr. Ahmed Hassan',
    phone: '+1 (555) 333-4444',
    department: 'Orthopedics',
    priority: 'medium',
  },
];

/**
 * Patient store state interface
 */
interface PatientState {
  patients: Patient[];
  isLoading: boolean;
  searchQuery: string;
  viewMode: ViewMode;
  fetchPatients: () => void;
  addPatient: (patient: Patient) => void;
  toggleView: () => void;
  setViewMode: (mode: ViewMode) => void;
  setSearchQuery: (query: string) => void;
}

/**
 * Zustand store for patient data and UI state.
 */
export const usePatientStore = create<PatientState>((set) => ({
  patients: [],
  isLoading: false,
  searchQuery: '',
  viewMode: 'grid',

  fetchPatients: () => {
    set({ isLoading: true });
    // Simulate API call with delay
    setTimeout(() => {
      set({ patients: MOCK_PATIENTS, isLoading: false });
    }, 1200);
  },

  addPatient: (patient) =>
    set((state) => ({ patients: [patient, ...state.patients] })),

  toggleView: () =>
    set((state) => ({
      viewMode: state.viewMode === 'grid' ? 'list' : 'grid',
    })),

  setViewMode: (mode) => set({ viewMode: mode }),

  setSearchQuery: (query) => set({ searchQuery: query }),
}));
