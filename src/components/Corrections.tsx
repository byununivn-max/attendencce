import { CheckCircle2, XCircle, Clock, Search, Filter } from "lucide-react";
import { useTranslation } from "../i18n/context";

export function Corrections() {
  const { t } = useTranslation();

  const requests = [
    { id: "REQ-1024", empId: "EMP002", name: "Lee Ji-eun", date: "2023-10-24", type: "Missed Punch Out", reason: "Forgot to punch out, left at 18:15", status: "Pending", time: "18:15" },
    { id: "REQ-1023", empId: "EMP004", name: "Choi Yoo-jin", date: "2023-10-24", type: "Sick Leave", reason: "Fever and cold symptoms", status: "Pending", time: "All Day" },
    { id: "REQ-1022", empId: "EMP015", name: "Kim Tae-hyung", date: "2023-10-23", type: "Late Arrival", reason: "Train delayed by 30 mins", status: "Approved", time: "09:30" },
    { id: "REQ-1021", empId: "EMP022", name: "Jeon Jung-kook", date: "2023-10-22", type: "Overtime", reason: "Project deadline push", status: "Rejected", time: "18:00 - 21:00" },
    { id: "REQ-1020", empId: "EMP008", name: "Min Yoon-gi", date: "2023-10-21", type: "Missed Punch In", reason: "Badge not working", status: "Approved", time: "08:50" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending": return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">{t('corrections.status.pending')}</span>;
      case "Approved": return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">{t('corrections.status.approved')}</span>;
      case "Rejected": return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700">{t('corrections.status.rejected')}</span>;
      default: return null;
    }
  };

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t('corrections.title')}</h2>
          <p className="text-sm text-slate-500">{t('corrections.desc')}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <Filter className="w-4 h-4" /> {t('corrections.filter')}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder={t('corrections.searchPlaceholder')}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm font-medium bg-slate-100 text-slate-900 rounded-lg">{t('corrections.filterAll')}</button>
            <button className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">{t('corrections.filterPending')}</button>
            <button className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">{t('corrections.filterApproved')}</button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">{t('corrections.reqId')}</th>
                <th className="px-6 py-4 font-semibold">{t('corrections.employee')}</th>
                <th className="px-6 py-4 font-semibold">{t('corrections.dateTime')}</th>
                <th className="px-6 py-4 font-semibold">{t('corrections.typeReason')}</th>
                <th className="px-6 py-4 font-semibold">{t('corrections.status')}</th>
                <th className="px-6 py-4 font-semibold text-right">{t('corrections.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((req, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-500 text-xs">{req.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                        {req.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{req.name}</p>
                        <p className="text-xs text-slate-500">{req.empId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-900">{req.date}</p>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">{req.time}</p>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <p className="font-medium text-slate-900">{req.type}</p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate" title={req.reason}>{req.reason}</p>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(req.status)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {req.status === "Pending" ? (
                      <div className="flex justify-end gap-2">
                        <button className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors" title={t('corrections.approve')}>
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                        <button className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors" title={t('corrections.reject')}>
                          <XCircle className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <button className="text-sm font-medium text-blue-600 hover:text-blue-800">{t('corrections.viewDetails')}</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
