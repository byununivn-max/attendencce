import { MonitorSmartphone, Wifi, WifiOff, RefreshCw, MoreVertical } from "lucide-react";
import { useTranslation } from "../i18n/context";

export function Devices() {
  const { t } = useTranslation();

  const devices = [
    { id: "DEV-HQ-01", name: "Main Entrance Fingerprint", location: "HQ Lobby", ip: "192.168.1.101", status: "Online", lastSync: "2 mins ago" },
    { id: "DEV-HQ-02", name: "Side Door Card Reader", location: "HQ East Wing", ip: "192.168.1.102", status: "Online", lastSync: "5 mins ago" },
    { id: "DEV-BR-01", name: "Branch A Main", location: "Busan Branch", ip: "10.0.1.50", status: "Offline", lastSync: "3 hours ago" },
    { id: "DEV-BR-02", name: "Branch B Main", location: "Jeju Branch", ip: "10.0.2.50", status: "Online", lastSync: "1 min ago" },
    { id: "DEV-HQ-03", name: "Server Room Access", location: "HQ B1", ip: "192.168.1.105", status: "Online", lastSync: "10 mins ago" },
  ];

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t('devices.title')}</h2>
          <p className="text-sm text-slate-500">{t('devices.desc')}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <RefreshCw className="w-4 h-4" /> {t('devices.syncAll')}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800">
            <MonitorSmartphone className="w-4 h-4" /> {t('devices.addDevice')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <MonitorSmartphone className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">{t('devices.totalDevices')}</p>
            <p className="text-2xl font-bold text-slate-900">5</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <Wifi className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">{t('devices.online')}</p>
            <p className="text-2xl font-bold text-slate-900">4</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-lg">
            <WifiOff className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">{t('devices.offline')}</p>
            <p className="text-2xl font-bold text-slate-900">1</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">{t('devices.deviceNameId')}</th>
                <th className="px-6 py-4 font-semibold">{t('devices.location')}</th>
                <th className="px-6 py-4 font-semibold">{t('devices.ipAddress')}</th>
                <th className="px-6 py-4 font-semibold">{t('devices.status')}</th>
                <th className="px-6 py-4 font-semibold">{t('devices.lastSync')}</th>
                <th className="px-6 py-4 font-semibold text-right">{t('devices.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {devices.map((device, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 rounded-md text-slate-500">
                        <MonitorSmartphone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{device.name}</p>
                        <p className="text-xs font-mono text-slate-500 mt-0.5">{device.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{device.location}</td>
                  <td className="px-6 py-4 font-mono text-slate-600">{device.ip}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${device.status === 'Online' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                      <span className={`font-medium ${device.status === 'Online' ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {device.status === 'Online' ? t('devices.online') : t('devices.offline')}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{device.lastSync}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100">
                      <MoreVertical className="w-4 h-4" />
                    </button>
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
