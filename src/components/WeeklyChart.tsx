import { useTranslation } from "../i18n/context";

export function WeeklyChart() {
  const { t } = useTranslation();

  return (
    <div className="xl:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {t('dashboard.weeklyTrend')}
          </h3>
          <p className="text-sm text-slate-500">
            {t('dashboard.weeklyTrendDesc')}
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-slate-800"></div>
            <span className="text-xs text-slate-600">{t('dashboard.normal')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <span className="text-xs text-slate-600">{t('dashboard.late')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-400"></div>
            <span className="text-xs text-slate-600">{t('dashboard.others')}</span>
          </div>
        </div>
      </div>

      {/* Pseudo-Chart using CSS grid/bars */}
      <div className="h-[280px] w-full flex items-end justify-between gap-4 px-2">
        {/* Day 1 */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex flex-col-reverse rounded-t overflow-hidden">
            <div className="h-32 bg-slate-800"></div>
            <div className="h-4 bg-amber-400"></div>
            <div className="h-2 bg-rose-400"></div>
          </div>
          <span className="text-xs font-medium text-slate-500">10/18</span>
        </div>

        {/* Day 2 */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex flex-col-reverse rounded-t overflow-hidden">
            <div className="h-28 bg-slate-800"></div>
            <div className="h-6 bg-amber-400"></div>
            <div className="h-3 bg-rose-400"></div>
          </div>
          <span className="text-xs font-medium text-slate-500">10/19</span>
        </div>

        {/* Day 3 */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex flex-col-reverse rounded-t overflow-hidden">
            <div className="h-36 bg-slate-800"></div>
            <div className="h-2 bg-amber-400"></div>
            <div className="h-1 bg-rose-400"></div>
          </div>
          <span className="text-xs font-medium text-slate-500">10/20</span>
        </div>

        {/* Day 4 (Weekend - Shaded) */}
        <div className="flex-1 flex flex-col items-center gap-2 opacity-30">
          <div className="w-full flex flex-col-reverse rounded-t overflow-hidden">
            <div className="h-4 bg-slate-300"></div>
          </div>
          <span className="text-xs font-medium text-slate-500">10/21</span>
        </div>

        {/* Day 5 (Weekend - Shaded) */}
        <div className="flex-1 flex flex-col items-center gap-2 opacity-30">
          <div className="w-full flex flex-col-reverse rounded-t overflow-hidden">
            <div className="h-2 bg-slate-300"></div>
          </div>
          <span className="text-xs font-medium text-slate-500">10/22</span>
        </div>

        {/* Day 6 */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex flex-col-reverse rounded-t overflow-hidden">
            <div className="h-[136px] bg-slate-800"></div>
            <div className="h-5 bg-amber-400"></div>
            <div className="h-4 bg-rose-400"></div>
          </div>
          <span className="text-xs font-medium text-slate-500">10/23</span>
        </div>

        {/* Day 7 */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex flex-col-reverse rounded-t overflow-hidden">
            <div className="h-40 bg-slate-800"></div>
            <div className="h-3 bg-amber-400"></div>
            <div className="h-2 bg-rose-400"></div>
          </div>
          <span className="text-xs font-medium text-slate-800 font-bold">
            {t('dashboard.today')}
          </span>
        </div>
      </div>
    </div>
  );
}
