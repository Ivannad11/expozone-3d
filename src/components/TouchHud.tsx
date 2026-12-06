import {
  ChevronDown,
  ChevronUp,
  Eye,
  Info,
  Layers,
  Orbit,
  Sun,
} from 'lucide-react';
import { Lang, LightingMode, ZONE_SPECS, ZoneId } from '../data/standData';

interface TouchHudProps {
  activeZone: ZoneId;
  lang: Lang;
  lightingMode: LightingMode;
  autoOrbit: boolean;
  utilityCutaway: boolean;
  zoneOverlay: boolean;
  dockCollapsed: boolean;
  onSelectZone: (zone: ZoneId) => void;
  onToggleLang: () => void;
  onChangeLighting: (mode: LightingMode) => void;
  onToggleAutoOrbit: () => void;
  onToggleUtilityCutaway: () => void;
  onToggleZoneOverlay: () => void;
  onToggleDock: () => void;
  onOpenDetails: () => void;
}

const ZONE_ORDER: ZoneId[] = [
  'overview',
  'taif_group',
  'taif_nk',
  'refinery_model',
  'tgc_16',
  'chp3_model',
  'taif_azs',
  'utility_room',
];

export function TouchHud({
  activeZone,
  lang,
  lightingMode,
  autoOrbit,
  utilityCutaway,
  zoneOverlay,
  dockCollapsed,
  onSelectZone,
  onToggleLang,
  onChangeLighting,
  onToggleAutoOrbit,
  onToggleUtilityCutaway,
  onToggleZoneOverlay,
  onToggleDock,
  onOpenDetails,
}: TouchHudProps) {
  const currentSpec = ZONE_SPECS[activeZone];

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-5">
      {/* TOP BAR: Compact Unobtrusive Header (3 clean items, zero backdrop-blur over WebGL) */}
      <header className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="min-w-0 flex items-center gap-2.5 sm:gap-3 rounded-xl border border-[#C5A267]/30 bg-[#0D1613]/92 px-2.5 sm:px-3.5 py-1.5 sm:py-2 shadow-lg">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#006854] text-xs font-extrabold tracking-tight text-[#D4B37A] shrink-0">
            {lang === 'ru' ? 'ТФ' : 'TF'}
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-xs sm:text-base font-bold leading-tight text-[#F4F3EE] truncate">
              <span className="sm:hidden">{lang === 'ru' ? 'ГК «ТАИФ»' : 'TAIF Group'}</span>
              <span className="hidden sm:inline">
                {lang === 'ru' ? 'ГК «ТАИФ» · Стенд 2027' : 'TAIF Group · Stand 2027'}
              </span>
            </h1>
            <div className="text-[11px] font-mono-tabular text-[#B8C4BF] truncate">
              <span className="hidden sm:inline">70 м² · 10 × 7 м · </span>
              {currentSpec.shortTitle[lang]}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="min-h-[44px] min-w-[44px] sm:min-w-[52px] rounded-xl border border-white/15 bg-[#0D1613]/92 px-2.5 sm:px-3.5 text-xs font-bold tracking-wide text-[#F4F3EE] hover:border-[#C5A267]/60 active:scale-[0.97] transition whitespace-nowrap shrink-0"
          >
            {lang === 'ru' ? 'RU/EN' : 'EN/RU'}
          </button>
          <button
            type="button"
            onClick={onOpenDetails}
            className="min-h-[44px] inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-[#C5A267] px-3 sm:px-4 text-xs sm:text-sm font-bold text-[#0B1210] hover:bg-[#D4B37A] active:scale-[0.97] transition whitespace-nowrap shrink-0 shadow-lg"
          >
            <Info className="h-4 w-4 shrink-0" />
            <span className="sm:hidden">{lang === 'ru' ? 'Паспорт' : 'Specs'}</span>
            <span className="hidden sm:inline">{lang === 'ru' ? 'Паспорт зоны' : 'Zone Specs'}</span>
          </button>
        </div>
      </header>

      {/* BOTTOM COLLAPSIBLE TOUCH DOCK (Zero viewport occlusion in center) */}
      <div className="pointer-events-none flex flex-col items-center">
        <div
          className={`pointer-events-auto w-full max-w-[960px] transition-transform duration-300 ease-out ${
            dockCollapsed ? 'translate-y-[calc(100%-40px)]' : 'translate-y-0'
          }`}
        >
          {/* Collapse / Expand Drawer Handle */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={onToggleDock}
              className="min-h-[40px] inline-flex items-center gap-2 rounded-t-xl border border-b-0 border-[#C5A267]/30 bg-[#0D1613]/94 px-4 py-1.5 text-xs font-semibold text-[#D4B37A] hover:text-white transition whitespace-nowrap"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  <span>{lang === 'ru' ? 'Показать управление' : 'Show Controls'}</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  <span>{lang === 'ru' ? 'Свернуть панель' : 'Hide Controls'}</span>
                </>
              )}
            </button>
          </div>

          {/* Main Dock Surface */}
          <div className="rounded-2xl border border-[#C5A267]/30 bg-[#0D1613]/94 p-2.5 sm:p-3 shadow-2xl space-y-2.5">
            {/* Row 1: Zone Camera Presets (Touch Horizontal Scrollable Strip) */}
            <div className="custom-scroll flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {ZONE_ORDER.map((zId) => {
                const z = ZONE_SPECS[zId];
                const isActive = activeZone === zId;
                return (
                  <button
                    key={zId}
                    type="button"
                    onClick={() => onSelectZone(zId)}
                    className={`min-h-[44px] rounded-xl px-3.5 text-xs sm:text-[13px] font-semibold transition whitespace-nowrap shrink-0 active:scale-[0.97] ${
                      isActive
                        ? 'bg-[#006854] text-white border border-[#C5A267]/70 shadow-sm'
                        : 'bg-white/[0.05] text-[#D2DCD8] border border-white/10 hover:bg-white/[0.1] hover:text-white'
                    }`}
                  >
                    {z.shortTitle[lang]}
                  </button>
                );
              })}
            </div>

            {/* Row 2: Lighting, Cutaway, Zoning & Auto-Orbit Controls (Single horizontal scroll strip on mobile) */}
            <div className="custom-scroll flex items-center justify-between gap-2 overflow-x-auto border-t border-white/10 pt-2">
              {/* Lighting Segmented Control */}
              <div className="flex items-center gap-1 rounded-xl bg-white/[0.04] p-1 border border-white/10 shrink-0">
                <Sun className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-[#C5A267] shrink-0" />
                {(
                  [
                    { id: 'expo', ru: 'Выставка', en: 'Expo' },
                    { id: 'evening', ru: 'Вечер', en: 'Evening' },
                    { id: 'dynamic', ru: 'Динамика', en: 'Dynamic' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => onChangeLighting(mode.id)}
                    className={`min-h-[36px] rounded-lg px-2.5 sm:px-3 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                      lightingMode === mode.id
                        ? 'bg-[#C5A267] text-[#0B1210]'
                        : 'text-[#B8C4BF] hover:text-white'
                    }`}
                  >
                    {lang === 'ru' ? mode.ru : mode.en}
                  </button>
                ))}
              </div>

              {/* Functional Mode Toggles */}
              <div className="flex items-center gap-1.5 shrink-0">

                <button
                  type="button"
                  onClick={onToggleUtilityCutaway}
                  className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3 text-xs font-semibold border transition whitespace-nowrap shrink-0 active:scale-[0.97] ${
                    utilityCutaway
                      ? 'bg-[#006854] text-white border-[#C5A267]/60'
                      : 'bg-white/[0.05] text-[#D2DCD8] border-white/10 hover:bg-white/10'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5 text-[#C5A267]" />
                  <span>{lang === 'ru' ? 'Разрез подсобки' : 'Utility Cutaway'}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleZoneOverlay}
                  className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3 text-xs font-semibold border transition whitespace-nowrap shrink-0 active:scale-[0.97] ${
                    zoneOverlay
                      ? 'bg-[#006854] text-white border-[#C5A267]/60'
                      : 'bg-white/[0.05] text-[#D2DCD8] border-white/10 hover:bg-white/10'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 text-[#C5A267]" />
                  <span>{lang === 'ru' ? 'Зоны 80/20' : '80/20 Zones'}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleAutoOrbit}
                  className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3 text-xs font-semibold border transition whitespace-nowrap shrink-0 active:scale-[0.97] ${
                    autoOrbit
                      ? 'bg-[#006854] text-white border-[#C5A267]/60'
                      : 'bg-white/[0.05] text-[#D2DCD8] border-white/10 hover:bg-white/10'
                  }`}
                >
                  <Orbit className="h-3.5 w-3.5 text-[#C5A267]" />
                  <span>{lang === 'ru' ? 'Авто-облёт' : 'Auto-Orbit'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
