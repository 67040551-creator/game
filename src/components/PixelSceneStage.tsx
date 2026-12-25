import {getAgeStageLabel, SCENE_IMAGES} from '../game/engine';
import {Character, SceneKey} from '../game/types';
import {PixelSprite} from './PixelSprite';

interface PixelSceneStageProps {
  character: Character;
  scene: SceneKey;
}

export function PixelSceneStage({character, scene}: PixelSceneStageProps) {
  const yearBE = character.birthYearBE + character.age;
  const stageLabel = getAgeStageLabel(character.age);
  const inPrison = character.prisonYearsLeft > 0 || character.career === 'prison';

  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden border-2 border-[#0f111a] bg-[#171a26] shadow-[4px_4px_0_#0f111a]">
      <img
        src={SCENE_IMAGES[scene]}
        alt={`ฉากชีวิตช่วง${stageLabel}`}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover pixel-art transition-opacity duration-300"
      />
      {/* Gentle bottom contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#10121c]/85 via-[#10121c]/20 to-transparent" />
      <div className="absolute inset-0 scanline-subtle pointer-events-none" />

      {/* Prison bars overlay when jailed */}
      {inPrison && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, rgba(16,18,24,0.85) 0px, rgba(16,18,24,0.85) 8px, transparent 8px, transparent 36px)',
          }}
        />
      )}

      {/* Top left quiet metadata line */}
      <div className="absolute top-3 left-3 right-3 flex items-baseline justify-between gap-2 text-xs text-[#faf4e8] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-1.5 font-medium truncate">
          <span>พ.ศ. {yearBE}</span>
          <span aria-hidden="true">·</span>
          <span>{character.currentProvince.name}</span>
        </div>
        <span className="font-num text-[#ffd166] shrink-0">
          รุ่นที่ {character.generation}
        </span>
      </div>

      {/* Live pixel character standing in the diorama */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <PixelSprite character={character} size={character.age < 6 ? 78 : 96} />
      </div>

      {/* Bottom identity bar inside scrim */}
      <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2 pointer-events-none">
        <div className="min-w-0">
          <div className="font-display text-lg font-bold leading-tight text-[#fffaf0] drop-shadow-[0_2px_0_rgba(0,0,0,0.85)] truncate">
            {character.nickname} · อายุ {character.age} ปี
          </div>
          <div className="text-xs text-[#e5dccb] truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            {character.careerTitle} · {stageLabel}
          </div>
        </div>
        {character.isGreyPath && !inPrison && (
          <span className="text-xs font-semibold text-[#ff9f7f] shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
            สายสีเทา
          </span>
        )}
      </div>
    </div>
  );
}
