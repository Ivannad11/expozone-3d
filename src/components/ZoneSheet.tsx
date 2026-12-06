import { X, Building2, Phone, Mail, Calendar, Sparkles, Compass } from 'lucide-react';
import {
  EXHIBITION_EVENTS,
  Lang,
  PRODUCT_SAMPLES,
  ZONE_SPECS,
  ZoneId,
} from '../data/standData';

interface ZoneSheetProps {
  open: boolean;
  zoneId: ZoneId;
  lang: Lang;
  onClose: () => void;
  onSelectZone: (zone: ZoneId) => void;
}

export function ZoneSheet({
  open,
  zoneId,
  lang,
  onClose,
  onSelectZone,
}: ZoneSheetProps) {
  if (!open) return null;

  const spec = ZONE_SPECS[zoneId];
  const isRefineryContext = zoneId === 'taif_nk' || zoneId === 'refinery_model';
  const isTgcContext = zoneId === 'tgc_16' || zoneId === 'chp3_model';
  const isOverview = zoneId === 'overview';

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/55 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[86dvh] sm:max-h-[82dvh] flex flex-col rounded-t-2xl sm:rounded-2xl border border-[#C5A267]/30 bg-[#101A17] text-[#F4F3EE] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#C5A267] font-mono-tabular">
              <span>{spec.areaBadge}</span>
              <span aria-hidden="true">·</span>
              <span>{spec.subtitle[lang]}</span>
            </div>
            <h2 className="mt-1 font-display text-lg sm:text-xl font-bold leading-tight text-[#F4F3EE]">
              {spec.title[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F4F3EE] hover:bg-white/10 active:scale-[0.97] transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="custom-scroll flex-1 overflow-y-auto px-5 py-4 space-y-5">
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#D2DCD8]">
            {spec.description[lang]}
          </p>

          {/* Quick 3D Model Zoom Shortcut when in Zone */}
          {(isRefineryContext || isTgcContext) && (
            <div className="flex flex-wrap gap-2">
              {zoneId === 'taif_nk' && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectZone('refinery_model');
                    onClose();
                  }}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#006854] px-4 py-2 text-sm font-semibold text-white hover:bg-[#007E66] active:scale-[0.98] transition whitespace-nowrap shrink-0"
                >
                  <Compass className="h-4 w-4 text-[#D4B37A]" />
                  {lang === 'ru' ? 'Приблизить 3D-макет завода' : 'Inspect 3D Refinery Model'}
                </button>
              )}
              {zoneId === 'tgc_16' && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectZone('chp3_model');
                    onClose();
                  }}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#006854] px-4 py-2 text-sm font-semibold text-white hover:bg-[#007E66] active:scale-[0.98] transition whitespace-nowrap shrink-0"
                >
                  <Compass className="h-4 w-4 text-[#D4B37A]" />
                  {lang === 'ru' ? 'Приблизить макет ТЭЦ-3' : 'Inspect Kazan CHP-3 Model'}
                </button>
              )}
            </div>
          )}

          {/* Specification List */}
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#C5A267] mb-2.5">
              {lang === 'ru' ? 'Ключевые решения по ТЗ' : 'Technical Specification Compliance'}
            </h3>
            <ul className="space-y-2">
              {spec.specs[lang].map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-[#E7ECEA] leading-snug"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C5A267] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 19 Cylindrical Product Samples Catalog for TAIF-NK */}
          {isRefineryContext && (
            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold tracking-wide text-[#C5A267]">
                  {lang === 'ru'
                    ? '19 образцов продукции в колбах 0,5 л с подсветкой'
                    : '19 Illuminated 0.5 L Product Sample Vessels'}
                </h3>
                <span className="text-xs font-mono-tabular text-[#9FB1AA]">19 / 19</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PRODUCT_SAMPLES.map((sample) => (
                  <div
                    key={sample.id}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
                  >
                    <span
                      className="h-6 w-3 rounded-sm border border-white/25 shrink-0"
                      style={{ backgroundColor: sample.colorHex }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold text-[#F4F3EE]">
                        {String(sample.id).padStart(2, '0')}. {lang === 'ru' ? sample.nameRu : sample.nameEn}
                      </div>
                      <div className="text-[11px] font-mono-tabular text-[#9FB1AA]">
                        {sample.grade} · 0.5 L
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2027 Exhibition Schedule when viewing Overview */}
          {isOverview && (
            <div className="border-t border-white/10 pt-4">
              <h3 className="text-xs font-semibold tracking-wide text-[#C5A267] mb-3 flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5" />
                {lang === 'ru' ? 'Выставки 2027 года · МВЦ «Казань Экспо»' : '2027 Exhibitions · Kazan Expo'}
              </h3>
              <div className="space-y-2.5">
                {EXHIBITION_EVENTS.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                  >
                    <div className="text-xs font-mono-tabular text-[#C5A267]">
                      {lang === 'ru' ? ev.datesRu : ev.datesEn} · {ev.venue}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#F4F3EE]">
                      {lang === 'ru' ? ev.nameRu : ev.nameEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contacts from ТЗ */}
          {spec.contacts && spec.contacts.length > 0 && (
            <div className="border-t border-white/10 pt-4">
              <h3 className="text-xs font-semibold tracking-wide text-[#C5A267] mb-2.5 flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5" />
                {lang === 'ru' ? 'Контактные лица по ТЗ' : 'Tender Contact Representatives'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {spec.contacts.map((c) => (
                  <div
                    key={c.email}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs space-y-1"
                  >
                    <div className="font-semibold text-[#F4F3EE]">{c.name}</div>
                    <div className="flex items-center gap-1.5 text-[#B8C4BF] font-mono-tabular">
                      <Phone className="h-3 w-3 text-[#C5A267]" />
                      <span>{c.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#B8C4BF]">
                      <Mail className="h-3 w-3 text-[#C5A267]" />
                      <span className="truncate">{c.email}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="border-t border-white/10 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3 bg-[#0C1412]">
          <div className="flex items-center gap-2 text-xs text-[#9FB1AA]">
            <Sparkles className="h-3.5 w-3.5 text-[#C5A267]" />
            <span>
              {lang === 'ru'
                ? 'Нажмите на любую зону 3D-стенда для фокусировки'
                : 'Tap any 3D zone directly to focus camera'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-[#C5A267] px-5 py-2 text-sm font-semibold text-[#0B1210] hover:bg-[#D4B37A] active:scale-[0.98] transition whitespace-nowrap shrink-0"
          >
            {lang === 'ru' ? 'Готово' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
}
