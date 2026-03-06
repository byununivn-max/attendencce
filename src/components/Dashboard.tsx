import {
  BellRing,
  CheckCircle2,
  Clock,
  Ban,
  AlertCircle,
} from "lucide-react";
import { WeeklyChart } from "./WeeklyChart";
import { RecentRequests } from "./RecentRequests";
import { useTranslation } from "../i18n/context";

export function Dashboard() {
  const { t } = useTranslation();

  return (
    <div className="p-8 space-y-8 max-w-[1400px] mx-auto w-full">
      {/* Alert Notification */}
      <div className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
            <BellRing className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-amber-900">
              {t('dashboard.pendingCorrections')}
            </p>
            <p className="text-xs text-amber-700">
              {t('dashboard.pendingCorrectionsDesc', { count: 12 })}
            </p>
          </div>
        </div>
        <button className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors">
          {t('dashboard.reviewNow')}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Normal */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {t('dashboard.normal')}
            </span>
            <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{t('dashboard.people', { count: 124 })}</span>
            <span className="text-xs font-medium text-emerald-600">
              {t('dashboard.vsYesterday', { count: 2 })}
            </span>
          </div>
        </div>

        {/* Late */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {t('dashboard.late')}
            </span>
            <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{t('dashboard.people', { count: 5 })}</span>
            <span className="text-xs font-medium text-amber-600">
              {t('dashboard.fromAvg', { count: 1 })}
            </span>
          </div>
        </div>

        {/* Absent */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {t('dashboard.absent')}
            </span>
            <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
              <Ban className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{t('dashboard.people', { count: 2 })}</span>
            <span className="text-xs font-medium text-rose-600">
              {t('dashboard.vsLastWeek', { count: 1 })}
            </span>
          </div>
        </div>

        {/* Missed */}
        <div className="bg-white p-6 rounded-xl border border-dashed border-rose-300 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {t('dashboard.missed')}
            </span>
            <div className="p-1.5 bg-slate-50 text-slate-600 rounded-lg">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-rose-600">{t('dashboard.people', { count: 3 })}</span>
            <span className="text-xs font-medium text-slate-500">
              {t('dashboard.requiresCorrection')}
            </span>
          </div>
        </div>
      </div>

      {/* Main Chart & Recent Table Container */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <WeeklyChart />
        <RecentRequests />
      </div>
    </div>
  );
}
