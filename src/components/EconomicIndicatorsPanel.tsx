import { useState } from 'react';
import { BarChart3, Fuel, TrendingDown, TrendingUp } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import {
  BOURSE_EQUITIES,
  ChartTimeframe,
  ECONOMIC_INDICATORS,
  IndicatorId,
} from '../data/economicIndicators';
import { LanguageCode, SiteOverrides } from '../types/news';

interface EconomicIndicatorsPanelProps {
  language: LanguageCode;
  overrides?: SiteOverrides['economicOverrides'];
}

export function EconomicIndicatorsPanel({
  language,
  overrides,
}: EconomicIndicatorsPanelProps) {
  const t = UI_TRANSLATIONS[language];
  const [selectedId, setSelectedId] = useState<IndicatorId>('sahara_blend');
  const [timeframe, setTimeframe] = useState<ChartTimeframe>('1M');
  const [activeTab, setActiveTab] = useState<'chart' | 'bourse'>('chart');

  const mergedIndicators = ECONOMIC_INDICATORS.map((item) => {
    const ov = overrides?.[item.id];
    if (!ov) return item;
    return {
      ...item,
      valueDisplay: ov.valueDisplay || item.valueDisplay,
      changeDisplay: ov.changeDisplay || item.changeDisplay,
      isPositive: typeof ov.isPositive === 'boolean' ? ov.isPositive : item.isPositive,
      isNeutral: false,
    };
  });

  const selectedIndicator =
    mergedIndicators.find((item) => item.id === selectedId) ||
    mergedIndicators[0];

  const points = selectedIndicator.series[timeframe];
  const values = points.map((p) => p.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = maxVal - minVal || 1;

  const svgWidth = 520;
  const svgHeight = 160;
  const padX = 24;
  const padY = 20;

  const coords = points.map((pt, idx) => {
    const x =
      padX +
      (idx / Math.max(points.length - 1, 1)) * (svgWidth - padX * 2);
    const y =
      svgHeight -
      padY -
      ((pt.value - minVal) / range) * (svgHeight - padY * 2);
    return { x, y, label: pt.label, value: pt.value };
  });

  const polylineStr = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPathStr =
    coords.length > 0
      ? `M ${coords[0].x},${svgHeight - padY} L ${coords
          .map((c) => `${c.x},${c.y}`)
          .join(' L ')} L ${coords[coords.length - 1].x},${
          svgHeight - padY
        } Z`
      : '';

  const gasolineItem = mergedIndicators.find((i) => i.id === 'gasoline');
  const dieselItem = mergedIndicators.find((i) => i.id === 'diesel');

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-700 dark:text-sky-400" />
            <span>{t.econTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.econSubtitle}
          </p>
        </div>

        <span className="text-[11px] font-semibold px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          {t.econUpdatedTag}
        </span>
      </div>

      {/* Indicators Selector Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-5">
        {mergedIndicators.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id);
                setActiveTab(item.id === 'bourse_algiers' ? 'bourse' : 'chart');
              }}
              className={`p-3 border text-start transition-colors cursor-pointer ${
                active
                  ? 'border-blue-700 dark:border-sky-400 bg-blue-50/70 dark:bg-sky-950/50'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 hover:border-slate-400'
              }`}
            >
              <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300 truncate">
                {item.shortNames[language]}
              </div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">
                {item.valueDisplay}
              </div>
              <div
                className={`text-[11px] font-bold inline-flex items-center gap-0.5 mt-0.5 ${
                  item.isNeutral
                    ? 'text-slate-500'
                    : item.isPositive
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                }`}
              >
                {!item.isNeutral &&
                  (item.isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  ))}
                <span>{item.changeDisplay}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mode Tabs + Timeframes */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="inline-flex border border-slate-200 dark:border-slate-700 divide-x divide-slate-200 dark:divide-slate-700 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('chart')}
            className={`px-3 py-1.5 cursor-pointer ${
              activeTab === 'chart'
                ? 'bg-blue-700 text-white'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            {t.econTrendTab}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bourse')}
            className={`px-3 py-1.5 cursor-pointer ${
              activeTab === 'bourse'
                ? 'bg-blue-700 text-white'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            {t.econBourseTab}
          </button>
        </div>

        {activeTab === 'chart' && (
          <div className="inline-flex border border-slate-200 dark:border-slate-700 divide-x divide-slate-200 dark:divide-slate-700 text-xs font-semibold">
            {(
              [
                { id: '1W', label: t.econWeek },
                { id: '1M', label: t.econMonth },
                { id: '1Y', label: t.econYear },
              ] as const
            ).map((tf) => (
              <button
                key={tf.id}
                type="button"
                onClick={() => setTimeframe(tf.id)}
                className={`px-2.5 py-1 cursor-pointer ${
                  timeframe === tf.id
                    ? 'bg-slate-900 dark:bg-sky-500 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Display Area */}
      {activeTab === 'chart' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
          <div className="lg:col-span-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {selectedIndicator.names[language]}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {selectedIndicator.units[language]} ·{' '}
                  {selectedIndicator.sourceNotes[language]}
                </p>
              </div>
              <span className="text-lg font-extrabold text-blue-800 dark:text-sky-400">
                {selectedIndicator.valueDisplay}
              </span>
            </div>

            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-40 overflow-visible"
              role="img"
              aria-label={selectedIndicator.names[language]}
            >
              <defs>
                <linearGradient id="madarEconGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path d={areaPathStr} fill="url(#madarEconGrad)" />
              <polyline
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.5"
                points={polylineStr}
              />
              {coords.map((c) => (
                <g key={c.label}>
                  <circle cx={c.x} cy={c.y} r="3.5" fill="#0369a1" />
                  <text
                    x={c.x}
                    y={svgHeight - 4}
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px]"
                  >
                    {c.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-blue-800 dark:text-sky-400 font-bold text-sm">
              <Fuel className="w-4 h-4" />
              <span>{t.econFuelTitle}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.econFuelSubtitle}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
              <div className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">
                  {gasolineItem?.shortNames[language]}
                </div>
                <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                  {gasolineItem?.valueDisplay || '45.62 DZD'}
                </div>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">
                  {dieselItem?.shortNames[language]}
                </div>
                <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                  {dieselItem?.valueDisplay || '29.01 DZD'}
                </div>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t.econFuelSource}
            </p>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800">
          <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white">
            {t.econBourseTitle}
          </div>
          <table className="w-full text-xs text-start">
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {BOURSE_EQUITIES.map((eq) => (
                <tr
                  key={eq.ticker}
                  className="hover:bg-slate-50 dark:hover:bg-slate-950/60"
                >
                  <td className="px-4 py-2.5 font-bold text-blue-800 dark:text-sky-400">
                    {eq.ticker}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-slate-800 dark:text-slate-200">
                    {eq.names[language]}
                  </td>
                  <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-white">
                    {eq.priceDzd.toLocaleString()} DZD
                  </td>
                  <td className="px-4 py-2.5 font-bold text-emerald-600 dark:text-emerald-400">
                    {eq.changePct}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
