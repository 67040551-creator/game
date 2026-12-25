export type RegionName =
  | 'กรุงเทพฯ และปริมณฑล'
  | 'ภาคกลาง'
  | 'ภาคเหนือ'
  | 'ภาคอีสาน'
  | 'ภาคตะวันออก'
  | 'ภาคตะวันตก'
  | 'ภาคใต้';

export type EconomicTier = 1 | 2 | 3; // 1 = เมืองใหญ่/เศรษฐกิจสูง, 2 = เมืองรอง, 3 = ชนบท/รายได้เฉลี่ยต่ำ

export interface Province {
  id: string;
  name: string;
  region: RegionName;
  population: number; // Estimated resident count scaling to ~65M
  tier: EconomicTier;
  flavor: string;
}

export type Gender = 'male' | 'female';

export type Religion = 'พุทธ' | 'อิสลาม' | 'คริสต์' | 'อื่นๆ';

export type WealthClass =
  | 'ยากจนมาก'
  | 'รายได้น้อย'
  | 'ปานกลาง'
  | 'มีอันจะกิน'
  | 'ร่ำรวย';

export type CaregiverType =
  | 'พ่อแม่พร้อมหน้า'
  | 'แม่เลี้ยงเดี่ยว'
  | 'พ่อเลี้ยงเดี่ยว'
  | 'ปู่ย่าตายาย'
  | 'ญาติพี่น้อง'
  | 'สถานสงเคราะห์';

export type EducationLevel =
  | 'กำลังเติบโต'
  | 'ประถมศึกษา'
  | 'มัธยมศึกษา'
  | 'ปวช./ปวส.'
  | 'ปริญญาตรี (ราชภัฏ/ทั่วไป)'
  | 'ปริญญาตรี (ม.รัฐชั้นนำ)'
  | 'ปริญญาตรี (ม.เอกชน)'
  | 'ออกกลางคันเพื่อทำงาน';

export type SchoolTier =
  | 'local'
  | 'provincial'
  | 'elite_public'
  | 'private'
  | 'international';

export type ChildEduPlan = 'local' | 'private' | 'international' | 'none';

export type CareerTrack =
  | 'student'
  | 'unemployed'
  | 'farmer'
  | 'retail_factory'
  | 'technician'
  | 'office'
  | 'civil_servant'
  | 'medical'
  | 'tech_engineer'
  | 'business'
  | 'creator'
  | 'crime_gambling'
  | 'crime_loan'
  | 'crime_smuggle'
  | 'retired'
  | 'prison';

export interface Stats {
  health: number; // 0..100
  happiness: number; // 0..100
  skill: number; // 0..100
  connections: number; // 0..100
  money: number; // Baht (negative = debt)
}

export interface KarmaRecord {
  age: number;
  label: string;
  delta: number; // positive = บุญ, negative = บาป
}

export interface TimelineEntry {
  id: string;
  age: number;
  yearBE: number;
  title: string;
  detail: string;
  tone: 'neutral' | 'good' | 'bad' | 'crime' | 'milestone';
}

export interface ChildProfile {
  name: string;
  nickname: string;
  gender: Gender;
  birthAgeOfParent: number;
  eduPlan: ChildEduPlan;
  skillBonus: number;
  connectionBonus: number;
}

export interface Character {
  id: string;
  generation: number;
  fullName: string;
  nickname: string;
  gender: Gender;
  religion: Religion;
  birthProvince: Province;
  currentProvince: Province;
  caregiver: CaregiverType;
  wealthClass: WealthClass;
  startingFamilyMoney: number;
  birthYearBE: number;
  age: number;
  stats: Stats;
  karma: number; // HIDDEN until game over
  karmaLog: KarmaRecord[];
  schoolTier: SchoolTier | null;
  education: EducationLevel;
  career: CareerTrack;
  careerTitle: string;
  monthlyIncome: number;
  isGreyPath: boolean;
  prisonYearsLeft: number;
  hasStudentLoan: boolean;
  married: boolean;
  spouseName: string | null;
  children: ChildProfile[];
  parentsAlive: boolean;
  retired: boolean;
  alive: boolean;
  causeOfDeath: string | null;
  timeline: TimelineEntry[];
  seenEvents: string[];
  karmaBoostUsed: number;
  inheritedFromParent: number;
}

export type SceneKey = 'hero' | 'childhood' | 'school' | 'work' | 'temple';

export interface StatDelta {
  health?: number;
  happiness?: number;
  skill?: number;
  connections?: number;
  money?: number;
  karma?: number;
  karmaReason?: string;
}

export interface EventOutcome {
  logTitle: string;
  logDetail: string;
  tone: TimelineEntry['tone'];
  delta?: StatDelta;
  customApply?: (char: Character) => Character;
}

export interface EventChoice {
  id: string;
  label: string;
  hint?: string; // Short consequence/cost clue shown to player (never revealing karma!)
  cost?: number; // Highlighted Baht cost
  disabled?: boolean;
  disabledReason?: string;
  isGreyOption?: boolean;
  resolve: (char: Character) => EventOutcome;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  category: 'วัยเด็ก' | 'วัยเรียน' | 'อาชีพ' | 'ครอบครัว' | 'สังคม' | 'สายสีเทา' | 'สุขภาพ' | 'เรือนจำ' | 'วัยชรา' | 'การเงิน';
  scene: SceneKey;
  isMilestone?: boolean;
  choices: EventChoice[];
}

export interface FuneralOption {
  id: string;
  title: string;
  description: string;
  cost: number;
  guestMultiplier: number;
  karmaDelta: number;
  karmaReason: string;
  tag: string;
}

export interface LifeSummary {
  id: string;
  generation: number;
  fullName: string;
  nickname: string;
  gender: Gender;
  provinceName: string;
  region: RegionName;
  wealthClass: WealthClass;
  religion: Religion;
  age: number;
  birthYearBE: number;
  deathYearBE: number;
  education: EducationLevel;
  careerTitle: string;
  causeOfDeath: string;
  finalMoney: number;
  funeralTitle: string;
  funeralGuests: number;
  guestFactors: string[];
  meritTotal: number;
  sinTotal: number;
  netKarma: number;
  karmaHighlights: KarmaRecord[];
  epitaph: string;
  epitaphDesc: string;
  hasChild: boolean;
  wasGreyPath: boolean;
  timelineHighlights: TimelineEntry[];
}

export interface PersistentMeta {
  totalLives: number;
  karmaBank: number;
  bestMoney: number;
  longestLife: number;
  pastLives: LifeSummary[];
}

export type GamePhase = 'title' | 'birth' | 'playing' | 'funeral' | 'summary';
