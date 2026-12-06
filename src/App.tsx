import { useCallback, useEffect, useState } from 'react';
import { StandViewport } from './components/StandViewport';
import { TouchHud } from './components/TouchHud';
import { ZoneSheet } from './components/ZoneSheet';
import { Lang, LightingMode, ZoneId } from './data/standData';

export default function App() {
  const [activeZone, setActiveZone] = useState<ZoneId>('overview');
  const [lang, setLang] = useState<Lang>('ru');
  const [lightingMode, setLightingMode] = useState<LightingMode>('expo');
  const [autoOrbit, setAutoOrbit] = useState<boolean>(false);
  const [utilityCutaway, setUtilityCutaway] = useState<boolean>(false);
  const [zoneOverlay, setZoneOverlay] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [sheetOpen, setSheetOpen] = useState<boolean>(false);

  const handleSelectZone = useCallback((zone: ZoneId) => {
    setActiveZone(zone);
    setAutoOrbit(false);
    if (zone === 'utility_room') {
      setUtilityCutaway(true);
    }
  }, []);

  const handleUserInteract = useCallback(() => {
    setAutoOrbit(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-[#0B1210]">
      <StandViewport
        activeZone={activeZone}
        lang={lang}
        lightingMode={lightingMode}
        autoOrbit={autoOrbit}
        utilityCutaway={utilityCutaway}
        zoneOverlay={zoneOverlay}
        onSelectZone={handleSelectZone}
        onUserInteract={handleUserInteract}
      />

      <TouchHud
        activeZone={activeZone}
        lang={lang}
        lightingMode={lightingMode}
        autoOrbit={autoOrbit}
        utilityCutaway={utilityCutaway}
        zoneOverlay={zoneOverlay}
        dockCollapsed={dockCollapsed}
        onSelectZone={handleSelectZone}
        onToggleLang={() => setLang((prev) => (prev === 'ru' ? 'en' : 'ru'))}
        onChangeLighting={setLightingMode}
        onToggleAutoOrbit={() => setAutoOrbit((prev) => !prev)}
        onToggleUtilityCutaway={() => setUtilityCutaway((prev) => !prev)}
        onToggleZoneOverlay={() => setZoneOverlay((prev) => !prev)}
        onToggleDock={() => setDockCollapsed((prev) => !prev)}
        onOpenDetails={() => setSheetOpen(true)}
      />

      <ZoneSheet
        open={sheetOpen}
        zoneId={activeZone}
        lang={lang}
        onClose={() => setSheetOpen(false)}
        onSelectZone={handleSelectZone}
      />
    </main>
  );
}
