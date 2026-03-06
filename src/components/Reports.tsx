import { BarChart3, Download, Calendar as CalendarIcon, PieChart, TrendingUp, Users } from "lucide-react";
import { useTranslation } from "../i18n/context";

export function Reports() {
  const { t } = useTranslation();

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t('reports.title')}</h2>
          <p className="text-sm text-slate-500">{t('reports.desc')}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
          <Download className="w-4 h-4" /> {t('reports.downloadPdf')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-700">{t('reports.totalEmployees')}</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">142</p>
          <p className="text-xs font-medium text-emerald-600 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> {t('reports.thisMonth', { count: 3 })}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-700">{t('reports.avgAttendance')}</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">94.2%</p>
          <p className="text-xs font-medium text-emerald-600 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> {t('reports.vsLastMonth', { count: 1.2 })}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-700">{t('reports.avgLateRate')}</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">3.8%</p>
          <p className="text-xs font-medium text-rose-600 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> {t('reports.vsLastMonth', { count: 0.5 })}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <PieChart className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-700">{t('reports.overtimeHours')}</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">124h</p>
          <p className="text-xs font-medium text-emerald-600 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> {t('reports.vsLastMonthHours', { count: 12 })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-6">{t('reports.deptAttendance')}</h3>
          <div className="space-y-4">
            {[
              { name: "Engineering", rate: 96, color: "bg-blue-500" },
              { name: "Design", rate: 92, color: "bg-purple-500" },
              { name: "Marketing", rate: 88, color: "bg-amber-500" },
              { name: "HR", rate: 98, color: "bg-emerald-500" },
              { name: "Sales", rate: 85, color: "bg-rose-500" },
            ].map((dept) => (
              <div key={dept.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-slate-700">{dept.name}</span>
                  <span className="font-bold text-slate-900">{dept.rate}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className={`${dept.color} h-2 rounded-full`} style={{ width: `${dept.rate}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-6">{t('reports.recentReports')}</h3>
          <div className="space-y-3">
            {[
              { name: "October Monthly Summary", date: "Oct 31, 2023", size: "2.4 MB" },
              { name: "Q3 Overtime Analysis", date: "Oct 15, 2023", size: "1.8 MB" },
              { name: "September Monthly Summary", date: "Sep 30, 2023", size: "2.3 MB" },
              { name: "Annual Leave Balance Report", date: "Sep 15, 2023", size: "1.1 MB" },
            ].map((report, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 text-slate-500 rounded-md">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{report.name}</p>
                    <p className="text-xs text-slate-500">{report.date} • {report.size}</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-blue-600 hover:text-blue-800">{t('reports.download')}</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
