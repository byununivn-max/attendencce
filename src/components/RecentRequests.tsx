import { useTranslation } from "../i18n/context";

export function RecentRequests() {
  const { t } = useTranslation();

  const requests = [
    {
      id: "TH",
      name: "Tran Hai",
      detail: "10/23 Morning Punch",
      status: t('dashboard.pending'),
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: "JY",
      name: "Jeong Ye-won",
      detail: "10/23 Outbound",
      status: t('dashboard.pending'),
      color: "bg-purple-100 text-purple-700",
    },
    {
      id: "LM",
      name: "Lee Min-ho",
      detail: "10/22 Overtime",
      status: t('dashboard.pending'),
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-bold text-slate-900">
          {t('dashboard.recentRequests')}
        </h3>
        <p className="text-sm text-slate-500">{t('dashboard.recentRequestsDesc')}</p>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-left border-b border-slate-100">
            <tr>
              <th className="px-4 py-3 font-semibold">{t('dashboard.user')}</th>
              <th className="px-4 py-3 font-semibold text-right">
                {t('dashboard.status')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {requests.map((req, index) => (
              <tr key={index}>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] ${req.color}`}
                    >
                      {req.id}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 leading-none">
                        {req.name}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        {req.detail}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-right">
                  <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-md text-[10px] font-bold">
                    {req.status}
                  </span>
                </td>
              </tr>
            ))}
            <tr>
              <td className="px-4 py-4 text-center" colSpan={2}>
                <a
                  href="#"
                  className="text-xs font-semibold text-slate-800 hover:underline"
                >
                  {t('dashboard.viewAllRequests', { count: 12 })}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
