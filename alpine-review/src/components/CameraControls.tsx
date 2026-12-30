import React, { useState } from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import { GolfHole, LatLngLiteral, TeeOption } from '../types/golf';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';
import {
  Camera,
  RotateCcw,
  CircleDot,
  Flag,
  Crosshair,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface CameraControlsProps {
  hole: GolfHole;
  selectedTee: TeeOption;
  targetPosition: LatLngLiteral;
  pinPosition?: LatLngLiteral;
  onResetView?: () => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
}

export const CameraControls: React.FC<CameraControlsProps> = ({
  hole,
  selectedTee,
  targetPosition,
  pinPosition,
  onResetView,
  isExpanded,
  onToggleExpand,
}) => {
  const { lang } = useClubSystem();
  const map = useMap();
  const [internalCollapsed, setInternalCollapsed] = useState<boolean>(true);
  const resolvedPin = pinPosition || hole.pinPosition;

  const isControlled = isExpanded !== undefined;
  const isCollapsed = isControlled ? !isExpanded : internalCollapsed;

  const handleToggle = () => {
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setInternalCollapsed(!internalCollapsed);
    }
  };

  const handleResetFullHole = () => {
    if (!map) return;
    map.panTo(hole.defaultCenter);
    map.setZoom(hole.defaultZoom);
    map.setHeading(hole.defaultHeading);
    map.setTilt(0);
    onResetView?.();
  };

  const handleFlyToTee = () => {
    if (!map) return;
    map.panTo(selectedTee.position);
    map.setZoom(20);
  };

  const handleFlyToTarget = () => {
    if (!map) return;
    map.panTo(targetPosition);
    map.setZoom(19);
  };

  const handleFlyToGreen = () => {
    if (!map) return;
    map.panTo(resolvedPin);
    map.setZoom(20.5);
  };

  return (
    <div
      id="camera-controls-panel"
      className={`glass-panel border border-[#D4AF37]/35 rounded-xl text-[#F6F3EA] overflow-hidden transition-all duration-200 pointer-events-auto select-none ${
        isCollapsed ? 'w-10 h-10' : 'w-48'
      }`}
    >
      <button
        type="button"
        id="btn-toggle-camera-controls"
        onClick={handleToggle}
        className={`cursor-pointer hover:bg-white/10 transition text-left flex items-center ${
          isCollapsed
            ? 'w-10 h-10 p-0 justify-center'
            : 'w-full p-2.5 px-3 justify-between'
        }`}
        title={isCollapsed ? 'Expand Camera Controls' : 'Collapse Camera Controls'}
        aria-label={isCollapsed ? 'Expand Camera Controls' : 'Collapse Camera Controls'}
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
            <Camera className={isCollapsed ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
          </div>
          <span
            className={`text-xs font-bold text-[#F6F3EA] whitespace-nowrap ${
              isCollapsed ? 'hidden' : 'inline'
            }`}
          >
            {t(lang, 'cameraFocusTitle')}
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
        <button
          id="btn-camera-overview"
          onClick={handleResetFullHole}
          className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-[#DDE7E0] hover:bg-white/10 hover:text-[#E5C158] flex items-center gap-2 transition cursor-pointer text-left"
          title="Reset to overhead hole overview"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#E5C158] flex-shrink-0" />
          <span>{t(lang, 'fullHoleView')}</span>
        </button>

        <button
          id="btn-camera-tee"
          onClick={handleFlyToTee}
          className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-[#DDE7E0] hover:bg-white/10 hover:text-[#E5C158] flex items-center gap-2 transition cursor-pointer text-left"
          title="Zoom in on Tee Box"
        >
          <CircleDot className="w-3.5 h-3.5 text-[#4ADE80] flex-shrink-0" />
          <span>{t(lang, 'teeBoxLabel')}</span>
        </button>

        <button
          id="btn-camera-target"
          onClick={handleFlyToTarget}
          className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-[#DDE7E0] hover:bg-white/10 hover:text-[#E5C158] flex items-center gap-2 transition cursor-pointer text-left"
          title="Zoom in on Target Landing Point"
        >
          <Crosshair className="w-3.5 h-3.5 text-[#E5C158] flex-shrink-0" />
          <span>{t(lang, 'targetZoneLabel')}</span>
        </button>

        <button
          id="btn-camera-green"
          onClick={handleFlyToGreen}
          className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-[#DDE7E0] hover:bg-white/10 hover:text-[#E5C158] flex items-center gap-2 transition cursor-pointer text-left"
          title="Zoom in on Putting Green & Pin"
        >
          <Flag className="w-3.5 h-3.5 text-[#EF4444] flex-shrink-0" />
          <span>{t(lang, 'greenPinLabel')}</span>
        </button>
      </div>
    </div>
  );
};
