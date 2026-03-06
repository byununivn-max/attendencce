import { Search, Filter, Download, MoreHorizontal } from "lucide-react";
import { useTranslation } from "../i18n/context";

export function Attendance() {
  const { t } = useTranslation();

  const records = [
    { id: "EMP001", name: "Kim Min-su", dept: "Engineering", date: "2023-10-24", checkIn: "08:55", checkOut: "18:05", status: "Normal" },
    { id: "EMP002", name: "Lee Ji-eun", dept: "Design", date: "2023-10-24", checkIn: "09:15", checkOut: "--:--", status: "Late" },
    { id: "EMP003", name: "Park Seo-joon", dept: "Marketing", date: "2023-10-24", checkIn: "08:50", checkOut: "18:00", status: "Normal" },
    { id: "EMP004", name: "Choi Yoo-jin", dept: "HR", date: "2023-10-24", checkIn: "--:--", checkOut: "--:--", status: "Absent" },
    { id: "EMP005", name: "Jung Ho-seok", dept: "Engineering", date: "2023-10-24", checkIn: "09:02", checkOut: "18:30", status: "Normal" },
    { id: "EMP006", name: "Kang Seul-gi", dept: "Design", date: "2023-10-24", checkIn: "08:45", checkOut: "--:--", status: "Normal" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal": return "bg-emerald-100 text-emerald-700";
      case "Late": return "bg-amber-100 text-amber-700";
      case "Absent": return "bg-rose-100 text-rose-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "Normal": return t('dashboard.normal');
      case "Late": return t('dashboard.late');
      case "Absent": return t('dashboard.absent');
      default: return status;
    }
  };

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t('attendance.title')}</h2>
          <p className="text-sm text-slate-500">{t('attendance.desc')}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <Filter className="w-4 h-4" /> {t('attendance.filter')}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <Download className="w-4 h-4" /> {t('attendance.export')}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder={t('attendance.searchPlaceholder')}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">{t('attendance.employee')}</th>
                <th className="px-6 py-4 font-semibold">{t('attendance.department')}</th>
                <th className="px-6 py-4 font-semibold">{t('attendance.date')}</th>
                <th className="px-6 py-4 font-semibold">{t('attendance.checkIn')}</th>
                <th className="px-6 py-4 font-semibold">{t('attendance.checkOut')}</th>
                <th className="px-6 py-4 font-semibold">{t('attendance.status')}</th>
                <th className="px-6 py-4 font-semibold text-right">{t('attendance.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((record, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                        {record.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{record.name}</p>
                        <p className="text-xs text-slate-500">{record.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{record.dept}</td>
                  <td className="px-6 py-4 text-slate-600">{record.date}</td>
                  <td className="px-6 py-4 font-mono text-slate-700">{record.checkIn}</td>
                  <td className="px-6 py-4 font-mono text-slate-700">{record.checkOut}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                      {getStatusLabel(record.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
          <span>{t('attendance.showing', { start: 1, end: 6, total: 124 })}</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50" disabled>{t('attendance.prev')}</button>
            <button className="px-3 py-1 bg-slate-900 text-white rounded">1</button>
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">2</button>
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">3</button>
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">{t('attendance.next')}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
