import type { Patient } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';

interface PatientCardProps {
  patient: Patient;
}

const priorityColors: Record<string, string> = {
  low: 'text-emerald-600',
  medium: 'text-amber-600',
  high: 'text-orange-600',
  critical: 'text-red-600',
};

/**
 * PatientCard — grid view card for a single patient.
 */
export function PatientCard({ patient }: PatientCardProps) {
  const statusForAvatar =
    patient.status === 'critical'
      ? 'critical'
      : patient.status === 'active'
        ? 'active'
        : 'inactive';

  return (
    <Card hoverable className="animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar
            firstName={patient.firstName}
            lastName={patient.lastName}
            src={patient.avatarUrl}
            size="lg"
            status={statusForAvatar}
          />
          <div>
            <h3 className="font-bold text-surface-900 text-sm">
              {patient.firstName} {patient.lastName}
            </h3>
            <p className="text-xs text-surface-700/60">
              {patient.gender} · {patient.age} yrs
            </p>
          </div>
        </div>
        <Badge status={patient.status} />
      </div>

      {/* Details */}
      <div className="space-y-2.5 mb-4">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-surface-700/40">🩺</span>
          <span className="text-surface-700 font-medium">{patient.condition}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-surface-700/40">🏥</span>
          <span className="text-surface-700">{patient.department}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-surface-700/40">👨‍⚕️</span>
          <span className="text-surface-700">{patient.assignedDoctor}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-surface-200/60">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-surface-700/40 uppercase font-semibold tracking-wider">
            Priority
          </span>
          <span
            className={`text-xs font-bold capitalize ${priorityColors[patient.priority]}`}
          >
            {patient.priority}
          </span>
        </div>
        <span className="text-xs text-surface-700/50">
          Last visit: {new Date(patient.lastVisit).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
      </div>
    </Card>
  );
}
