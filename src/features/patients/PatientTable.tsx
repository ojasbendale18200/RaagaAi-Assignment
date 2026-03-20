import type { Patient } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';

interface PatientTableProps {
  patients: Patient[];
}

/**
 * PatientTable — list view clean data table for patients.
 */
export function PatientTable({ patients }: PatientTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200/60">
              <th className="text-left px-6 py-4 text-xs font-semibold text-surface-700/60 uppercase tracking-wider">
                Patient
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-surface-700/60 uppercase tracking-wider">
                Age
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-surface-700/60 uppercase tracking-wider">
                Condition
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-surface-700/60 uppercase tracking-wider">
                Department
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-surface-700/60 uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-surface-700/60 uppercase tracking-wider">
                Doctor
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-surface-700/60 uppercase tracking-wider">
                Last Visit
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-200/40">
            {patients.map((patient) => {
              const statusForAvatar =
                patient.status === 'critical'
                  ? 'critical'
                  : patient.status === 'active'
                    ? 'active'
                    : 'inactive';

              return (
                <tr
                  key={patient.id}
                  className="hover:bg-surface-50/50 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar
                        firstName={patient.firstName}
                        lastName={patient.lastName}
                        src={patient.avatarUrl}
                        size="sm"
                        status={statusForAvatar}
                      />
                      <div>
                        <p className="font-semibold text-sm text-surface-900">
                          {patient.firstName} {patient.lastName}
                        </p>
                        <p className="text-xs text-surface-700/50">
                          {patient.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-700">
                    {patient.age}
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-800 font-medium">
                    {patient.condition}
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-700">
                    {patient.department}
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={patient.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-700">
                    {patient.assignedDoctor}
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-700/60">
                    {new Date(patient.lastVisit).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
