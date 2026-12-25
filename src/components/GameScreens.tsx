import {
  BookOpen,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  formatBaht,
  getAnnualFinanceSnapshot,
  getFuneralOptions,
  getSchoolName,
  getWealthLabelColor,
  SCENE_IMAGES,
} from '../game/engine';
import {getBirthOddsLabel} from '../game/provinces';
import {
  Character,
  EventChoice,
  FuneralOption,
  GameEvent,
  LifeSummary,
  PersistentMeta,
  SceneKey,
} from '../game/types';
import {PixelSceneStage} from './PixelSceneStage';
import {PixelSprite} from './PixelSprite';
import {StatBar} from './StatBar';

/* ============== TITLE SCREEN ============== */
interface TitleScreenProps {
  meta: PersistentMeta;
  onStartFresh: () => void;
  onStartRebirth: () => void;
  onOpenHistory: () => void;
}

export function TitleScreen({
  meta,
  onStartFresh,
  onStartRebirth,
  onOpenHistory,
}: TitleScreenProps) {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Hero Pixel Art Banner */}
        <div className="lg:col-span-7 relative overflow-hidden border-2 border-[#0f111a] shadow-[6px_6px_0_#0f111a] bg-[#161925] min-h-[260px] sm:min-h-[360px]">
          <img
            src={SCENE_IMAGES.hero}
            alt="ภาพพิกเซล 8-bit ประเทศไทยจากทุ่งนาและวัดสู่เมืองหลวง"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover pixel-art"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11131d]/90 via-[#11131d]/25 to-transparent" />
          <div className="absolute inset-0 scanline-subtle pointer-events-none" />
          <div className="absolute bottom-5 left-5 right-5 text-[#fffaf0]">
            <p className="text-xs sm:text-sm text-[#ffd166] font-medium mb-1">
              เกมจำลองชีวิตคนไทยภาพพิกเซล 8-bit
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-none [text-wrap:balance] drop-shadow-[0_3px_0_#141210]">
              1 ใน 65 ล้าน
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#f0e9db] max-w-lg leading-relaxed">
              สุ่มเกิดเป็นคนไทย 1 คนจากทั้ง 77 จังหวัดตามสัดส่วนประชากรจริง
              เผชิญทางแยกตั้งแต่ประถมจนถึงวาระสุดท้าย
            </p>
          </div>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-5 pixel-panel p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[#211c17]">
                กติกาการเดินทาง
              </h2>
              <p className="mt-1.5 text-sm text-[#574c3f] leading-relaxed">
                ทุกการตัดสินใจส่งผลต่อสุขภาพ ความสุข ทักษะ เส้นสาย และเงินในกระเป๋า
                ทำงานในเบราว์เซอร์ทั้งหมดโดยไม่ต้องสมัครสมาชิก
              </p>
            </div>

            <div className="space-y-3 border-t border-[#d8ceb8] pt-4 text-sm text-[#312922]">
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold shrink-0">01. จุดเริ่มต้น</span>
                <span className="text-right text-[#574c3f]">สุ่ม 77 จังหวัด ฐานะ ศาสนา ผู้เลี้ยงดู</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold shrink-0">02. ทางแยกชีวิต</span>
                <span className="text-right text-[#574c3f]">เรียน ทำงาน ครอบครัว หรือสายสีเทา</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold shrink-0">03. บุญ / บาป</span>
                <span className="text-right text-[#574c3f]">ซ่อนตลอดชีวิต เฉลยตอนวาระสุดท้าย</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold shrink-0">04. เกิดใหม่</span>
                <span className="text-right text-[#574c3f]">เล่นต่อเป็นรุ่นลูก หรือสะสมแต้มบุญ</span>
              </div>
            </div>

            {meta.totalLives > 0 && (
              <div className="border-t border-[#d8ceb8] pt-4 flex items-center justify-between text-xs text-[#574c3f] font-num">
                <span>ผ่านชีวิตแล้ว {meta.totalLives} รอบ</span>
                <span aria-hidden="true">·</span>
                <span>แต้มบุญสะสม {meta.karmaBank}</span>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={onStartFresh}
              className="w-full min-h-[48px] px-5 py-3 bg-[#d98a1f] hover:bg-[#c57a16] text-[#1c1610] font-display text-base font-bold pixel-btn flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>เริ่มชีวิตใหม่</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            {meta.karmaBank > 0 && (
              <button
                type="button"
                onClick={onStartRebirth}
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#2d8a7e] hover:bg-[#247369] text-[#fffaf0] text-sm font-semibold pixel-btn flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>เกิดใหม่ด้วยบุญเก่า ({meta.karmaBank})</span>
              </button>
            )}

            {meta.pastLives.length > 0 && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="w-full min-h-[44px] px-4 py-2 bg-[#efe7d6] hover:bg-[#e5dac2] text-[#211c17] text-sm font-medium border-2 border-[#3c342b] flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>ดูบันทึกรวมชาติภพ ({meta.pastLives.length})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom quiet summary strip */}
      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
        <div className="border-t border-[#3b415e] pt-3">
          <div className="font-num text-2xl font-semibold text-[#ffd166]">77</div>
          <div className="text-[#c5c0b5] text-xs mt-0.5">จังหวัดตามสัดส่วนประชากรจริง</div>
        </div>
        <div className="border-t border-[#3b415e] pt-3">
          <div className="font-num text-2xl font-semibold text-[#f4efe4]">65,000,000</div>
          <div className="text-[#c5c0b5] text-xs mt-0.5">สเกลฐานประชากรประเทศไทย</div>
        </div>
        <div className="border-t border-[#3b415e] pt-3">
          <div className="font-num text-2xl font-semibold text-[#f4efe4]">5</div>
          <div className="text-[#c5c0b5] text-xs mt-0.5">ช่วงชั้นฐานะและรายได้เริ่มต้น</div>
        </div>
        <div className="border-t border-[#3b415e] pt-3">
          <div className="font-num text-2xl font-semibold text-[#f4efe4]">100%</div>
          <div className="text-[#c5c0b5] text-xs mt-0.5">เล่นในเบราว์เซอร์ บันทึกอัตโนมัติ</div>
        </div>
      </div>
    </div>
  );
}

/* ============== BIRTH CERTIFICATE SCREEN ============== */
interface BirthScreenProps {
  character: Character;
  onReroll: () => void;
  onBeginLife: () => void;
}

export function BirthScreen({character, onReroll, onBeginLife}: BirthScreenProps) {
  const oddsLabel = getBirthOddsLabel(character.birthProvince);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="pixel-panel overflow-hidden">
        {/* Banner */}
        <div className="relative h-40 sm:h-48 overflow-hidden border-b-2 border-[#211c17]">
          <img
            src={SCENE_IMAGES.childhood}
            alt={`ฉากบ้านเกิดจังหวัด${character.birthProvince.name}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover pixel-art"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#19140f]/85 via-[#19140f]/30 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
            <div className="text-[#fffaf0]">
              <p className="text-xs text-[#ffd166] font-medium">
                {character.generation > 1
                  ? `ทายาทรุ่นที่ ${character.generation} · รับมรดกจากรุ่นก่อน`
                  : `สูติบัตรชีวิตใหม่ · พ.ศ. ${character.birthYearBE}`}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight mt-0.5">
                {character.fullName} ({character.nickname})
              </h2>
            </div>
            <div className="hidden sm:block">
              <PixelSprite character={character} size={78} />
            </div>
          </div>
        </div>

        {/* Identity breakdown */}
        <div className="p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div className="flex items-baseline justify-between border-b border-[#dfd5c0] pb-2.5">
              <span className="text-[#615547]">จังหวัดเกิด</span>
              <span className="font-semibold text-[#211c17]">{character.birthProvince.name}</span>
            </div>
            <div className="flex items-baseline justify-between border-b border-[#dfd5c0] pb-2.5">
              <span className="text-[#615547]">โอกาสสุ่มเกิดที่นี่</span>
              <span className="font-num font-semibold text-[#211c17]">{oddsLabel}</span>
            </div>
            <div className="flex items-baseline justify-between border-b border-[#dfd5c0] pb-2.5">
              <span className="text-[#615547]">ภูมิภาค</span>
              <span className="font-medium text-[#211c17]">{character.birthProvince.region}</span>
            </div>
            <div className="flex items-baseline justify-between border-b border-[#dfd5c0] pb-2.5">
              <span className="text-[#615547]">เพศ / ศาสนา</span>
              <span className="font-medium text-[#211c17]">
                {character.gender === 'male' ? 'ชาย' : 'หญิง'} · {character.religion}
              </span>
            </div>
            <div className="flex items-baseline justify-between border-b border-[#dfd5c0] pb-2.5">
              <span className="text-[#615547]">ผู้เลี้ยงดู</span>
              <span className="font-medium text-[#211c17]">{character.caregiver}</span>
            </div>
            <div className="flex items-baseline justify-between border-b border-[#dfd5c0] pb-2.5">
              <span className="text-[#615547]">ฐานะทางบ้าน</span>
              <span className={`font-semibold ${getWealthLabelColor(character.wealthClass)}`}>
                {character.wealthClass}
              </span>
            </div>
            <div className="flex items-baseline justify-between border-b border-[#dfd5c0] pb-2.5 sm:col-span-2">
              <span className="text-[#615547]">เงินตั้งต้นของครอบครัว</span>
              <span className="font-num text-lg font-bold text-[#211c17]">
                {formatBaht(character.startingFamilyMoney)}
              </span>
            </div>
          </div>

          <p className="text-sm text-[#574c3f] leading-relaxed">
            {character.birthProvince.flavor}
            {character.karmaBoostUsed > 0 && (
              <span className="text-[#2d7a5e] font-medium">
                {' '}· มีแต้มบุญสะสมจากชาติก่อนหนุนนำ ({character.karmaBoostUsed} แต้ม)
              </span>
            )}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="bg-[#f0e8d6] p-3 border border-[#c9bea6]">
              <div className="text-xs text-[#615547]">สุขภาพ</div>
              <div className="font-num text-xl font-bold text-[#211c17] mt-0.5">{character.stats.health}</div>
            </div>
            <div className="bg-[#f0e8d6] p-3 border border-[#c9bea6]">
              <div className="text-xs text-[#615547]">ความสุข</div>
              <div className="font-num text-xl font-bold text-[#211c17] mt-0.5">{character.stats.happiness}</div>
            </div>
            <div className="bg-[#f0e8d6] p-3 border border-[#c9bea6]">
              <div className="text-xs text-[#615547]">ทักษะ</div>
              <div className="font-num text-xl font-bold text-[#211c17] mt-0.5">{character.stats.skill}</div>
            </div>
            <div className="bg-[#f0e8d6] p-3 border border-[#c9bea6]">
              <div className="text-xs text-[#615547]">เส้นสาย</div>
              <div className="font-num text-xl font-bold text-[#211c17] mt-0.5">{character.stats.connections}</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {character.generation === 1 && (
              <button
                type="button"
                onClick={onReroll}
                className="sm:w-auto min-h-[46px] px-5 py-2.5 bg-[#efe7d6] hover:bg-[#e4d9c0] text-[#211c17] text-sm font-semibold pixel-btn flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>สุ่มตัวตนใหม่</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBeginLife}
              className="flex-1 min-h-[48px] px-6 py-3 bg-[#d98a1f] hover:bg-[#c57a16] text-[#1c1610] font-display text-base font-bold pixel-btn flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>ออกเดินทางใช้ชีวิต</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============== ACTIVE PLAY SCREEN ============== */
interface ActivePlayViewProps {
  character: Character;
  currentEvent: GameEvent;
  scene: SceneKey;
  lastFeedback: {title: string; detail: string; tone: string} | null;
  onChoose: (choice: EventChoice) => void;
}

export function ActivePlayView({
  character,
  currentEvent,
  scene,
  lastFeedback,
  onChoose,
}: ActivePlayViewProps) {
  const finance = getAnnualFinanceSnapshot(character);
  const inDebt = character.stats.money < 0;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* LEFT COLUMN: Pixel Diorama & Core Stats */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-16">
          <PixelSceneStage character={character} scene={scene} />

          <div className="pixel-panel p-4 sm:p-5 space-y-4">
            {/* Money Row */}
            <div className="flex items-baseline justify-between gap-3 border-b border-[#dfd5c0] pb-3">
              <div>
                <div className="text-xs text-[#615547]">
                  {inDebt ? 'สถานะการเงิน · เป็นหนี้' : 'เงินสดและเงินออม'}
                </div>
                <div
                  className={`font-num text-2xl sm:text-3xl font-bold leading-tight mt-0.5 ${
                    inDebt ? 'text-[#b53e32]' : 'text-[#211c17]'
                  }`}
                >
                  {formatBaht(character.stats.money)}
                </div>
              </div>
              {character.age >= 18 && character.career !== 'prison' && (
                <div className="text-right text-xs text-[#615547] font-num">
                  <div>รายรับ {formatBaht(character.monthlyIncome)}/ด.</div>
                  <div className={finance.annualNet >= 0 ? 'text-[#2d7a5e]' : 'text-[#b53e32]'}>
                    สุทธิ {finance.annualNet >= 0 ? '+' : ''}
                    {formatBaht(finance.annualNet)}/ปี
                  </div>
                </div>
              )}
            </div>

            {/* 4 Visible Core Stats */}
            <div className="space-y-3">
              <StatBar
                label="สุขภาพ"
                value={character.stats.health}
                barColor="#2d8a7e"
                critical={character.stats.health <= 25}
                note="0 = เสียชีวิต"
              />
              <StatBar
                label="ความสุข"
                value={character.stats.happiness}
                barColor="#d98a1f"
                critical={character.stats.happiness <= 20}
              />
              <StatBar
                label="ทักษะ"
                value={character.stats.skill}
                barColor="#3d6fa8"
              />
              <StatBar
                label="เส้นสาย"
                value={character.stats.connections}
                barColor="#7d5ba6"
              />
            </div>

            {/* Quiet profile metadata */}
            <div className="border-t border-[#dfd5c0] pt-3 space-y-1 text-xs text-[#574c3f]">
              <div className="flex justify-between gap-2">
                <span>การศึกษา</span>
                <span className="font-medium text-[#211c17] text-right">
                  {character.education !== 'กำลังเติบโต'
                    ? character.education
                    : getSchoolName(character.schoolTier)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span>ครอบครัว</span>
                <span className="font-medium text-[#211c17] text-right">
                  {character.married ? 'สมรสแล้ว' : 'โสด'}
                  {character.children.length > 0 ? ` · ลูก ${character.children.length} คน` : ''}
                  {character.hasStudentLoan ? ' · กยศ.' : ''}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span>บุญ / บาป</span>
                <span className="text-[#786b5c] italic">ซ่อนไว้จนวาระสุดท้าย</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Current Event Decision & Life Log */}
        <div className="lg:col-span-7 space-y-5">
          {/* Brief Feedback Strip from previous choice */}
          {lastFeedback && (
            <div
              className={`px-4 py-3 border-2 text-sm ${
                lastFeedback.tone === 'crime' || lastFeedback.tone === 'bad'
                  ? 'bg-[#fcece9] border-[#b53e32] text-[#4e1c16]'
                  : lastFeedback.tone === 'good' || lastFeedback.tone === 'milestone'
                    ? 'bg-[#e8f4f0] border-[#2d8a7e] text-[#173e38]'
                    : 'bg-[#f4ecdc] border-[#8b7a62] text-[#2e261e]'
              }`}
            >
              <div className="font-semibold">{lastFeedback.title}</div>
              <div className="text-xs opacity-90 mt-0.5">{lastFeedback.detail}</div>
            </div>
          )}

          {/* Event Prompt Card */}
          <div className="pixel-panel p-5 sm:p-7 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#615547]">
                <span className="font-semibold text-[#9e6b09]">{currentEvent.category}</span>
                <span aria-hidden="true">·</span>
                <span>อายุ {character.age} ปี</span>
                {currentEvent.isMilestone && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#211c17]">จุดเปลี่ยนสำคัญ</span>
                  </>
                )}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#211c17] leading-snug">
                {currentEvent.title}
              </h2>
              <p className="text-sm sm:text-base text-[#463c31] leading-relaxed">
                {currentEvent.description}
              </p>
            </div>

            {/* Choice Buttons */}
            <div className="space-y-2.5 pt-1">
              {currentEvent.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  disabled={choice.disabled}
                  onClick={() => onChoose(choice)}
                  className={`w-full min-h-[54px] px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    choice.isGreyOption
                      ? 'bg-[#2a2530] hover:bg-[#383040] text-[#f6eee3] border-2 border-[#141118] shadow-[0_2px_0_#141118] transition-colors'
                      : 'pixel-choice'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-sm sm:text-base font-semibold leading-snug">
                      {choice.label}
                    </div>
                    {(choice.hint || choice.disabledReason) && (
                      <div
                        className={`text-xs ${
                          choice.isGreyOption
                            ? 'text-[#f2a88c]'
                            : choice.disabled
                              ? 'text-[#b53e32]'
                              : 'text-[#6a5d4f]'
                        }`}
                      >
                        {choice.disabled && choice.disabledReason
                          ? choice.disabledReason
                          : choice.hint}
                      </div>
                    )}
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 shrink-0 ${
                      choice.isGreyOption ? 'text-[#ffd166]' : 'text-[#8c7b66]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Life Log Timeline */}
          <div className="pixel-panel-dark p-4 sm:p-5 space-y-3">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-base font-bold text-[#f4efe4]">
                บันทึกเรื่องราวชีวิต
              </h3>
              <span className="text-xs text-[#b8b2a6] font-num">
                {character.timeline.length} เหตุการณ์
              </span>
            </div>
            <div className="max-h-64 overflow-y-auto divide-y divide-[#343a54] pr-1">
              {character.timeline.slice(0, 12).map((entry) => (
                <div key={entry.id} className="py-2.5 flex gap-3 text-sm">
                  <div className="font-num text-xs text-[#ffd166] w-14 shrink-0 pt-0.5">
                    {entry.age} ปี
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`font-medium leading-snug ${
                        entry.tone === 'crime'
                          ? 'text-[#ff9c87]'
                          : entry.tone === 'milestone'
                            ? 'text-[#ffd166]'
                            : entry.tone === 'good'
                              ? 'text-[#86d8cb]'
                              : 'text-[#f4efe4]'
                      }`}
                    >
                      {entry.title}
                    </div>
                    <div className="text-xs text-[#b8b2a6] mt-0.5 leading-relaxed">
                      {entry.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============== FUNERAL / END-OF-LIFE SCREEN ============== */
interface FuneralScreenProps {
  character: Character;
  onSelectFuneral: (option: FuneralOption) => void;
}

export function FuneralScreen({character, onSelectFuneral}: FuneralScreenProps) {
  const options = getFuneralOptions(character.religion);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="pixel-panel overflow-hidden">
        <div className="relative h-44 sm:h-52 overflow-hidden border-b-2 border-[#211c17]">
          <img
            src={SCENE_IMAGES.temple}
            alt="ฉากลานวัดยามค่ำ"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover pixel-art"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10121e]/92 via-[#10121e]/40 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-[#fffaf0]">
            <p className="text-xs text-[#ffd166]">
              วาระสุดท้าย · พ.ศ. {character.birthYearBE + character.age}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              {character.fullName} สิ้นอายุขัยในวัย {character.age} ปี
            </h2>
            <p className="text-sm text-[#e0d8c8] mt-1">
              สาเหตุ: {character.causeOfDeath ?? 'ชราภาพอย่างสงบ'} · เงินคงเหลือ{' '}
              <span className="font-num font-semibold">{formatBaht(character.stats.money)}</span>
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div>
            <h3 className="font-display text-lg font-bold text-[#211c17]">
              เลือกรายละเอียดการจัดงานในวาระสุดท้าย
            </h3>
            <p className="text-sm text-[#574c3f] mt-1">
              หากเงินคงเหลือไม่พอ ญาติพี่น้องและชุมชนจะช่วยกันจัดพิธีตามกำลัง
              ก่อนเปิดเผยบัญชีบุญ-บาปที่สะสมมาทั้งชีวิต
            </p>
          </div>

          <div className="space-y-3">
            {options.map((opt) => {
              const cannotAffordFully = character.stats.money < opt.cost && opt.cost > 0;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectFuneral(opt)}
                  className="w-full min-h-[60px] p-4 pixel-choice text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-semibold text-[#211c17]">{opt.title}</span>
                      <span className="text-xs text-[#9e6b09]">{opt.tag}</span>
                    </div>
                    <p className="text-xs text-[#574c3f] leading-relaxed">{opt.description}</p>
                    {cannotAffordFully && (
                      <p className="text-xs text-[#b53e32]">
                        เงินส่วนตัวไม่พอ (ชุมชน/ญาติจะช่วยออกค่าใช้จ่ายให้)
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-num text-sm font-bold text-[#211c17]">
                      {opt.cost === 0 ? 'ฟรี' : formatBaht(opt.cost)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============== SUMMARY & KARMA REVEAL SCREEN ============== */
interface SummaryScreenProps {
  summary: LifeSummary;
  onContinueAsChild: () => void;
  onReincarnate: () => void;
  onFreshStart: () => void;
  onOpenHistory: () => void;
}

export function SummaryScreen({
  summary,
  onContinueAsChild,
  onReincarnate,
  onFreshStart,
  onOpenHistory,
}: SummaryScreenProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="pixel-panel overflow-hidden">
        {/* Header Banner */}
        <div className="relative h-44 sm:h-52 overflow-hidden border-b-2 border-[#211c17]">
          <img
            src={SCENE_IMAGES.temple}
            alt="สรุปเรื่องราวชีวิต"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover pixel-art"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10121e]/92 via-[#10121e]/40 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-[#fffaf0]">
            <p className="text-xs text-[#ffd166]">
              สรุปชีวิต · รุ่นที่ {summary.generation} · พ.ศ. {summary.birthYearBE}–{summary.deathYearBE}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">
              “{summary.epitaph}”
            </h2>
            <p className="text-sm text-[#e4dccd] mt-1">{summary.epitaphDesc}</p>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Key Outcomes Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#f0e8d6] border border-[#c9bea6] p-4">
              <div className="text-xs text-[#615547]">อายุขัย</div>
              <div className="font-num text-2xl font-bold text-[#211c17] mt-1">
                {summary.age} ปี
              </div>
              <div className="text-xs text-[#615547] mt-0.5 truncate">{summary.provinceName}</div>
            </div>
            <div className="bg-[#f0e8d6] border border-[#c9bea6] p-4">
              <div className="text-xs text-[#615547]">แขกในงานศพ</div>
              <div className="font-num text-2xl font-bold text-[#211c17] mt-1 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#615547]" />
                <span>{summary.funeralGuests.toLocaleString('th-TH')}</span>
              </div>
              <div className="text-xs text-[#615547] mt-0.5 truncate">{summary.funeralTitle}</div>
            </div>
            <div className="bg-[#f0e8d6] border border-[#c9bea6] p-4">
              <div className="text-xs text-[#615547]">ทรัพย์สินสุทธิ</div>
              <div
                className={`font-num text-xl sm:text-2xl font-bold mt-1 ${
                  summary.finalMoney < 0 ? 'text-[#b53e32]' : 'text-[#211c17]'
                }`}
              >
                {formatBaht(summary.finalMoney)}
              </div>
              <div className="text-xs text-[#615547] mt-0.5 truncate">{summary.careerTitle}</div>
            </div>
            <div className="bg-[#f0e8d6] border border-[#c9bea6] p-4">
              <div className="text-xs text-[#615547]">คะแนนบุญสุทธิ</div>
              <div
                className={`font-num text-2xl font-bold mt-1 ${
                  summary.netKarma >= 0 ? 'text-[#2d7a5e]' : 'text-[#b53e32]'
                }`}
              >
                {summary.netKarma >= 0 ? `+${summary.netKarma}` : summary.netKarma}
              </div>
              <div className="text-xs text-[#615547] mt-0.5">
                บุญ +{summary.meritTotal} · บาป -{summary.sinTotal}
              </div>
            </div>
          </div>

          {/* Two columns: Hidden Karma Reveal & Funeral Guest Explanation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#d8ceb8] pt-5">
            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-[#211c17]">
                เปิดเผยบัญชีบุญ – บาป (ที่ซ่อนไว้ตลอดชีวิต)
              </h3>
              {summary.karmaHighlights.length > 0 ? (
                <div className="divide-y divide-[#e2d8c5] text-sm">
                  {summary.karmaHighlights.map((k, idx) => (
                    <div key={`${k.age}-${idx}`} className="py-2 flex items-baseline justify-between gap-3">
                      <div className="text-[#3d342a]">
                        <span className="font-num text-xs text-[#7c6e5c] mr-2">{k.age} ปี</span>
                        <span>{k.label}</span>
                      </div>
                      <span
                        className={`font-num font-bold shrink-0 ${
                          k.delta >= 0 ? 'text-[#2d7a5e]' : 'text-[#b53e32]'
                        }`}
                      >
                        {k.delta >= 0 ? `+${k.delta}` : k.delta}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#615547]">ใช้ชีวิตเรียบง่าย ไม่มีกรรมหนักหรือบุญใหญ่โดดเด่น</p>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-[#211c17]">
                เบื้องหลังงานศพและเส้นทางชีวิต
              </h3>
              <p className="text-sm text-[#4c4135] leading-relaxed">
                {summary.guestFactors.join(' · ')}
              </p>
              <div className="divide-y divide-[#e2d8c5] text-sm pt-1">
                {summary.timelineHighlights.map((t) => (
                  <div key={t.id} className="py-2">
                    <span className="font-num text-xs text-[#9e6b09] mr-2">{t.age} ปี</span>
                    <span className="font-medium text-[#211c17]">{t.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rebirth Action Controls */}
          <div className="border-t border-[#d8ceb8] pt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {summary.hasChild ? (
              <button
                type="button"
                onClick={onContinueAsChild}
                className="min-h-[48px] px-4 py-3 bg-[#d98a1f] hover:bg-[#c57a16] text-[#1c1610] font-display text-sm sm:text-base font-bold pixel-btn cursor-pointer"
              >
                เล่นต่อเป็นรุ่นลูก
              </button>
            ) : (
              <button
                type="button"
                onClick={onReincarnate}
                className="min-h-[48px] px-4 py-3 bg-[#d98a1f] hover:bg-[#c57a16] text-[#1c1610] font-display text-sm sm:text-base font-bold pixel-btn cursor-pointer"
              >
                ไปเกิดใหม่ในชาติหน้า
              </button>
            )}

            {summary.hasChild && (
              <button
                type="button"
                onClick={onReincarnate}
                className="min-h-[48px] px-4 py-3 bg-[#2d8a7e] hover:bg-[#247369] text-[#fffaf0] text-sm font-semibold pixel-btn cursor-pointer"
              >
                ไปเกิดใหม่ (ใช้บุญสะสม)
              </button>
            )}

            <button
              type="button"
              onClick={onFreshStart}
              className="min-h-[48px] px-4 py-3 bg-[#efe7d6] hover:bg-[#e3d7be] text-[#211c17] text-sm font-semibold pixel-btn cursor-pointer"
            >
              เริ่มรอบใหม่แบบสุ่มล้วน
            </button>

            <button
              type="button"
              onClick={onOpenHistory}
              className="sm:col-span-3 min-h-[42px] px-4 py-2 text-sm text-[#574c3f] hover:text-[#211c17] underline underline-offset-4 cursor-pointer"
            >
              เปิดดูบันทึกรวมชาติภพทั้งหมด
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============== TOP COMPACT BAR ============== */
interface TopBarProps {
  showReset: boolean;
  muted: boolean;
  hasHistory: boolean;
  onToggleMute: () => void;
  onOpenHistory: () => void;
  onResetToTitle: () => void;
}

export function TopBar({
  showReset,
  muted,
  hasHistory,
  onToggleMute,
  onOpenHistory,
  onResetToTitle,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#171925]/95 backdrop-blur-sm border-b-2 border-[#0f111a] px-4 sm:px-6 flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={onResetToTitle}
        className="font-display text-lg font-bold tracking-tight text-[#ffd166] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#ffe191] transition-colors"
      >
        1 ใน 65 ล้าน
      </button>

      <div className="flex items-center gap-2 shrink-0">
        {hasHistory && (
          <button
            type="button"
            onClick={onOpenHistory}
            className="min-h-[40px] px-3 text-xs sm:text-sm text-[#e8e1d3] hover:text-[#ffd166] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            บันทึกชีวิต
          </button>
        )}
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'เปิดเสียงประกอบ' : 'ปิดเสียงประกอบ'}
          className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#e8e1d3] hover:text-[#ffd166] cursor-pointer transition-colors"
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
        {showReset && (
          <button
            type="button"
            onClick={onResetToTitle}
            className="min-h-[40px] px-3.5 text-xs sm:text-sm font-semibold bg-[#d98a1f] hover:bg-[#c57a16] text-[#1c1610] pixel-btn whitespace-nowrap shrink-0 cursor-pointer"
          >
            เริ่มใหม่
          </button>
        )}
      </div>
    </header>
  );
}

/* ============== HISTORY MODAL ============== */
interface HistoryModalProps {
  meta: PersistentMeta;
  onClose: () => void;
}

export function HistoryModal({meta, onClose}: HistoryModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#0b0d14]/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="บันทึกรวมชาติภพ"
    >
      <div className="pixel-panel w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
        <div className="p-4 sm:p-5 border-b-2 border-[#211c17] flex items-center justify-between gap-4 bg-[#f0e8d6]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#211c17]">
              บันทึกรวมชาติภพ
            </h2>
            <p className="text-xs text-[#574c3f] font-num mt-0.5">
              ผ่านชีวิต {meta.totalLives} รอบ · บุญสะสม {meta.karmaBank} · อายุยืนสุด {meta.longestLife} ปี
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#211c17] hover:bg-[#e1d6be] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto divide-y divide-[#dfd5c0]">
          {meta.pastLives.length === 0 ? (
            <p className="text-sm text-[#615547] py-6 text-center">
              ยังไม่มีบันทึกชีวิตที่ผ่านมา ลองเล่นจนจบสักหนึ่งรอบ
            </p>
          ) : (
            meta.pastLives.map((life) => (
              <div key={life.id} className="py-3.5 space-y-1">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="font-semibold text-[#211c17]">
                    “{life.epitaph}” · {life.nickname}
                  </div>
                  <div
                    className={`font-num text-sm font-bold shrink-0 ${
                      life.netKarma >= 0 ? 'text-[#2d7a5e]' : 'text-[#b53e32]'
                    }`}
                  >
                    บุญ {life.netKarma >= 0 ? `+${life.netKarma}` : life.netKarma}
                  </div>
                </div>
                <div className="text-xs text-[#615547]">
                  {life.provinceName} · {life.age} ปี · {life.careerTitle} · แขกงานศพ {life.funeralGuests} คน ·{' '}
                  <span className="font-num">{formatBaht(life.finalMoney)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
