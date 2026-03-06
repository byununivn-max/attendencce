import { CalendarDays } from "lucide-react";
import { useTranslation } from "../i18n/context";

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-800">
          {t('header.overview')}
        </h2>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
          <CalendarDays className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-semibold text-slate-700">
            2023-10-24
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold leading-none">Kim Admin</p>
            <p className="text-xs text-slate-500 mt-1">{t('header.role')}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
            <img
              alt="Profile avatar"
              className="w-full h-full object-cover"
              src="https://picsum.photos/seed/kimadmin/100/100"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
