import { usePatients } from './usePatients';
import { PatientCard } from './PatientCard';
import { PatientTable } from './PatientTable';
import { Button } from '../../components/ui/Button';
import {
  PatientCardSkeleton,
  PatientTableSkeleton,
} from '../../components/ui/Skeleton';

/**
 * PatientList — page component with Grid/List toggle, search, and loading skeletons.
 */
export function PatientList() {
  const {
    patients,
    isLoading,
    searchQuery,
    viewMode,
    stats,
    setViewMode,
    setSearchQuery,
  } = usePatients();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 tracking-tight">
            Patients
          </h1>
          <p className="text-sm text-surface-700/60 mt-1">
            Manage and monitor all patient records
          </p>
        </div>
        <Button
          variant="primary"
          icon={<span>➕</span>}
        >
          Add Patient
        </Button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: stats.total, color: 'bg-primary-500' },
          { label: 'Active', value: stats.active, color: 'bg-emerald-500' },
          { label: 'Critical', value: stats.critical, color: 'bg-red-500' },
          { label: 'Discharged', value: stats.discharged, color: 'bg-blue-500' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-surface-200/60 p-4 flex items-center gap-3"
          >
            <div className={`w-2 h-8 rounded-full ${stat.color}`} />
            <div>
              <p className="text-2xl font-bold text-surface-900">{stat.value}</p>
              <p className="text-xs text-surface-700/60 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-700/40 text-sm">
            🔍
          </span>
          <input
            id="patient-search"
            type="text"
            placeholder="Search patients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-surface-200/60 text-sm text-surface-800 placeholder:text-surface-700/40 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-300 transition-all duration-200"
          />
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-surface-100 rounded-xl p-1 gap-1">
          <button
            id="grid-view-btn"
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-white text-surface-900 shadow-sm'
                : 'text-surface-700/60 hover:text-surface-800'
            }`}
          >
            ▦ Grid
          </button>
          <button
            id="list-view-btn"
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              viewMode === 'list'
                ? 'bg-white text-surface-900 shadow-sm'
                : 'text-surface-700/60 hover:text-surface-800'
            }`}
          >
            ☰ List
          </button>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <PatientCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <PatientTableSkeleton />
        )
      ) : patients.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-5xl mb-4">🔍</span>
          <h3 className="text-lg font-bold text-surface-900 mb-1">
            No patients found
          </h3>
          <p className="text-sm text-surface-700/60">
            {searchQuery
              ? 'Try adjusting your search terms.'
              : 'No patients have been added yet.'}
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {patients.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : (
        <PatientTable patients={patients} />
      )}
    </div>
  );
}
