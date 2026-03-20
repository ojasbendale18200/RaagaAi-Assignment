import { useEffect, useMemo } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { usePatientStore } from '../patients/patientStore';
import { useNotifications } from '../notifications/useNotifications';

/** Monthly admissions data */
const admissionsData = [
  { month: 'Sep', patients: 32, discharged: 18 },
  { month: 'Oct', patients: 45, discharged: 28 },
  { month: 'Nov', patients: 38, discharged: 22 },
  { month: 'Dec', patients: 52, discharged: 35 },
  { month: 'Jan', patients: 48, discharged: 30 },
  { month: 'Feb', patients: 61, discharged: 42 },
  { month: 'Mar', patients: 55, discharged: 38 },
];

/** Department distribution */
const departmentData = [
  { name: 'Cardiology', patients: 45, color: '#6366f1' },
  { name: 'Pulmonology', patients: 32, color: '#10b981' },
  { name: 'Neurology', patients: 28, color: '#f59e0b' },
  { name: 'Orthopedics', patients: 24, color: '#ef4444' },
  { name: 'Oncology', patients: 20, color: '#8b5cf6' },
  { name: 'Psychiatry', patients: 18, color: '#06b6d4' },
];

/**
 * Dashboard — analytics overview page with stat cards and Recharts.
 */
export function Dashboard() {
  const { patients, fetchPatients, isLoading } = usePatientStore();
  const { requestFCMToken, fcmToken } = useNotifications();

  useEffect(() => {
    if (patients.length === 0 && !isLoading) {
      fetchPatients();
    }
  }, [patients.length, isLoading, fetchPatients]);

  const statCards = useMemo(
    () => [
      {
        title: 'Total Patients',
        value: patients.length || 142,
        change: 12.5,
        isPositive: true,
        icon: '🩺',
        gradient: 'from-primary-500 to-primary-700',
      },
      {
        title: 'Active Cases',
        value: patients.filter((p) => p.status === 'active').length || 89,
        change: 8.2,
        isPositive: true,
        icon: '💚',
        gradient: 'from-emerald-500 to-emerald-700',
      },
      {
        title: 'Critical',
        value: patients.filter((p) => p.status === 'critical').length || 7,
        change: -3.1,
        isPositive: false,
        icon: '🚨',
        gradient: 'from-red-500 to-red-700',
      },
      {
        title: 'Appointments Today',
        value: 24,
        change: 5.0,
        isPositive: true,
        icon: '📅',
        gradient: 'from-amber-500 to-amber-700',
      },
    ],
    [patients]
  );

  const recentPatients = patients.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-surface-700/60 mt-1">
            Welcome back! Here's your healthcare overview.
          </p>
        </div>
        <button
          onClick={requestFCMToken}
          disabled={!!fcmToken}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm border cursor-pointer ${
            fcmToken
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 cursor-default'
              : 'bg-primary-100/50 hover:bg-primary-100 text-primary-700 border-primary-200/50'
          }`}
        >
          <span>{fcmToken ? '✅' : '🔔'}</span> 
          {fcmToken ? 'Push Enabled (See Console)' : 'Enable Push Notifications'}
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-surface-700/60">
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-surface-900 mt-1">
                  {stat.value}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <span
                    className={`text-xs font-bold ${
                      stat.isPositive ? 'text-emerald-600' : 'text-red-600'
                    }`}
                  >
                    {stat.isPositive ? '↑' : '↓'} {Math.abs(stat.change)}%
                  </span>
                  <span className="text-xs text-surface-700/40">vs last month</span>
                </div>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-xl shadow-lg`}
              >
                {stat.icon}
              </div>
            </div>
            {/* Decorative gradient bar */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient}`}
            />
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Area Chart — Patient Admissions */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-surface-900">
                Patient Admissions
              </h2>
              <p className="text-xs text-surface-700/50 mt-0.5">
                Monthly patient admission & discharge trends
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={admissionsData}>
              <defs>
                <linearGradient id="admissionGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="dischargeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  fontSize: '13px',
                }}
              />
              <Area
                type="monotone"
                dataKey="patients"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#admissionGradient)"
                name="Admissions"
              />
              <Area
                type="monotone"
                dataKey="discharged"
                stroke="#10b981"
                strokeWidth={2.5}
                fill="url(#dischargeGradient)"
                name="Discharged"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Bar Chart — Department Distribution */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-surface-900">
                Department Distribution
              </h2>
              <p className="text-xs text-surface-700/50 mt-0.5">
                Patient count by department
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={departmentData} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fontSize: 12, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
                width={100}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  fontSize: '13px',
                }}
              />
              <Bar
                dataKey="patients"
                fill="#6366f1"
                radius={[0, 8, 8, 0]}
                name="Patients"
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Patients */}
      <Card>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-surface-900">
              Recent Patients
            </h2>
            <p className="text-xs text-surface-700/50 mt-0.5">
              Latest patient activities
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {recentPatients.length === 0
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-surface-50"
                >
                  <div className="w-10 h-10 rounded-full skeleton-shimmer" />
                  <div className="flex-1 space-y-2">
                    <div className="w-32 h-3 skeleton-shimmer rounded" />
                    <div className="w-24 h-2 skeleton-shimmer rounded" />
                  </div>
                </div>
              ))
            : recentPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Avatar
                      firstName={patient.firstName}
                      lastName={patient.lastName}
                      src={patient.avatarUrl}
                      size="md"
                    />
                    <div>
                      <p className="text-sm font-semibold text-surface-900">
                        {patient.firstName} {patient.lastName}
                      </p>
                      <p className="text-xs text-surface-700/50">
                        {patient.condition} · {patient.department}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge status={patient.status} />
                    <span className="text-xs text-surface-700/40 hidden sm:inline">
                      {new Date(patient.lastVisit).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              ))}
        </div>
      </Card>
    </div>
  );
}
