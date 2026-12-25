import {Character} from '../game/types';

interface PixelSpriteProps {
  character: Character;
  size?: number;
}

// Bespoke crisp 16x20 SVG pixel-art character sprite reflecting age, outfit, mood, and life path
export function PixelSprite({character, size = 112}: PixelSpriteProps) {
  const {age, gender, career, isGreyPath, stats, prisonYearsLeft} = character;
  const isBaby = age < 5;
  const isChild = age >= 5 && age < 12;
  const isTeen = age >= 12 && age < 22 && career === 'student';
  const isSenior = age >= 60;
  const isPrison = prisonYearsLeft > 0 || career === 'prison';
  const isUnhappy = stats.happiness < 35 || stats.health < 35;

  const skin = isSenior ? '#dfb694' : '#edc49c';
  const skinShade = isSenior ? '#c89b78' : '#d8aa80';
  const hair = isSenior ? '#d4d0c8' : '#26201c';

  let shirt = '#4a80b8';
  let shirtShade = '#335d8a';
  let pants = '#2c3648';
  let accent: string | null = null;
  let hat: 'none' | 'farmer' | 'grad' | 'shades' | 'halo' = 'none';

  if (isPrison) {
    shirt = '#b8682e';
    shirtShade = '#8a4a1d';
    pants = '#7c431c';
  } else if (isBaby) {
    shirt = gender === 'female' ? '#ef9ab0' : '#8ac6e8';
    shirtShade = gender === 'female' ? '#c97188' : '#5e9ec4';
    pants = '#f5eee0';
  } else if (isChild || isTeen) {
    // Classic Thai student uniform!
    shirt = '#f8f6f0';
    shirtShade = '#dad3c6';
    pants = gender === 'female' ? '#24345a' : '#2f2924';
    accent = gender === 'female' ? '#d04652' : '#8b4e2b';
  } else if (isGreyPath) {
    shirt = '#2c2934';
    shirtShade = '#17151c';
    pants = '#1b1a20';
    accent = '#d98a1f';
    hat = 'shades';
  } else if (career === 'farmer') {
    shirt = '#3c7a57';
    shirtShade = '#27573c';
    pants = '#3e352d';
    hat = 'farmer';
  } else if (career === 'medical') {
    shirt = '#f2f7f7';
    shirtShade = '#cde0e0';
    pants = '#397d7f';
    accent = '#d9534f';
  } else if (career === 'tech_engineer' || career === 'office') {
    shirt = '#dce6f2';
    shirtShade = '#b2c5dc';
    pants = '#263040';
    accent = '#b8423a';
  } else if (career === 'business' || career === 'creator') {
    shirt = '#e39a3b';
    shirtShade = '#b6711e';
    pants = '#303443';
  } else if (career === 'retired' || isSenior) {
    shirt = '#efe7d6';
    shirtShade = '#d2c6ad';
    pants = '#6a5b4a';
    if (character.stats.happiness >= 70) hat = 'halo';
  }

  return (
    <svg
      width={size}
      height={Math.round(size * 1.25)}
      viewBox="0 0 16 20"
      shapeRendering="crispEdges"
      className="pixel-art sprite-idle select-none drop-shadow-[0_4px_0_rgba(15,17,26,0.55)]"
      role="img"
      aria-label={`ตัวละครพิกเซล ${character.nickname} อายุ ${age} ปี`}
    >
      {/* Subtle ground shadow */}
      <rect x="4" y="18" width="8" height="1" fill="rgba(15,17,26,0.45)" />

      {/* Optional serene sparkle for happy senior */}
      {hat === 'halo' && (
        <>
          <rect x="6" y="0" width="4" height="1" fill="#f7c85c" />
          <rect x="5" y="1" width="1" height="1" fill="#f7c85c" />
          <rect x="10" y="1" width="1" height="1" fill="#f7c85c" />
        </>
      )}

      {/* Optional farmer bamboo hat */}
      {hat === 'farmer' && (
        <>
          <rect x="5" y="1" width="6" height="1" fill="#d9b468" />
          <rect x="3" y="2" width="10" height="1" fill="#c79f4f" />
          <rect x="2" y="3" width="12" height="1" fill="#b3883d" />
        </>
      )}

      {/* Hair top */}
      <rect x="5" y="3" width="6" height="2" fill={hair} />
      {gender === 'female' ? (
        <>
          <rect x="4" y="4" width="1" height="5" fill={hair} />
          <rect x="11" y="4" width="1" height="5" fill={hair} />
        </>
      ) : (
        <>
          <rect x="4" y="4" width="1" height="2" fill={hair} />
          <rect x="11" y="4" width="1" height="2" fill={hair} />
        </>
      )}

      {/* Face */}
      <rect x="5" y="5" width="6" height="4" fill={skin} />
      <rect x="5" y="8" width="6" height="1" fill={skinShade} />

      {/* Eyes / Shades */}
      {hat === 'shades' ? (
        <>
          <rect x="5" y="6" width="6" height="1" fill="#151319" />
          <rect x="6" y="6" width="1" height="1" fill="#6b7280" />
          <rect x="9" y="6" width="1" height="1" fill="#6b7280" />
        </>
      ) : (
        <>
          <rect x="6" y="6" width="1" height="1" fill="#1f1a17" />
          <rect x="9" y="6" width="1" height="1" fill="#1f1a17" />
        </>
      )}

      {/* Mouth based on mood */}
      {isUnhappy ? (
        <rect x="7" y="8" width="2" height="1" fill="#8f4b3e" />
      ) : (
        <>
          <rect x="6" y="7" width="1" height="1" fill="#e5978d" opacity="0.7" />
          <rect x="9" y="7" width="1" height="1" fill="#e5978d" opacity="0.7" />
          <rect x="7" y="8" width="2" height="1" fill="#a85348" />
        </>
      )}

      {/* Neck */}
      <rect x="7" y="9" width="2" height="1" fill={skinShade} />

      {/* Torso / Shirt */}
      <rect x="4" y="10" width="8" height="4" fill={shirt} />
      <rect x="4" y="13" width="8" height="1" fill={shirtShade} />
      {accent && <rect x="7" y="10" width="2" height="3" fill={accent} />}

      {/* Arms */}
      <rect x="3" y="10" width="1" height="3" fill={shirtShade} />
      <rect x="12" y="10" width="1" height="3" fill={shirtShade} />
      <rect x="3" y="13" width="1" height="1" fill={skin} />
      <rect x="12" y="13" width="1" height="1" fill={skin} />

      {/* Senior walking cane */}
      {isSenior && !isPrison && (
        <>
          <rect x="13" y="12" width="2" height="1" fill="#6b4423" />
          <rect x="14" y="13" width="1" height="5" fill="#6b4423" />
        </>
      )}

      {/* Legs / Shorts / Skirt */}
      {isBaby ? (
        <>
          <rect x="5" y="14" width="6" height="2" fill={pants} />
          <rect x="5" y="16" width="2" height="2" fill={skin} />
          <rect x="9" y="16" width="2" height="2" fill={skin} />
        </>
      ) : (
        <>
          <rect x="5" y="14" width="6" height="2" fill={pants} />
          <rect x="5" y="16" width="2" height="2" fill={skinShade} />
          <rect x="9" y="16" width="2" height="2" fill={skinShade} />
          {/* Shoes */}
          <rect x="5" y="17" width="2" height="1" fill="#211c17" />
          <rect x="9" y="17" width="2" height="1" fill="#211c17" />
        </>
      )}
    </svg>
  );
}
