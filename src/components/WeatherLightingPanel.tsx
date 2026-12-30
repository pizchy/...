import React, { useMemo, useState } from 'react';
import {
  Sun,
  Sunset,
  CloudFog,
  CloudRain,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { useClubSystem } from '../context/ClubSystemContext';
import {
  TIME_OF_DAY_PRESETS,
  azimuthToCardinal,
  computeSunLightingState,
} from '../utils/atmosphere';
import { t, translateWeatherPhase } from '../utils/i18n';

interface WeatherLightingPanelProps {
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  align?: 'left' | 'right';
  idPrefix?: string;
}

export const WeatherLightingPanel: React.FC<WeatherLightingPanelProps> = ({
  isExpanded,
  onToggleExpand,
  align = 'right',
  idPrefix = '',
}) => {
  const [internalCollapsed, setInternalCollapsed] = useState<boolean>(true);
  const {
    lang,
    weather,
    setTimeOfDayMinutes,
    toggleFog,
    toggleRain,
    resetWeather,
  } = useClubSystem();

  const isControlled = isExpanded !== undefined;
  const isCollapsed = isControlled ? !isExpanded : internalCollapsed;

  const handleToggle = () => {
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setInternalCollapsed((prev) => !prev);
    }
  };

  const lighting = useMemo(() => computeSunLightingState(weather), [weather]);
  const sunCardinal = azimuthToCardinal(lighting.sunAzimuthDeg);
  const shadowCardinal = azimuthToCardinal(lighting.shadowAzimuthDeg);

  // Sun-arc SVG coordinates (arc from East left x=14 -> Zenith center -> West right x=106)
  const dayFraction = Math.max(0, Math.min(1, (weather.timeOfDayMinutes - 345) / (1140 - 345)));
  const arcTheta = Math.PI * (1 - dayFraction);
  const sunSvgX = 60 + Math.cos(arcTheta) * 44;
  const sunSvgY = 48 - Math.sin(arcTheta) * 34;

  // Shadow ray from green pin center (60, 48) opposite sun vector
  const shadowLenPx = Math.min(28, 7 + lighting.shadowLengthFactor * 5);
  const shadowEndX = 60 - Math.cos(arcTheta) * shadowLenPx;

  const TriggerIcon = weather.rainEnabled
    ? CloudRain
    : weather.fogEnabled
      ? CloudFog
      : lighting.phase === 'Golden Hour' || lighting.phase === 'Dusk'
        ? Sunset
        : Sun;

  return (
    <div
      id={`${idPrefix}weather-lighting-panel`}
      className={`relative pointer-events-auto select-none ${
        align === 'left' ? 'items-start' : 'items-end'
      } flex flex-col`}
    >
      <button
        type="button"
        id={`${idPrefix}btn-toggle-weather-panel`}
        onClick={handleToggle}
        aria-expanded={!isCollapsed}
        className={`h-10 px-3 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer transition whitespace-nowrap shrink-0 glass-panel ${
          !isCollapsed || weather.fogEnabled || weather.rainEnabled
            ? 'text-[#E5C158] border-[#D4AF37]'
            : 'hover:bg-white/10 text-[#F6F3EA] border-[#D4AF37]/35'
        }`}
        title={`${t(lang, 'weatherLighting')} (${lighting.formattedTime} · ${translateWeatherPhase(lang, lighting.phase)})`}
      >
        <TriggerIcon className="w-4 h-4 text-[#E5C158] flex-shrink-0" />
        <span className="tabular-nums font-extrabold text-[#E5C158]">{lighting.formattedTime}</span>
        <span className="hidden sm:inline text-[#DDE7E0]">
          {weather.rainEnabled
            ? t(lang, 'rainEffect')
            : weather.fogEnabled
              ? t(lang, 'morningFog')
              : translateWeatherPhase(lang, lighting.phase)}
        </span>
        {isCollapsed ? (
          <ChevronDown className="w-3.5 h-3.5 text-[#A9C0B4] flex-shrink-0" />
        ) : (
          <ChevronUp className="w-3.5 h-3.5 text-[#A9C0B4] flex-shrink-0" />
        )}
      </button>

      {!isCollapsed && (
        <div
          id={`${idPrefix}weather-lighting-drawer`}
          role="region"
          aria-label="Course Weather and Lighting Controls"
          className={`mt-2 ${
            align === 'right' ? 'w-[min(312px,calc(100vw-72px))] sm:w-80 self-end' : 'w-[min(312px,calc(100vw-24px))] sm:w-80 self-start'
          } glass-panel border border-[#D4AF37]/45 rounded-2xl p-3.5 text-[#F6F3EA] space-y-3 z-30`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                {t(lang, 'weatherLighting')}
              </div>
              <div className="text-sm font-bold text-[#F6F3EA] flex items-center gap-2 tabular-nums">
                <span>{lighting.formattedTime}</span>
                <span aria-hidden="true" className="text-[#4B6B5B]">·</span>
                <span className="text-xs font-semibold text-[#E5C158]">{translateWeatherPhase(lang, lighting.phase)}</span>
              </div>
            </div>

            <button
              id={`${idPrefix}btn-reset-weather`}
              type="button"
              onClick={resetWeather}
              className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-[#C4D3CB] border border-white/12 text-[10px] font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
              title="Reset to Clear Morning (08:30)"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t(lang, 'resetLabel')}</span>
            </button>
          </div>

          {/* Sun Arc & Shadow Cast Diagram */}
          <div className="glass-well border border-white/10 rounded-xl p-2.5 flex items-center gap-3">
            <svg
              width="120"
              height="56"
              viewBox="0 0 120 56"
              className="flex-shrink-0"
              aria-hidden="true"
            >
              {/* Solar Dome Arc */}
              <path
                d="M 16 48 A 44 34 0 0 1 104 48"
                fill="none"
                stroke="#1D4233"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              {/* Ground horizon */}
              <line x1="8" y1="48" x2="112" y2="48" stroke="#2D5A46" strokeWidth="1.5" />
              {/* Sunlight ray toward course pin */}
              <line
                x1={sunSvgX}
                y1={sunSvgY}
                x2="60"
                y2="48"
                stroke={lighting.sunColorHex}
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
              {/* Cast shadow along turf */}
              <line
                x1="60"
                y1="48"
                x2={shadowEndX}
                y2="48"
                stroke="#020806"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Flagstick */}
              <line x1="60" y1="48" x2="60" y2="34" stroke="#E5C158" strokeWidth="1.5" />
              <polygon points="60,34 67,37 60,40" fill="#D4AF37" />
              {/* Sun orb */}
              <circle cx={sunSvgX} cy={sunSvgY} r="5.5" fill={lighting.sunColorHex} />
              <text x="10" y="55" fill="#7B9688" fontSize="7" fontWeight="700">E</text>
              <text x="105" y="55" fill="#7B9688" fontSize="7" fontWeight="700">W</text>
            </svg>

            <div className="flex-1 min-w-0 grid grid-cols-1 gap-1 text-[10px] sm:text-[11px] tabular-nums">
              <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                <span className="text-[#9FB5A8]">{t(lang, 'sunAngle')}</span>
                <span className="font-bold text-[#F6F3EA]">
                  {lighting.solarAltitudeDeg}° ({sunCardinal} {lighting.sunAzimuthDeg}°)
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                <span className="text-[#9FB5A8]">{t(lang, 'shadowCast')}</span>
                <span className="font-bold text-[#E5C158]">
                  {lighting.shadowLengthFactor}x {shadowCardinal}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                <span className="text-[#9FB5A8]">{t(lang, 'lightLabel')}</span>
                <span className="font-semibold text-[#C4D3CB]">
                  {Math.round(lighting.ambientBrightness * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Time of Day Slider & Presets */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-[#D4AF37] uppercase tracking-wider">
                {t(lang, 'timeOfDay')}
              </span>
              <span className="font-mono font-bold text-[#F6F3EA] tabular-nums">
                {lighting.formattedTime} ICT
              </span>
            </div>

            <input
              id={`${idPrefix}slider-time-of-day`}
              type="range"
              aria-label="Adjust time of day for sun angles and shadows"
              min={345}
              max={1140}
              step={15}
              value={weather.timeOfDayMinutes}
              onChange={(e) => setTimeOfDayMinutes(Number(e.target.value))}
              className="w-full h-2 bg-black/35 rounded-lg accent-[#D4AF37] cursor-pointer"
            />

            <div className="grid grid-cols-5 gap-1">
              {TIME_OF_DAY_PRESETS.map((preset) => {
                const isActive = Math.abs(weather.timeOfDayMinutes - preset.minutes) <= 10;
                return (
                  <button
                    key={preset.id}
                    id={`${idPrefix}btn-time-preset-${preset.id}`}
                    type="button"
                    onClick={() => setTimeOfDayMinutes(preset.minutes)}
                    className={`py-1.5 px-1 rounded-lg text-[10px] font-bold border transition cursor-pointer whitespace-nowrap truncate ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                        : 'glass-well text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10 border-white/10'
                    }`}
                    title={preset.label}
                  >
                    {preset.id === 'dawn'
                      ? '06:15'
                      : preset.id === 'morning'
                        ? '08:30'
                        : preset.id === 'noon'
                          ? '12:30'
                          : preset.id === 'golden'
                            ? '17:00'
                            : '18:30'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Atmospheric Effects Toggles */}
          <div className="space-y-1.5 pt-1 border-t border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9FB5A8] block">
              {t(lang, 'atmosphericEffects')}
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                id={`${idPrefix}btn-toggle-morning-fog`}
                type="button"
                role="switch"
                aria-checked={weather.fogEnabled}
                onClick={toggleFog}
                className={`py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  weather.fogEnabled
                    ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-md'
                    : 'glass-card text-[#C4D3CB] hover:bg-white/10 border-white/12'
                }`}
              >
                <CloudFog className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">{t(lang, 'morningFog')}</span>
              </button>

              <button
                id={`${idPrefix}btn-toggle-rain`}
                type="button"
                role="switch"
                aria-checked={weather.rainEnabled}
                onClick={toggleRain}
                className={`py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  weather.rainEnabled
                    ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-md'
                    : 'glass-card text-[#C4D3CB] hover:bg-white/10 border-white/12'
                }`}
              >
                <CloudRain className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">{t(lang, 'rainEffect')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
