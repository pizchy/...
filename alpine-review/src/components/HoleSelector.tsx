import React from 'react';
import { GolfHole } from '../types/golf';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';

interface HoleSelectorProps {
  holes: GolfHole[];
  selectedHole: GolfHole;
  onSelectHole: (hole: GolfHole) => void;
}

export const HoleSelector: React.FC<HoleSelectorProps> = ({
  holes,
  selectedHole,
  onSelectHole,
}) => {
  const { lang } = useClubSystem();
  return (
    <nav
      id="hole-selector-container"
      aria-label="Holes 1 through 18 Selector"
      className="glass-panel border border-[#D4AF37]/35 rounded-xl px-2 py-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full"
    >
      {holes.map((hole) => {
        const isSelected = hole.id === selectedHole.id;
        return (
          <button
            id={`hole-tab-${hole.id}`}
            key={hole.id}
            type="button"
            onClick={() => onSelectHole(hole)}
            aria-current={isSelected ? 'page' : undefined}
            aria-label={`${t(lang, 'holePrefix')} ${hole.holeNumber}, ${t(lang, 'parLabel')} ${hole.par}, ${hole.yardage} ${t(lang, 'ydsLabel')}`}
            title={`${t(lang, 'holePrefix')} ${hole.holeNumber}: ${hole.holeName} • ${t(lang, 'parLabel')} ${hole.par} • ${hole.yardage} ${t(lang, 'ydsLabel')}`}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums transition-all cursor-pointer flex-shrink-0 border ${
              isSelected
                ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-md font-extrabold'
                : 'bg-white/5 text-[#C4D3CB] border-white/10 hover:border-[#D4AF37]/50 hover:text-[#F6F3EA] hover:bg-white/12'
            }`}
          >
            {hole.holeNumber}
          </button>
        );
      })}
    </nav>
  );
};
