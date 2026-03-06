import { Settings as SettingsIcon, Save, User, Bell, Shield, Globe } from "lucide-react";
import { cn } from "./ui/utils";
import { useTranslation } from "../i18n/context";

export function Settings() {
  const { t, language, setLanguage } = useTranslation();

  const tabs = [
    { id: "general", label: t('settings.tabs.general'), icon: SettingsIcon },
    { id: "profile", label: t('settings.tabs.profile'), icon: User },
    { id: "notifications", label: t('settings.tabs.notifications'), icon: Bell },
    { id: "security", label: t('settings.tabs.security'), icon: Shield },
    { id: "localization", label: t('settings.tabs.localization'), icon: Globe },
  ];

  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t('settings.title')}</h2>
          <p className="text-sm text-slate-500">{t('settings.desc')}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
          <Save className="w-4 h-4" /> {t('settings.saveChanges')}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-64 flex-shrink-0">
          <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
                  i === 0 
                    ? "bg-slate-100 text-slate-900" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">{t('settings.companyInfo')}</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">{t('settings.companyName')}</label>
                  <input type="text" defaultValue="Acme Corp" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">{t('settings.regNumber')}</label>
                  <input type="text" defaultValue="123-45-67890" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">{t('settings.address')}</label>
                <input type="text" defaultValue="123 Tech Boulevard, Suite 400" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">{t('settings.attendancePolicies')}</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">{t('settings.workStart')}</label>
                  <input type="time" defaultValue="09:00" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">{t('settings.workEnd')}</label>
                  <input type="time" defaultValue="18:00" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" />
                </div>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <div>
                  <p className="text-sm font-medium text-slate-900">{t('settings.autoApprove')}</p>
                  <p className="text-xs text-slate-500">{t('settings.autoApproveDesc')}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-900"></div>
                </label>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-slate-900">{t('settings.requireLocation')}</p>
                  <p className="text-xs text-slate-500">{t('settings.requireLocationDesc')}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-900"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">{t('settings.language')}</h3>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">{t('settings.languageDesc')}</label>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'en' | 'ko' | 'vi')}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 max-w-xs block"
                >
                  <option value="en">English</option>
                  <option value="ko">한국어 (Korean)</option>
                  <option value="vi">Tiếng Việt (Vietnamese)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
