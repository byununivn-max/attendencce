import {
  LayoutDashboard,
  CalendarDays,
  BarChart3,
  FileEdit,
  CalendarOff,
  MonitorSmartphone,
  Settings,
  ClipboardCheck,
} from "lucide-react";
import { cn } from "./ui/utils";
import { useTranslation } from "../i18n/context";

const navItems = [
  { id: "dashboard", icon: LayoutDashboard, key: "nav.dashboard" },
  { id: "attendance", icon: CalendarDays, key: "nav.attendance" },
  { id: "reports", icon: BarChart3, key: "nav.reports" },
  { id: "corrections", icon: FileEdit, key: "nav.corrections" },
  { id: "holidays", icon: CalendarOff, key: "nav.holidays" },
  { id: "devices", icon: MonitorSmartphone, key: "nav.devices" },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { t } = useTranslation();

  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-2 mb-1">
          <div className="bg-slate-900 text-white p-1 rounded">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            {t('app.title')}
          </h1>
        </div>
        <p className="text-xs text-slate-500 font-medium">{t('app.subtitle')}</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors text-left",
              activeTab === item.id
                ? "bg-slate-100 text-slate-900"
                : "text-slate-600 hover:bg-slate-50"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm">{t(item.key)}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={() => setActiveTab("settings")}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left",
            activeTab === "settings"
              ? "bg-slate-100 text-slate-900 font-medium"
              : "text-slate-600 hover:bg-slate-50"
          )}
        >
          <Settings className="w-5 h-5" />
          <span className="text-sm">{t('nav.settings')}</span>
        </button>
      </div>
    </aside>
  );
}
