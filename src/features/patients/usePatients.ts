import { useEffect, useMemo } from 'react';
import { usePatientStore } from './patientStore';

/**
 * usePatients — custom hook to separate patient business logic from UI.
 * Provides filtered/sorted patients, loading state, and actions.
 */
export function usePatients() {
  const {
    patients,
    isLoading,
    searchQuery,
    viewMode,
    fetchPatients,
    toggleView,
    setViewMode,
    setSearchQuery,
  } = usePatientStore();

  // Fetch patients on mount
  useEffect(() => {
    if (patients.length === 0 && !isLoading) {
      fetchPatients();
    }
  }, [patients.length, isLoading, fetchPatients]);

  // Filter patients based on search query
  const filteredPatients = useMemo(() => {
    if (!searchQuery.trim()) return patients;

    const query = searchQuery.toLowerCase();
    return patients.filter(
      (p) =>
        p.firstName.toLowerCase().includes(query) ||
        p.lastName.toLowerCase().includes(query) ||
        p.condition.toLowerCase().includes(query) ||
        p.department.toLowerCase().includes(query) ||
        p.assignedDoctor.toLowerCase().includes(query)
    );
  }, [patients, searchQuery]);

  // Summary stats
  const stats = useMemo(
    () => ({
      total: patients.length,
      active: patients.filter((p) => p.status === 'active').length,
      critical: patients.filter((p) => p.status === 'critical').length,
      discharged: patients.filter((p) => p.status === 'discharged').length,
    }),
    [patients]
  );

  return {
    patients: filteredPatients,
    allPatients: patients,
    isLoading,
    searchQuery,
    viewMode,
    stats,
    toggleView,
    setViewMode,
    setSearchQuery,
  };
}
