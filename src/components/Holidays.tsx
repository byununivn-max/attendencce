import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useTranslation } from "../i18n/context";

export function Holidays() {
  const { t } = useTranslation();

  const holidays = [
    { date: "2023-01-01", name: "New Year's Day", type: "National" },
    { date: "2023-01-22", name: "Seollal (Lunar New Year)", type: "National" },
    { date: "2023-03-01", name: "Independence Movement Day", type: "National" },
    { date: "2023-05-05", name: "Children's Day", type: "National" },
    { date: "2023-06-06", name: "Memorial Day", type: "National" },
    { date: "2023-08-15", name: "Liberation Day", type: "National" },
    { date: "2023-09-28", name: "Chuseok", type: "National" },
    { date: "2023-10-03", name: "National Foundation Day", type: "National" },
    { date: "2023-10-09", name: "Hangeul Day", type: "National" },
    { date: "2023-12-25", name: "Christmas Day", type: "National" },
  ];

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t('holidays.title')}</h2>
          <p className="text-sm text-slate-500">{t('holidays.desc')}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
          <Plus className="w-4 h-4" /> {t('holidays.addHoliday')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">{t('holidays.yearHolidays', { year: 2023 })}</h3>
            <div className="flex items-center gap-2">
              <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm font-semibold text-slate-700">2023</span>
              <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-semibold">{t('holidays.date')}</th>
                  <th className="px-6 py-4 font-semibold">{t('holidays.holidayName')}</th>
                  <th className="px-6 py-4 font-semibold">{t('holidays.type')}</th>
                  <th className="px-6 py-4 font-semibold text-right">{t('holidays.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {holidays.map((holiday, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-slate-700">{holiday.date}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{holiday.name}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                        {holiday.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-sm font-medium text-blue-600 hover:text-blue-800">{t('holidays.edit')}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 h-fit">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t('holidays.upcoming')}</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-amber-200 bg-amber-50">
              <p className="text-xs font-bold text-amber-600 mb-1 uppercase tracking-wider">{t('holidays.inDays', { count: 5 })}</p>
              <p className="text-sm font-bold text-slate-900">Chuseok</p>
              <p className="text-xs text-slate-500 mt-1">Sep 28, 2023 - Sep 30, 2023</p>
            </div>
            <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
              <p className="text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">{t('holidays.nextMonth')}</p>
              <p className="text-sm font-bold text-slate-900">National Foundation Day</p>
              <p className="text-xs text-slate-500 mt-1">Oct 3, 2023</p>
            </div>
            <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
              <p className="text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">{t('holidays.nextMonth')}</p>
              <p className="text-sm font-bold text-slate-900">Hangeul Day</p>
              <p className="text-xs text-slate-500 mt-1">Oct 9, 2023</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
