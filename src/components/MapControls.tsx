import React, { useState } from 'react';
import { Layers, ChevronDown, ChevronUp } from 'lucide-react';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';

interface MapControlsProps {
  mapTypeId?: string;
  onMapTypeChange?: (type: string) => void;
  showRings: boolean;
  onToggleRings: () => void;
  showFlightArc: boolean;
  onToggleFlightArc: () => void;
  showHazards: boolean;
  onToggleHazards: () => void;
  is3DMode?: boolean;
  onToggle3DMode?: () => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
}

export const MapControls: React.FC<MapControlsProps> = ({
  showRings,
  onToggleRings,
  showFlightArc,
  onToggleFlightArc,
  showHazards,
  onToggleHazards,
  isExpanded,
  onToggleExpand,
}) => {
  const { lang } = useClubSystem();
  const [internalCollapsed, setInternalCollapsed] = useState<boolean>(true);

  const isControlled = isExpanded !== undefined;
  const isCollapsed = isControlled ? !isExpanded : internalCollapsed;

  const handleToggle = () => {
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setInternalCollapsed(!internalCollapsed);
    }
  };

  return (
    <div
      id="map-controls-panel"
      className={`glass-panel border border-[#D4AF37]/35 rounded-xl text-[#F6F3EA] overflow-hidden transition-all duration-200 pointer-events-auto select-none ${
        isCollapsed ? 'w-10 h-10' : 'w-48'
      }`}
    >
      <button
        type="button"
        id="btn-toggle-map-controls"
        onClick={handleToggle}
        className={`cursor-pointer hover:bg-white/10 transition text-left flex items-center ${
          isCollapsed
            ? 'w-10 h-10 p-0 justify-center'
            : 'w-full p-2.5 px-3 justify-between'
        }`}
        title={isCollapsed ? 'Expand Map Overlays' : 'Collapse Map Overlays'}
        aria-label={isCollapsed ? 'Expand Map Overlays' : 'Collapse Map Overlays'}
        aria-expanded={!isCollapsed}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`flex items-center justify-center flex-shrink-0 transition-colors ${
              isCollapsed
                ? 'w-full h-full text-[#E5C158]'
                : 'w-5 h-5 rounded-lg bg-[#D4AF37]/15 text-[#E5C158]'
            }`}
          >
            <Layers className={isCollapsed ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
          </div>
          <span
            className={`text-xs font-bold text-[#F6F3EA] whitespace-nowrap ${
              isCollapsed ? 'hidden' : 'inline'
            }`}
          >
            {t(lang, 'mapOverlaysTitle')}
          </span>
        </div>
        <div
          className={`items-center text-[#A9C0B4] flex-shrink-0 ${
            isCollapsed ? 'hidden' : 'flex'
          }`}
        >
          {isCollapsed ? (
            <ChevronDown className="w-4 h-4 flex-shrink-0" />
          ) : (
            <ChevronUp className="w-4 h-4 flex-shrink-0" />
          )}
        </div>
      </button>

      <div
        className={`p-1.5 border-t border-white/10 flex flex-col gap-0.5 transition-all ${
          isCollapsed ? 'hidden' : 'block'
        }`}
      >
        <label className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-[#DDE7E0] hover:bg-white/10 hover:text-[#F6F3EA] flex items-center justify-between gap-2 transition cursor-pointer">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#E5C158] flex-shrink-0" />
            <span className="truncate">{t(lang, 'goldFlightArc')}</span>
          </div>
          <input
            id="toggle-shot-arc"
            type="checkbox"
            checked={showFlightArc}
            onChange={onToggleFlightArc}
            className="w-3.5 h-3.5 rounded accent-[#D4AF37] cursor-pointer flex-shrink-0"
          />
        </label>

        <label className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-[#DDE7E0] hover:bg-white/10 hover:text-[#F6F3EA] flex items-center justify-between gap-2 transition cursor-pointer">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] flex-shrink-0" />
            <span className="truncate">{t(lang, 'yardageRings')}</span>
          </div>
          <input
            id="toggle-yardage-rings"
            type="checkbox"
            checked={showRings}
            onChange={onToggleRings}
            className="w-3.5 h-3.5 rounded accent-[#D4AF37] cursor-pointer flex-shrink-0"
          />
        </label>

        <label className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-[#DDE7E0] hover:bg-white/10 hover:text-[#F6F3EA] flex items-center justify-between gap-2 transition cursor-pointer">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#EF4444] flex-shrink-0" />
            <span className="truncate">{t(lang, 'hazardPolygons')}</span>
          </div>
          <input
            id="toggle-hazard-markers"
            type="checkbox"
            checked={showHazards}
            onChange={onToggleHazards}
            className="w-3.5 h-3.5 rounded accent-[#D4AF37] cursor-pointer flex-shrink-0"
          />
        </label>
      </div>
    </div>
  );
};
