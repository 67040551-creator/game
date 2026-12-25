import {generateThaiName} from './names';
import {rollProvinceWeighted} from './provinces';
import {
  CareerTrack,
  CaregiverType,
  Character,
  ChildEduPlan,
  ChildProfile,
  EducationLevel,
  EventOutcome,
  FuneralOption,
  GameEvent,
  Gender,
  KarmaRecord,
  LifeSummary,
  PersistentMeta,
  Province,
  Religion,
  SceneKey,
  SchoolTier,
  StatDelta,
  TimelineEntry,
  WealthClass,
} from './types';

export const SCENE_IMAGES: Record<SceneKey, string> = {
  hero: '/src/assets/images/hero_thailand_pixel_1798195498663.jpg',
  childhood: '/src/assets/images/scene_childhood_pixel_1798195498450.jpg',
  school: '/src/assets/images/scene_school_pixel_1798195498685.jpg',
  work: '/src/assets/images/scene_city_work_pixel_1798195499689.jpg',
  temple: '/src/assets/images/scene_temple_twilight_pixel_1798195499017.jpg',
};

const STORAGE_KEY = 'one_in_65m_meta_v1';

export function clamp(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function formatBaht(amount: number): string {
  const rounded = Math.round(amount);
  const abs = Math.abs(rounded).toLocaleString('th-TH');
  return rounded < 0 ? `-฿${abs}` : `฿${abs}`;
}

export function loadPersistentMeta(): PersistentMeta {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {totalLives: 0, karmaBank: 0, bestMoney: 0, longestLife: 0, pastLives: []};
    }
    const parsed = JSON.parse(raw) as Partial<PersistentMeta>;
    return {
      totalLives: typeof parsed.totalLives === 'number' ? parsed.totalLives : 0,
      karmaBank: typeof parsed.karmaBank === 'number' ? parsed.karmaBank : 0,
      bestMoney: typeof parsed.bestMoney === 'number' ? parsed.bestMoney : 0,
      longestLife: typeof parsed.longestLife === 'number' ? parsed.longestLife : 0,
      pastLives: Array.isArray(parsed.pastLives) ? parsed.pastLives.slice(0, 20) : [],
    };
  } catch {
    return {totalLives: 0, karmaBank: 0, bestMoney: 0, longestLife: 0, pastLives: []};
  }
}

export function savePersistentMeta(meta: PersistentMeta): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // ignore storage quota failures
  }
}

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function rollReligion(province: Province): Religion {
  const deepSouth = ['nwt', 'ptn', 'yli', 'stn'].includes(province.id);
  const r = Math.random();
  if (deepSouth) {
    if (r < 0.72) return 'อิสลาม';
    if (r < 0.98) return 'พุทธ';
    return 'คริสต์';
  }
  if (r < 0.925) return 'พุทธ';
  if (r < 0.975) return 'อิสลาม';
  if (r < 0.991) return 'คริสต์';
  return 'อื่นๆ';
}

function rollCaregiver(wealth: WealthClass): CaregiverType {
  const r = Math.random();
  if (wealth === 'ร่ำรวย') {
    return r < 0.84 ? 'พ่อแม่พร้อมหน้า' : r < 0.93 ? 'แม่เลี้ยงเดี่ยว' : 'ปู่ย่าตายาย';
  }
  if (r < 0.56) return 'พ่อแม่พร้อมหน้า';
  if (r < 0.72) return 'แม่เลี้ยงเดี่ยว';
  if (r < 0.78) return 'พ่อเลี้ยงเดี่ยว';
  if (r < 0.92) return 'ปู่ย่าตายาย';
  if (r < 0.975) return 'ญาติพี่น้อง';
  return 'สถานสงเคราะห์';
}

function rollWealthClass(tier: 1 | 2 | 3, karmaBoost: number): WealthClass {
  // Subtle karma nudge: positive karmaBank shifts probability slightly upward
  const shift = Math.min(0.14, Math.max(-0.08, karmaBoost * 0.002));
  const tierShift = tier === 1 ? 0.08 : tier === 2 ? 0.02 : -0.05;
  const r = Math.min(0.999, Math.max(0.001, Math.random() + shift + tierShift));
  if (r < 0.24) return 'ยากจนมาก';
  if (r < 0.58) return 'รายได้น้อย';
  if (r < 0.84) return 'ปานกลาง';
  if (r < 0.955) return 'มีอันจะกิน';
  return 'ร่ำรวย';
}

function getStartingFamilyMoney(wealth: WealthClass, tier: 1 | 2 | 3): number {
  const mult = tier === 1 ? 1.25 : tier === 2 ? 1.0 : 0.8;
  switch (wealth) {
    case 'ยากจนมาก':
      return Math.round((2000 + Math.random() * 13000) * mult);
    case 'รายได้น้อย':
      return Math.round((20000 + Math.random() * 45000) * mult);
    case 'ปานกลาง':
      return Math.round((90000 + Math.random() * 180000) * mult);
    case 'มีอันจะกิน':
      return Math.round((450000 + Math.random() * 900000) * mult);
    case 'ร่ำรวย':
      return Math.round((3000000 + Math.random() * 9000000) * mult);
  }
}

export function getWealthLabelColor(wealth: WealthClass): string {
  switch (wealth) {
    case 'ยากจนมาก':
      return 'text-[#b53e32]';
    case 'รายได้น้อย':
      return 'text-[#b8671c]';
    case 'ปานกลาง':
      return 'text-[#31687a]';
    case 'มีอันจะกิน':
      return 'text-[#2d7a5e]';
    case 'ร่ำรวย':
      return 'text-[#9e6b09]';
  }
}

export function generateCharacter(options?: {
  karmaBoost?: number;
  fromParent?: Character;
  child?: ChildProfile;
}): Character {
  const birthYearBE = 2545 + Math.floor(Math.random() * 20); // 2545-2564 (2002-2021)

  if (options?.fromParent && options?.child) {
    const parent = options.fromParent;
    const child = options.child;
    const surname = parent.fullName.split(' ')[1] ?? '';
    const inherited = parent.stats.money > 0 ? Math.round(parent.stats.money * 0.65) : 0;
    const wealthClass: WealthClass =
      inherited >= 3000000
        ? 'ร่ำรวย'
        : inherited >= 500000
          ? 'มีอันจะกิน'
          : inherited >= 120000
            ? 'ปานกลาง'
            : inherited >= 25000
              ? 'รายได้น้อย'
              : 'ยากจนมาก';

    const char: Character = {
      id: uid(),
      generation: parent.generation + 1,
      fullName: `${child.name} ${surname}`.trim(),
      nickname: child.nickname,
      gender: child.gender,
      religion: parent.religion,
      birthProvince: parent.currentProvince,
      currentProvince: parent.currentProvince,
      caregiver: parent.married ? 'พ่อแม่พร้อมหน้า' : 'แม่เลี้ยงเดี่ยว',
      wealthClass,
      startingFamilyMoney: inherited,
      birthYearBE: parent.birthYearBE + child.birthAgeOfParent,
      age: 0,
      stats: {
        health: clamp(78 + Math.floor(Math.random() * 14)),
        happiness: clamp(74 + Math.floor(Math.random() * 16)),
        skill: clamp(14 + child.skillBonus + Math.floor(Math.random() * 8)),
        connections: clamp(12 + child.connectionBonus + Math.floor(Math.random() * 8)),
        money: inherited,
      },
      karma: 0,
      karmaLog: [],
      schoolTier: null,
      education: 'กำลังเติบโต',
      career: 'student',
      careerTitle: 'ทารก / วัยเตาะแตะ',
      monthlyIncome: 0,
      isGreyPath: false,
      prisonYearsLeft: 0,
      hasStudentLoan: false,
      married: false,
      spouseName: null,
      children: [],
      parentsAlive: true,
      retired: false,
      alive: true,
      causeOfDeath: null,
      timeline: [
        {
          id: uid(),
          age: 0,
          yearBE: parent.birthYearBE + child.birthAgeOfParent,
          title: `รุ่นที่ ${parent.generation + 1} ลืมตาดูโลก`,
          detail: `เกิดที่${parent.currentProvince.name} รับมรดกจากรุ่นก่อน ${formatBaht(inherited)}`,
          tone: 'milestone',
        },
      ],
      seenEvents: [],
      karmaBoostUsed: 0,
      inheritedFromParent: inherited,
    };
    return char;
  }

  const province = rollProvinceWeighted();
  const gender: Gender = Math.random() < 0.49 ? 'male' : 'female';
  const religion = rollReligion(province);
  const karmaBoost = options?.karmaBoost ?? 0;
  const wealthClass = rollWealthClass(province.tier, karmaBoost);
  const caregiver = rollCaregiver(wealthClass);
  const startingMoney = getStartingFamilyMoney(wealthClass, province.tier);
  const {fullName, nickname} = generateThaiName(gender, religion);

  const baseHealth = wealthClass === 'ยากจนมาก' ? 68 : wealthClass === 'ร่ำรวย' ? 86 : 76;
  const baseHappiness = caregiver === 'สถานสงเคราะห์' ? 54 : wealthClass === 'ยากจนมาก' ? 60 : 72;
  const baseConn = wealthClass === 'ร่ำรวย' ? 36 : wealthClass === 'มีอันจะกิน' ? 22 : wealthClass === 'ปานกลาง' ? 12 : 6;
  const baseSkill = wealthClass === 'ร่ำรวย' ? 18 : wealthClass === 'มีอันจะกิน' ? 13 : 8;

  const char: Character = {
    id: uid(),
    generation: 1,
    fullName,
    nickname,
    gender,
    religion,
    birthProvince: province,
    currentProvince: province,
    caregiver,
    wealthClass,
    startingFamilyMoney: startingMoney,
    birthYearBE,
    age: 0,
    stats: {
      health: clamp(baseHealth + Math.floor(Math.random() * 14)),
      happiness: clamp(baseHappiness + Math.floor(Math.random() * 16)),
      skill: clamp(baseSkill + Math.floor(Math.random() * 8)),
      connections: clamp(baseConn + Math.floor(Math.random() * 8)),
      money: startingMoney,
    },
    karma: 0,
    karmaLog: [],
    schoolTier: null,
    education: 'กำลังเติบโต',
    career: 'student',
    careerTitle: 'ทารก / วัยเตาะแตะ',
    monthlyIncome: 0,
    isGreyPath: false,
    prisonYearsLeft: 0,
    hasStudentLoan: false,
    married: false,
    spouseName: null,
    children: [],
    parentsAlive: caregiver !== 'สถานสงเคราะห์',
    retired: false,
    alive: true,
    causeOfDeath: null,
    timeline: [
      {
        id: uid(),
        age: 0,
        yearBE: birthYearBE,
        title: `ถือกำเนิดที่${province.name}`,
        detail: `ครอบครัว${wealthClass} · เลี้ยงดูโดย${caregiver} · ทุนตั้งต้น ${formatBaht(startingMoney)}`,
        tone: 'milestone',
      },
    ],
    seenEvents: [],
    karmaBoostUsed: karmaBoost,
    inheritedFromParent: 0,
  };

  if (karmaBoost > 0) {
    char.karmaLog.push({
      age: 0,
      label: 'บุญเก่าจากชาติก่อนหนุนนำ',
      delta: Math.min(20, Math.round(karmaBoost * 0.2)),
    });
  }

  return char;
}

export function getSceneForCharacter(char: Character): SceneKey {
  if (!char.alive) return 'temple';
  if (char.age >= 60 || char.retired) return 'temple';
  if (char.age < 6) return 'childhood';
  if (char.age < 22 && char.career === 'student') return 'school';
  return 'work';
}

export function getAgeStageLabel(age: number): string {
  if (age < 6) return 'วัยเยาว์';
  if (age < 12) return 'วัยประถม';
  if (age < 18) return 'วัยมัธยม';
  if (age < 23) return 'วัยเปลี่ยนผ่าน';
  if (age < 40) return 'วัยสร้างตัว';
  if (age < 60) return 'วัยกลางคน';
  return 'วัยชรา';
}

export function getSchoolCost(tier: SchoolTier): number {
  switch (tier) {
    case 'local':
      return 0;
    case 'provincial':
      return 8000;
    case 'elite_public':
      return 22000;
    case 'private':
      return 65000;
    case 'international':
      return 280000;
  }
}

export function getSchoolName(tier: SchoolTier | null): string {
  switch (tier) {
    case 'local':
      return 'โรงเรียนประจำตำบล';
    case 'provincial':
      return 'โรงเรียนรัฐประจำจังหวัด';
    case 'elite_public':
      return 'โรงเรียนรัฐชื่อดังในเมือง';
    case 'private':
      return 'โรงเรียนเอกชน';
    case 'international':
      return 'โรงเรียนนานาชาติ';
    default:
      return 'ยังไม่เข้าเรียน';
  }
}

function recordKarma(char: Character, delta: number | undefined, reason: string | undefined): void {
  if (!delta || delta === 0) return;
  char.karma += delta;
  char.karmaLog.push({
    age: char.age,
    label: reason ?? (delta > 0 ? 'การกระทำที่ดี' : 'การกระทำที่ผิดพลาด'),
    delta,
  });
}

function applyDelta(char: Character, delta?: StatDelta): void {
  if (!delta) return;
  if (delta.health) char.stats.health = clamp(char.stats.health + delta.health);
  if (delta.happiness) char.stats.happiness = clamp(char.stats.happiness + delta.happiness);
  if (delta.skill) char.stats.skill = clamp(char.stats.skill + delta.skill);
  if (delta.connections) char.stats.connections = clamp(char.stats.connections + delta.connections);
  if (delta.money) char.stats.money = Math.round(char.stats.money + delta.money);
  if (delta.karma) recordKarma(char, delta.karma, delta.karmaReason);
}

export function getAnnualFinanceSnapshot(char: Character): {
  annualIncome: number;
  annualLiving: number;
  annualChildrenCost: number;
  annualDebtInterest: number;
  annualNet: number;
} {
  const tierCost = char.currentProvince.tier === 1 ? 105000 : char.currentProvince.tier === 2 ? 78000 : 54000;
  let annualIncome = 0;
  let annualLiving = 0;

  if (char.age < 18 && char.career === 'student') {
    annualLiving = 0; // covered by family baseline
  } else if (char.career === 'prison') {
    annualIncome = 0;
    annualLiving = 0;
  } else if (char.career === 'student') {
    annualIncome = 24000; // allowance / part-time
    annualLiving = 42000;
  } else if (char.retired) {
    // Thai elderly allowance 600-1000 THB/month + small pension if civil servant
    annualIncome = char.monthlyIncome * 12;
    annualLiving = Math.round(tierCost * 0.65);
  } else {
    annualIncome = char.monthlyIncome * 12;
    annualLiving = tierCost + (char.married ? 36000 : 0);
  }

  let annualChildrenCost = 0;
  for (const child of char.children) {
    const childAge = char.age - child.birthAgeOfParent;
    if (childAge >= 0 && childAge < 22) {
      const eduCost =
        child.eduPlan === 'international'
          ? 160000
          : child.eduPlan === 'private'
            ? 55000
            : child.eduPlan === 'local'
              ? 18000
              : 10000;
      annualChildrenCost += eduCost;
    }
  }

  const loanPayment = char.hasStudentLoan && char.age >= 24 && char.age < 38 ? 14000 : 0;
  const annualDebtInterest = char.stats.money < 0 ? Math.round(Math.abs(char.stats.money) * 0.08) : 0;
  const annualNet = annualIncome - annualLiving - annualChildrenCost - loanPayment - annualDebtInterest;
  return {annualIncome, annualLiving, annualChildrenCost, annualDebtInterest, annualNet};
}

export function applyOutcomeAndAdvance(
  prevChar: Character,
  outcome: EventOutcome,
  yearsStep: number
): Character {
  let next: Character = {
    ...prevChar,
    stats: {...prevChar.stats},
    karmaLog: [...prevChar.karmaLog],
    timeline: [...prevChar.timeline],
    seenEvents: [...prevChar.seenEvents],
    children: prevChar.children.map((c) => ({...c})),
  };

  if (outcome.customApply) {
    next = outcome.customApply(next);
  }
  applyDelta(next, outcome.delta);

  next.timeline.unshift({
    id: uid(),
    age: next.age,
    yearBE: next.birthYearBE + next.age,
    title: outcome.logTitle,
    detail: outcome.logDetail,
    tone: outcome.tone,
  });

  // Advance years (apply finance, natural aging, career raises)
  if (next.stats.health > 0 && next.alive) {
    for (let i = 0; i < yearsStep; i++) {
      const finance = getAnnualFinanceSnapshot(next);
      if (next.age >= 18) {
        next.stats.money = Math.round(next.stats.money + finance.annualNet);
      }

      // Debt stress hurts happiness & health gently
      if (next.stats.money < -50000) {
        next.stats.happiness = clamp(next.stats.happiness - 2);
      }
      if (next.stats.money < -250000) {
        next.stats.health = clamp(next.stats.health - 2);
      }

      // Prison countdown
      if (next.prisonYearsLeft > 0) {
        next.prisonYearsLeft -= 1;
        next.stats.happiness = clamp(next.stats.happiness - 3);
        next.stats.health = clamp(next.stats.health - 2);
        if (next.prisonYearsLeft === 0) {
          next.career = 'unemployed';
          next.careerTitle = 'อดีตผู้ต้องขัง (กำลังตั้งตัวใหม่)';
          next.monthlyIncome = 10500;
          next.timeline.unshift({
            id: uid(),
            age: next.age + 1,
            yearBE: next.birthYearBE + next.age + 1,
            title: 'พ้นโทษออกจากเรือนจำ',
            detail: 'ได้รับอิสรภาพอีกครั้งและต้องเริ่มต้นสร้างชีวิตใหม่ท่ามกลางสายตาสังคม',
            tone: 'milestone',
          });
        }
      }

      // Modest salary progression for honest workers
      if (
        !next.retired &&
        next.career !== 'student' &&
        next.career !== 'prison' &&
        next.career !== 'unemployed' &&
        !next.isGreyPath &&
        next.age >= 24 &&
        next.age <= 58
      ) {
        const growth = next.stats.skill >= 65 ? 1.045 : 1.028;
        next.monthlyIncome = Math.round(next.monthlyIncome * growth);
      }

      // Grey path passive risk each year
      if (next.isGreyPath && next.prisonYearsLeft === 0) {
        const bustChance = next.stats.connections >= 70 ? 0.08 : 0.14;
        if (Math.random() < bustChance) {
          next.prisonYearsLeft = 3 + Math.floor(Math.random() * 4);
          next.career = 'prison';
          next.careerTitle = `ต้องโทษในเรือนจำ (เหลือ ${next.prisonYearsLeft} ปี)`;
          next.isGreyPath = false;
          next.stats.money = Math.round(next.stats.money * 0.25);
          next.stats.connections = clamp(next.stats.connections - 20);
          next.stats.happiness = clamp(next.stats.happiness - 22);
          recordKarma(next, -18, 'ถูกจับกุมดำเนินคดีจากธุรกิจสีเทา');
          next.timeline.unshift({
            id: uid(),
            age: next.age + 1,
            yearBE: next.birthYearBE + next.age + 1,
            title: 'ถูกตำรวจบุกจับกุม!',
            detail: `ทรัพย์สินถูกยึดบางส่วน ตัดสินจำคุก ${next.prisonYearsLeft} ปี`,
            tone: 'crime',
          });
        }
      }

      next.age += 1;

      if (next.career === 'prison' && next.prisonYearsLeft > 0) {
        next.careerTitle = `ต้องโทษในเรือนจำ (เหลือ ${next.prisonYearsLeft} ปี)`;
      }

      // Parent passing around age 42-60
      if (next.parentsAlive && next.age >= 46 && Math.random() < 0.09) {
        next.parentsAlive = false;
        next.stats.happiness = clamp(next.stats.happiness - 10);
        next.timeline.unshift({
          id: uid(),
          age: next.age,
          yearBE: next.birthYearBE + next.age,
          title: 'ผู้มีพระคุณจากไปอย่างสงบ',
          detail: 'ถึงคราวต้องก้าวเดินต่อไปด้วยตนเอง พร้อมความทรงจำในวัยเยาว์',
          tone: 'bad',
        });
      }

      // Aging health decline
      if (next.age >= 52 && next.age < 65) {
        next.stats.health = clamp(next.stats.health - (Math.random() < 0.55 ? 2 : 1));
      } else if (next.age >= 65 && next.age < 78) {
        next.stats.health = clamp(next.stats.health - (Math.random() < 0.6 ? 4 : 2));
      } else if (next.age >= 78) {
        next.stats.health = clamp(next.stats.health - (5 + Math.floor(Math.random() * 4)));
      }

      if (next.stats.health <= 0) {
        next.alive = false;
        next.causeOfDeath = next.age >= 72 ? 'ชราภาพอย่างสงบ' : next.stats.money < -200000 ? 'โรคแทรกซ้อนจากความเครียดเรื้อรัง' : 'ปัญหาสุขภาพเรื้อรัง';
        break;
      }

      if (next.age >= 96) {
        next.alive = false;
        next.stats.health = 0;
        next.causeOfDeath = 'ชราภาพตามอายุขัย';
        break;
      }
    }
  }

  if (next.stats.health <= 0 && next.alive) {
    next.alive = false;
    next.causeOfDeath = next.age >= 70 ? 'ชราภาพอย่างสงบ' : 'เหตุการณ์ไม่คาดฝันและปัญหาสุขภาพ';
  }

  return next;
}

export function getFuneralOptions(religion: Religion): FuneralOption[] {
  if (religion === 'อิสลาม') {
    return [
      {
        id: 'donate',
        title: 'บริจาคร่างกายเพื่อการศึกษา',
        description: 'อุทิศตนเป็นวิทยาทานแก่แพทย์รุ่นใหม่ ประหยัดค่าใช้จ่ายที่สุด',
        cost: 0,
        guestMultiplier: 0.9,
        karmaDelta: 35,
        karmaReason: 'บริจาคร่างกายเป็นอาจารย์ใหญ่',
        tag: 'วิทยาทาน',
      },
      {
        id: 'simple',
        title: 'พิธีฝังเรียบง่ายตามหลักศาสนา',
        description: 'รวมญาติพี่น้องและชุมชนมัสยิดละหมาดญะนาซะฮ์อย่างสงบ',
        cost: 15000,
        guestMultiplier: 1.0,
        karmaDelta: 8,
        karmaReason: 'จัดพิธีอย่างเรียบง่ายไม่ฟุ่มเฟือย',
        tag: 'เรียบง่าย',
      },
      {
        id: 'standard',
        title: 'พิธีและเลี้ยงอาหารชุมชน',
        description: 'เปิดให้เพื่อนบ้านและคนรู้จักร่วมอาลัยพร้อมทำบุญเลี้ยงอาหาร',
        cost: 55000,
        guestMultiplier: 1.25,
        karmaDelta: 15,
        karmaReason: 'บริจาคอาหารแก่ชุมชนในวาระสุดท้าย',
        tag: 'อบอุ่น',
      },
    ];
  }
  return [
    {
      id: 'donate',
      title: 'บริจาคร่างกายเป็นอาจารย์ใหญ่',
      description: 'อุทิศร่างให้โรงพยาบาลเพื่อสร้างแพทย์รุ่นใหม่ ไม่มีค่าจัดงานศพ',
      cost: 0,
      guestMultiplier: 0.85,
      karmaDelta: 38,
      karmaReason: 'บริจาคร่างกายเป็นอาจารย์ใหญ่',
      tag: 'มหาทาน',
    },
    {
      id: 'simple',
      title: 'สวดอภิธรรม 1–3 วัน (เรียบง่าย)',
      description: 'พิธีเล็กๆ เฉพาะครอบครัวและคนสนิท ประหยัดแต่เปี่ยมความอบอุ่น',
      cost: 28000,
      guestMultiplier: 0.95,
      karmaDelta: 6,
      karmaReason: 'จัดงานศพเรียบง่ายพอดีตัว',
      tag: 'เรียบง่าย',
    },
    {
      id: 'standard',
      title: 'สวดอภิธรรม 5 วัน (มาตรฐาน)',
      description: 'มีศาลา ดอกไม้หน้าหีบ และของชำร่วยต้อนรับแขกจากทุกช่วงชีวิต',
      cost: 95000,
      guestMultiplier: 1.25,
      karmaDelta: 4,
      karmaReason: 'อำลาอย่างสมเกียรติ',
      tag: 'มาตรฐาน',
    },
    {
      id: 'grand',
      title: 'สวดอภิธรรม 7 วัน พร้อมโรงทานใหญ่',
      description: 'งานใหญ่สมเกียรติ เลี้ยงอาหารแขกและชาวบ้านตลอดเจ็ดคืน',
      cost: 280000,
      guestMultiplier: 1.6,
      karmaDelta: 18,
      karmaReason: 'ตั้งโรงทานเลี้ยงผู้คนในวาระสุดท้าย',
      tag: 'สมเกียรติ',
    },
  ];
}

export function calculateLifeSummary(char: Character, funeral: FuneralOption): LifeSummary {
  const finalKarmaLog: KarmaRecord[] = [
    ...char.karmaLog,
    {age: char.age, label: funeral.karmaReason, delta: funeral.karmaDelta},
  ];

  const meritTotal = finalKarmaLog.filter((k) => k.delta > 0).reduce((s, k) => s + k.delta, 0);
  const sinTotal = Math.abs(finalKarmaLog.filter((k) => k.delta < 0).reduce((s, k) => s + k.delta, 0));
  const netKarma = meritTotal - sinTotal;

  // Funeral guest count strongly tied to Connections (เส้นสาย), family, karma, and funeral scale
  const baseFromConnections = Math.round(8 + char.stats.connections * 3.1);
  const familyBonus = (char.married ? 35 : 0) + char.children.length * 28;
  const karmaBonus = netKarma > 40 ? 45 : netKarma > 15 ? 20 : netKarma < -30 ? -18 : 0;
  const rawGuests = Math.max(4, Math.round((baseFromConnections + familyBonus + karmaBonus) * funeral.guestMultiplier));

  const guestFactors: string[] = [];
  if (char.stats.connections >= 70) guestFactors.push('เส้นสายกว้างขวางมาก');
  else if (char.stats.connections >= 40) guestFactors.push('มีมิตรสหายพอสมควร');
  else guestFactors.push('คนรู้จักไม่มากนัก');
  if (char.married || char.children.length > 0) guestFactors.push('มีครอบครัวและลูกหลาน');
  if (netKarma >= 30) guestFactors.push('ชื่อเสียงความดีเป็นที่จดจำ');
  if (netKarma <= -25) guestFactors.push('คนบางส่วนหลีกเลี่ยงเพราะอดีต');
  if (char.stats.money < funeral.cost && funeral.cost > 0) {
    guestFactors.push('ญาติและชุมชนช่วยลงขันจัดงานให้');
  }

  let epitaph = 'คนไทยธรรมดาผู้มีเรื่องราว';
  let epitaphDesc = 'ใช้ชีวิตอย่างเรียบง่าย ท่ามกลางผู้คน 65 ล้านคน';
  if (char.isGreyPath || sinTotal >= 60) {
    epitaph = 'ตำนานสายสีเทา';
    epitaphDesc = 'เลือกทางลัดที่มีราคาต้องจ่าย ทิ้งทั้งเงินตราและบาดแผลไว้เบื้องหลัง';
  } else if (netKarma >= 70) {
    epitaph = 'ผู้ปิดทองหลังพระ';
    epitaphDesc = 'ฝากความดีและน้ำใจไว้กับผู้คนมากมาย แม้ไม่มีชื่อบนป้ายใหญ่';
  } else if (char.stats.money >= 5000000 && netKarma >= 10) {
    epitaph = 'เจ้าสัวผู้สร้างตัว';
    epitaphDesc = 'ฝ่าฟันจนสร้างฐานะมั่นคง ส่งต่อโอกาสให้คนรุ่นต่อไปได้';
  } else if (char.stats.money < -100000) {
    epitaph = 'นักสู้กลางมรสุมหนี้';
    epitaphDesc = 'ชีวิตไม่เคยง่าย แต่ยังคงก้าวเดินฝ่าคลื่นลมจนถึงวันสุดท้าย';
  } else if (char.children.length >= 1 && netKarma >= 20) {
    epitaph = 'เสาหลักของครอบครัว';
    epitaphDesc = 'ยอมเหนื่อยเพื่อให้ลูกหลานมีจุดเริ่มต้นที่ดีกว่าตนเอง';
  } else if (char.stats.happiness >= 75 && char.age >= 72) {
    epitaph = 'ผู้มีรอยยิ้มจนวันสุดท้าย';
    epitaphDesc = 'ไม่จำเป็นต้องรวยที่สุด แต่ใช้ชีวิตได้เต็มอิ่มและสงบใจ';
  } else if (char.stats.skill >= 78) {
    epitaph = 'ผู้เชี่ยวชาญตัวจริง';
    epitaphDesc = 'อุทิศเวลาลับคมความรู้จนเป็นที่ยอมรับในสายงาน';
  }

  const karmaHighlights = [...finalKarmaLog]
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))
    .slice(0, 6);

  const timelineHighlights = char.timeline
    .filter((t) => t.tone === 'milestone' || t.tone === 'crime' || t.tone === 'good')
    .slice(0, 6);

  return {
    id: char.id,
    generation: char.generation,
    fullName: char.fullName,
    nickname: char.nickname,
    gender: char.gender,
    provinceName: char.currentProvince.name,
    region: char.currentProvince.region,
    wealthClass: char.wealthClass,
    religion: char.religion,
    age: char.age,
    birthYearBE: char.birthYearBE,
    deathYearBE: char.birthYearBE + char.age,
    education: char.education,
    careerTitle: char.careerTitle,
    causeOfDeath: char.causeOfDeath ?? 'ชราภาพอย่างสงบ',
    finalMoney: Math.round(char.stats.money - Math.min(Math.max(0, char.stats.money), funeral.cost)),
    funeralTitle: funeral.title,
    funeralGuests: rawGuests,
    guestFactors,
    meritTotal,
    sinTotal,
    netKarma,
    karmaHighlights,
    epitaph,
    epitaphDesc,
    hasChild: char.children.length > 0,
    wasGreyPath: char.karmaLog.some((k) => k.delta <= -15),
    timelineHighlights,
  };
}

function getCareerSalary(career: CareerTrack, skill: number, tier: 1 | 2 | 3): number {
  const tierFactor = tier === 1 ? 1.15 : tier === 2 ? 1.0 : 0.88;
  const skillBonus = 1 + Math.max(0, skill - 30) * 0.012;
  let base = 12000;
  switch (career) {
    case 'farmer':
      base = 10500;
      break;
    case 'retail_factory':
      base = 13500;
      break;
    case 'technician':
      base = 17500;
      break;
    case 'office':
      base = 21000;
      break;
    case 'civil_servant':
      base = 19000;
      break;
    case 'medical':
      base = 34000;
      break;
    case 'tech_engineer':
      base = 36000;
      break;
    case 'business':
      base = 28000;
      break;
    case 'creator':
      base = 22000;
      break;
    case 'crime_gambling':
      base = 95000;
      break;
    case 'crime_loan':
      base = 72000;
      break;
    case 'crime_smuggle':
      base = 110000;
      break;
    default:
      base = 12000;
  }
  return Math.round((base * tierFactor * skillBonus) / 500) * 500;
}

// ===== MILESTONE & RANDOM EVENT SCHEDULER =====
export function getNextEvent(char: Character): {event: GameEvent; yearsStep: number} {
  // 1. In Prison
  if (char.career === 'prison' && char.prisonYearsLeft > 0) {
    return {
      yearsStep: 1,
      event: {
        id: `prison_${char.age}`,
        title: `ชีวิตหลังลูกกรง (เหลือโทษอีก ${char.prisonYearsLeft} ปี)`,
        description:
          'เวลาภายในเรือนจำเดินช้าและกดดัน คุณต้องเลือกว่าจะใช้เวลาปีนี้เพื่อปรับตัวและเปลี่ยนแปลงตัวเองอย่างไร',
        category: 'เรือนจำ',
        scene: 'work',
        choices: [
          {
            id: 'train',
            label: 'ฝึกวิชาชีพในเรือนจำ (ช่างไม้/ทำอาหาร)',
            hint: 'ทักษะเพิ่ม · ใจสงบขึ้น',
            resolve: () => ({
              logTitle: 'ฝึกวิชาชีพระหว่างต้องโทษ',
              logDetail: 'ได้ทักษะติดตัวไว้เริ่มต้นใหม่เมื่อพ้นโทษ',
              tone: 'good',
              delta: {skill: 8, happiness: 3, karma: 8, karmaReason: 'สำนึกผิดและตั้งใจฝึกอาชีพสุจริต'},
            }),
          },
          {
            id: 'meditate',
            label: 'นั่งสมาธิ สวดมนต์ และช่วยงานส่วนรวม',
            hint: 'สุขภาพและใจนิ่งขึ้น',
            resolve: () => ({
              logTitle: 'ทบทวนอดีตในเรือนจำ',
              logDetail: 'เรียนรู้ที่จะปล่อยวางและให้อภัยตนเอง',
              tone: 'neutral',
              delta: {health: 4, happiness: 5, karma: 10, karmaReason: 'กลับใจทบทวนความผิด'},
            }),
          },
          {
            id: 'gang',
            label: 'คบหากับขาใหญ่ในแดน',
            hint: 'เส้นสายเพิ่ม · เสี่ยงสุขภาพ',
            isGreyOption: true,
            resolve: () => ({
              logTitle: 'สร้างคอนเนกชันสายมืดในเรือนจำ',
              logDetail: 'ได้พรรคพวกเพิ่ม แต่ชีวิตยังวนเวียนอยู่กับความเสี่ยง',
              tone: 'crime',
              delta: {connections: 10, health: -6, karma: -8, karmaReason: 'พัวพันเครือข่ายสีเทาในเรือนจำ'},
            }),
          },
        ],
      },
    };
  }

  // 2. Age 6: Primary School selection
  if (char.age >= 6 && char.schoolTier === null) {
    return {
      yearsStep: 3,
      event: {
        id: 'milestone_primary_school',
        title: 'อายุ 6 ขวบ — ถึงเวลาเข้าโรงเรียนประถม',
        description: `ครอบครัวมีเงินเก็บ ${formatBaht(char.stats.money)} (${char.wealthClass}) การเลือกโรงเรียนจะวางรากฐานทักษะและสังคมในอนาคต`,
        category: 'วัยเรียน',
        scene: 'school',
        isMilestone: true,
        choices: [
          {
            id: 'local',
            label: 'โรงเรียนประจำตำบล (ใกล้บ้าน)',
            hint: 'ฟรี · เพื่อนละแวกบ้านเยอะ',
            cost: 0,
            resolve: () => ({
              logTitle: 'เข้าโรงเรียนประจำตำบล',
              logDetail: 'เดินไปเรียนกับเพื่อนในซอย ชีวิตเรียบง่ายและใกล้ชิดครอบครัว',
              tone: 'milestone',
              delta: {happiness: 5, skill: 5, connections: 4},
              customApply: (c) => ({...c, schoolTier: 'local', education: 'ประถมศึกษา', careerTitle: 'นักเรียนประถม'}),
            }),
          },
          {
            id: 'provincial',
            label: 'โรงเรียนรัฐประจำจังหวัด',
            hint: 'ค่าเทอมและเดินทาง ฿8,000',
            cost: 8000,
            resolve: () => ({
              logTitle: 'เข้าโรงเรียนรัฐประจำจังหวัด',
              logDetail: 'ได้เรียนในเมือง พบเพื่อนหลากหลายมากขึ้น',
              tone: 'milestone',
              delta: {money: -8000, skill: 10, connections: 7, happiness: 2},
              customApply: (c) => ({...c, schoolTier: 'provincial', education: 'ประถมศึกษา', careerTitle: 'นักเรียนประถม'}),
            }),
          },
          {
            id: 'private',
            label: 'โรงเรียนเอกชน',
            hint: 'ค่าเทอม ฿65,000 · สอนภาษาเข้มข้น',
            cost: 65000,
            disabled: char.stats.money < 65000,
            disabledReason: 'งบครอบครัวไม่พอ',
            resolve: () => ({
              logTitle: 'เข้าโรงเรียนเอกชน',
              logDetail: 'ห้องเรียนแอร์เย็น สังคมดี มีกิจกรรมเสริมทักษะครบ',
              tone: 'milestone',
              delta: {money: -65000, skill: 14, connections: 13},
              customApply: (c) => ({...c, schoolTier: 'private', education: 'ประถมศึกษา', careerTitle: 'นักเรียนประถม (เอกชน)'}),
            }),
          },
          {
            id: 'inter',
            label: 'โรงเรียนนานาชาติ',
            hint: 'ค่าเทอม ฿280,000 · เส้นสายระดับท็อป',
            cost: 280000,
            disabled: char.stats.money < 280000,
            disabledReason: 'งบครอบครัวไม่พอ',
            resolve: () => ({
              logTitle: 'เข้าโรงเรียนนานาชาติ',
              logDetail: 'คล่องภาษาอังกฤษตั้งแต่เด็ก และได้รู้จักลูกหลานตระกูลใหญ่',
              tone: 'milestone',
              delta: {money: -280000, skill: 18, connections: 22, happiness: 4},
              customApply: (c) => ({...c, schoolTier: 'international', education: 'ประถมศึกษา', careerTitle: 'นักเรียนอินเตอร์'}),
            }),
          },
        ],
      },
    };
  }

  // 3. Age 12: High School selection
  if (char.age >= 12 && char.age < 15 && !char.seenEvents.includes('milestone_high_school')) {
    return {
      yearsStep: 3,
      event: {
        id: 'milestone_high_school',
        title: 'อายุ 12 ปี — เลือกเส้นทางมัธยมศึกษา',
        description: `จบประถมแล้ว! ถึงเวลากำหนดเส้นทางช่วงวัยรุ่น (${char.stats.skill >= 32 ? 'คะแนนสอบคุณสูงพอที่จะลุ้นโรงเรียนดัง' : 'อาจต้องขยันเพิ่มหากอยากเข้าโรงเรียนดัง'})`,
        category: 'วัยเรียน',
        scene: 'school',
        isMilestone: true,
        choices: [
          {
            id: 'hs_local',
            label: 'เรียนต่อโรงเรียนใกล้บ้าน/ขยายโอกาส',
            hint: 'ฟรี · ประหยัดเงินช่วยครอบครัว',
            cost: 0,
            resolve: () => ({
              logTitle: 'เรียนต่อมัธยมใกล้บ้าน',
              logDetail: 'ลดภาระครอบครัวและมีเวลาช่วยงานบ้านหรือทำงานพิเศษ',
              tone: 'milestone',
              delta: {skill: 6, happiness: 4, connections: 4},
              customApply: (c) => ({
                ...c,
                schoolTier: 'local',
                education: 'มัธยมศึกษา',
                careerTitle: 'นักเรียนมัธยม',
                seenEvents: [...c.seenEvents, 'milestone_high_school'],
              }),
            }),
          },
          {
            id: 'hs_elite',
            label: 'สอบเข้าโรงเรียนรัฐชื่อดังในเมือง',
            hint: char.stats.skill >= 28 ? 'โอกาสสอบติดสูง · ค่าเรียนพิเศษ ฿22,000' : 'ต้องใช้ทักษะ 28+ (อาจติดตัวสำรอง)',
            cost: 22000,
            disabled: char.stats.money < 10000,
            disabledReason: 'เงินตั้งต้นไม่พอค่าเรียน/เดินทาง',
            resolve: (c) => {
              const passed = c.stats.skill >= 26 || Math.random() < 0.45;
              if (passed) {
                return {
                  logTitle: 'สอบติดโรงเรียนรัฐชื่อดังในเมือง!',
                  logDetail: 'การแข่งขันสูงแต่เพื่อนเก่งๆ ช่วยผลักดันทักษะให้โตไว',
                  tone: 'milestone',
                  delta: {money: -22000, skill: 16, connections: 12, happiness: 6},
                  customApply: (ch) => ({
                    ...ch,
                    schoolTier: 'elite_public',
                    education: 'มัธยมศึกษา',
                    careerTitle: 'นักเรียนมัธยม (รร.ดัง)',
                    seenEvents: [...ch.seenEvents, 'milestone_high_school'],
                  }),
                };
              }
              return {
                logTitle: 'พลาดหวังจากโรงเรียนดัง',
                logDetail: 'สอบไม่ติดจึงเรียนต่อโรงเรียนประจำจังหวัดแทน เสียดายแต่ไม่ยอมแพ้',
                tone: 'bad',
                delta: {money: -8000, skill: 8, happiness: -6},
                customApply: (ch) => ({
                  ...ch,
                  schoolTier: 'provincial',
                  education: 'มัธยมศึกษา',
                  careerTitle: 'นักเรียนมัธยม',
                  seenEvents: [...ch.seenEvents, 'milestone_high_school'],
                }),
              };
            },
          },
          {
            id: 'hs_private',
            label: 'เข้าโรงเรียนเอกชน/อินเตอร์',
            hint: 'ค่าเทอม ฿80,000 · เสริมคอนเนกชัน',
            cost: 80000,
            disabled: char.stats.money < 80000,
            disabledReason: 'งบครอบครัวไม่พอ',
            resolve: () => ({
              logTitle: 'เรียนต่อโรงเรียนเอกชนชั้นนำ',
              logDetail: 'ได้เรียนกับครูต่างชาติและกลุ่มเพื่อนครอบครัวฐานะดี',
              tone: 'milestone',
              delta: {money: -80000, skill: 14, connections: 18, happiness: 3},
              customApply: (c) => ({
                ...c,
                schoolTier: 'private',
                education: 'มัธยมศึกษา',
                careerTitle: 'นักเรียนเอกชน',
                seenEvents: [...c.seenEvents, 'milestone_high_school'],
              }),
            }),
          },
        ],
      },
    };
  }

  // 4. Age 18: Post-High School Decision
  if (char.age >= 18 && char.age < 21 && !char.seenEvents.includes('milestone_after_hs')) {
    return {
      yearsStep: 2,
      event: {
        id: 'milestone_after_hs',
        title: 'อายุ 18 ปี — ทางแยกหลังจบมัธยม',
        description: `ช่วงเวลาสำคัญที่สุดของวัยรุ่นไทย! ตอนนี้คุณมีเงิน ${formatBaht(char.stats.money)} ทักษะ ${char.stats.skill} จะเรียนต่อหรือลุยงานเลย?`,
        category: 'วัยเรียน',
        scene: 'school',
        isMilestone: true,
        choices: [
          {
            id: 'top_uni',
            label: 'สอบเข้ามหาวิทยาลัยรัฐชั้นนำ',
            hint: char.stats.skill >= 42 ? 'ทักษะถึงเกณฑ์! ลุ้นติดสูง · ค่าใช้จ่าย ฿90,000' : 'ทักษะยังไม่สูง (ใช้ 42+) · เสี่ยงไม่ติด',
            cost: 90000,
            resolve: (c) => {
              const pass = c.stats.skill >= 42 || Math.random() < 0.35;
              const useLoan = c.stats.money < 90000;
              if (pass) {
                return {
                  logTitle: useLoan ? 'สอบติด ม.รัฐชั้นนำ (กู้ กยศ.)' : 'สอบติดมหาวิทยาลัยรัฐชั้นนำ!',
                  logDetail: useLoan
                    ? 'ได้เรียนคณะในฝันโดยกู้เงิน กยศ. ช่วยค่าเทอมและค่าครองชีพ'
                    : 'คว้าที่นั่งในมหาวิทยาลัยในฝันได้สำเร็จ',
                  tone: 'milestone',
                  delta: {money: useLoan ? 0 : -90000, skill: 22, connections: 18, happiness: 10},
                  customApply: (ch) => ({
                    ...ch,
                    education: 'ปริญญาตรี (ม.รัฐชั้นนำ)',
                    career: 'student',
                    careerTitle: 'นักศึกษามหาวิทยาลัย',
                    hasStudentLoan: useLoan,
                    seenEvents: [...ch.seenEvents, 'milestone_after_hs'],
                  }),
                };
              }
              return {
                logTitle: 'สอบพลาด จึงเข้าเรียน ม.ราชภัฏ/รัฐทั่วไป',
                logDetail: 'เปลี่ยนแผนแต่ยังตั้งใจเรียนปริญญาตรีให้จบ',
                tone: 'neutral',
                delta: {money: useLoan ? 0 : -45000, skill: 14, connections: 10, happiness: -4},
                customApply: (ch) => ({
                  ...ch,
                  education: 'ปริญญาตรี (ราชภัฏ/ทั่วไป)',
                  career: 'student',
                  careerTitle: 'นักศึกษามหาวิทยาลัย',
                  hasStudentLoan: useLoan,
                  seenEvents: [...ch.seenEvents, 'milestone_after_hs'],
                }),
              };
            },
          },
          {
            id: 'private_uni',
            label: 'มหาวิทยาลัยเอกชน (ยื่นสมัครเข้าได้ทันที)',
            hint: 'ค่าเทอมรวม ฿220,000 · หรือกู้ กยศ.',
            cost: 220000,
            resolve: (c) => {
              const useLoan = c.stats.money < 220000;
              return {
                logTitle: useLoan ? 'เรียน ม.เอกชน (กู้ กยศ. บางส่วน)' : 'เข้าเรียนมหาวิทยาลัยเอกชน',
                logDetail: 'อุปกรณ์ทันสมัย กิจกรรมแน่น รู้จักเพื่อนหลากหลายวงการ',
                tone: 'milestone',
                delta: {money: useLoan ? -40000 : -220000, skill: 16, connections: 20, happiness: 6},
                customApply: (ch) => ({
                  ...ch,
                  education: 'ปริญญาตรี (ม.เอกชน)',
                  career: 'student',
                  careerTitle: 'นักศึกษา (ม.เอกชน)',
                  hasStudentLoan: useLoan,
                  seenEvents: [...ch.seenEvents, 'milestone_after_hs'],
                }),
              };
            },
          },
          {
            id: 'vocational',
            label: 'เรียนสายอาชีพ ปวช./ปวส.',
            hint: 'ค่าใช้จ่ายต่ำ · จบไว มีทักษะช่างติดตัว',
            cost: 25000,
            resolve: () => ({
              logTitle: 'เลือกเรียนสายอาชีพ (อาชีวศึกษา)',
              logDetail: 'เน้นปฏิบัติจริง หางานช่างหรือเปิดร้านซ่อมเองได้ไว',
              tone: 'milestone',
              delta: {money: -25000, skill: 18, connections: 10, happiness: 3},
              customApply: (ch) => ({
                ...ch,
                education: 'ปวช./ปวส.',
                career: 'technician',
                careerTitle: 'นักศึกษาฝึกงาน/ช่างเทคนิค',
                monthlyIncome: 15500,
                seenEvents: [...ch.seenEvents, 'milestone_after_hs'],
              }),
            }),
          },
          {
            id: 'work_now',
            label: 'เข้าสู่ตลาดแรงงานทันที',
            hint: 'เริ่มหาเงินทันที ไม่สร้างหนี้เรียน',
            resolve: (c) => {
              const salary = getCareerSalary('retail_factory', c.stats.skill, c.currentProvince.tier);
              return {
                logTitle: 'เริ่มทำงานหาเงินตั้งแต่อายุ 18',
                logDetail: `ตัดสินใจทำงานบริการ/โรงงานทันที รับเงินเดือนราว ${formatBaht(salary)}`,
                tone: 'neutral',
                delta: {skill: 6, connections: 8, money: 25000, happiness: -2},
                customApply: (ch) => ({
                  ...ch,
                  education: 'ออกกลางคันเพื่อทำงาน',
                  career: 'retail_factory',
                  careerTitle: 'พนักงานบริการ/โรงงาน',
                  monthlyIncome: salary,
                  seenEvents: [...ch.seenEvents, 'milestone_after_hs'],
                }),
              };
            },
          },
        ],
      },
    };
  }

  // 5. Age 22: Career Track Selection
  if (char.age >= 22 && !char.seenEvents.includes('milestone_career_pick')) {
    const isTopGrad = char.education === 'ปริญญาตรี (ม.รัฐชั้นนำ)';
    const isGrad = char.education.startsWith('ปริญญาตรี');
    return {
      yearsStep: 2,
      event: {
        id: 'milestone_career_pick',
        title: `อายุ ${char.age} ปี — เลือกสายอาชีพสร้างตัว`,
        description: 'ก้าวแรกสู่วัยทำงานเต็มตัว จะเลือกงานที่มั่นคง งานที่ท้าทาย หรือยอมเสี่ยงเข้าสู่เส้นทางสีเทาเพื่อเงินก้อนโต?',
        category: 'อาชีพ',
        scene: 'work',
        isMilestone: true,
        choices: [
          {
            id: 'office_or_gov',
            label: isGrad ? 'ข้าราชการ / พนักงานออฟฟิศ' : 'พนักงานร้านสะดวกซื้อ / โรงงาน',
            hint: isGrad ? 'รายได้มั่นคง ~฿21,000+/เดือน' : 'รายได้สม่ำเสมอ ~฿14,000+/เดือน',
            resolve: (c) => {
              const track: CareerTrack = isGrad ? 'office' : 'retail_factory';
              const salary = getCareerSalary(track, c.stats.skill, c.currentProvince.tier);
              return {
                logTitle: isGrad ? 'เริ่มงานประจำในเมือง' : 'เริ่มงานโรงงาน/ค้าปลีก',
                logDetail: `ได้งานประจำรายรับ ${formatBaht(salary)}/เดือน ชีวิตเริ่มเป็นระบบ`,
                tone: 'milestone',
                delta: {skill: 6, connections: 8, money: salary},
                customApply: (ch) => ({
                  ...ch,
                  career: track,
                  careerTitle: isGrad ? 'พนักงานออฟฟิศ' : 'พนักงานโรงงาน/ค้าปลีก',
                  monthlyIncome: salary,
                  seenEvents: [...ch.seenEvents, 'milestone_career_pick'],
                }),
              };
            },
          },
          {
            id: 'tech_med',
            label: isTopGrad || char.stats.skill >= 58 ? 'วิศวกร / สายเทค / บุคลากรการแพทย์' : 'ช่างเทคนิค / ผู้รับเหมารายย่อย',
            hint: isTopGrad || char.stats.skill >= 58 ? 'เงินเดือนเริ่มต้นสูง ~฿34,000+' : 'รายได้ดีตามฝีมือ ~฿18,000+',
            resolve: (c) => {
              const highTrack = isTopGrad || c.stats.skill >= 58;
              const track: CareerTrack = highTrack ? 'tech_engineer' : 'technician';
              const salary = getCareerSalary(track, c.stats.skill, c.currentProvince.tier);
              return {
                logTitle: highTrack ? 'เข้าสู่สายงานทักษะสูง' : 'ลุยงานสายช่างเทคนิค',
                logDetail: `รายได้เริ่มต้น ${formatBaht(salary)}/เดือน งานหนักแต่เติบโตไว`,
                tone: 'milestone',
                delta: {skill: 10, health: -4, money: salary},
                customApply: (ch) => ({
                  ...ch,
                  career: track,
                  careerTitle: highTrack ? 'วิศวกร/สายเทคโนโลยี' : 'ช่างเทคนิคชำนาญการ',
                  monthlyIncome: salary,
                  seenEvents: [...ch.seenEvents, 'milestone_career_pick'],
                }),
              };
            },
          },
          {
            id: 'creator_biz',
            label: 'ทำธุรกิจส่วนตัว / คอนเทนต์ครีเอเตอร์',
            hint: 'อิสระสูง แต่รายได้ผันผวน',
            resolve: (c) => {
              const salary = getCareerSalary('creator', c.stats.skill, c.currentProvince.tier);
              const lucky = Math.random() < 0.55;
              return {
                logTitle: lucky ? 'ธุรกิจ/ช่องออนไลน์เริ่มมีลูกค้า!' : 'เริ่มต้นธุรกิจอย่างกระท่อนกระแท่น',
                logDetail: lucky ? 'มีกระแสบอกต่อ รายได้เติบโตกว่าที่คิด' : 'เดือนแรกๆ เงินหมุนตึงมือ ต้องกัดฟันสู้ต่อ',
                tone: lucky ? 'good' : 'neutral',
                delta: {happiness: lucky ? 10 : -4, connections: 12, money: lucky ? 45000 : -20000},
                customApply: (ch) => ({
                  ...ch,
                  career: lucky ? 'business' : 'creator',
                  careerTitle: lucky ? 'เจ้าของธุรกิจรายย่อย' : 'ฟรีแลนซ์/ครีเอเตอร์',
                  monthlyIncome: lucky ? salary + 10000 : Math.round(salary * 0.78),
                  seenEvents: [...ch.seenEvents, 'milestone_career_pick'],
                }),
              };
            },
          },
          {
            id: 'grey_start',
            label: 'เส้นทางสีเทา: รับงานเว็บพนัน / บัญชีม้า',
            hint: 'เงินด่วนมหาศาล · ความเสี่ยงสูงมาก',
            isGreyOption: true,
            resolve: (c) => {
              const salary = getCareerSalary('crime_gambling', c.stats.skill, 1);
              return {
                logTitle: 'ก้าวเข้าสู่เส้นทางสายสีเทา',
                logDetail: 'เงินสดไหลเข้ากระเป๋าไวอย่างน่าตกใจ แต่ต้องคอยระแวงทุกครั้งที่ได้ยินเสียงรถตำรวจ',
                tone: 'crime',
                delta: {money: 160000, connections: 15, happiness: -6, karma: -32, karmaReason: 'เข้าร่วมขบวนการเว็บพนัน/บัญชีม้า'},
                customApply: (ch) => ({
                  ...ch,
                  career: 'crime_gambling',
                  careerTitle: 'นายหน้าเครือข่ายเว็บพนัน',
                  monthlyIncome: salary,
                  isGreyPath: true,
                  seenEvents: [...ch.seenEvents, 'milestone_career_pick'],
                }),
              };
            },
          },
        ],
      },
    };
  }

  // 6. Age 27-32: Marriage & Family
  if (char.age >= 27 && char.age <= 34 && !char.married && !char.seenEvents.includes('milestone_marriage')) {
    return {
      yearsStep: 2,
      event: {
        id: 'milestone_marriage',
        title: `อายุ ${char.age} ปี — เรื่องของหัวใจและครอบครัว`,
        description: 'คนรอบข้างเริ่มทยอยแจกการ์ดแต่งงาน คุณเองก็มีคนคุยที่เข้ากันได้ดี อยากเลือกวางแผนชีวิตคู่อย่างไร?',
        category: 'ครอบครัว',
        scene: 'temple',
        isMilestone: true,
        choices: [
          {
            id: 'marry',
            label: 'แต่งงานสร้างครอบครัว (ค่าจัดงาน+สินสอด ฿120,000)',
            hint: 'ความสุขเพิ่ม · มีคู่คิดร่วมทาง',
            cost: 120000,
            resolve: (c) => {
              const spouse = generateThaiName(c.gender === 'male' ? 'female' : 'male', c.religion);
              return {
                logTitle: `เข้าพิธีแต่งงานกับคุณ${spouse.nickname}`,
                logDetail: 'เริ่มต้นบทใหม่ของชีวิตคู่ด้วยกันอย่างอบอุ่น',
                tone: 'milestone',
                delta: {money: -120000, happiness: 18, connections: 10, karma: 6, karmaReason: 'ซื่อสัตย์และดูแลคู่ชีวิต'},
                customApply: (ch) => ({
                  ...ch,
                  married: true,
                  spouseName: spouse.fullName,
                  seenEvents: [...ch.seenEvents, 'milestone_marriage'],
                }),
              };
            },
          },
          {
            id: 'simple_marry',
            label: 'จดทะเบียนเรียบง่ายไม่จัดงานใหญ่ (฿15,000)',
            hint: 'ประหยัดเงินไว้สร้างอนาคต',
            cost: 15000,
            resolve: (c) => {
              const spouse = generateThaiName(c.gender === 'male' ? 'female' : 'male', c.religion);
              return {
                logTitle: `สร้างชีวิตคู่เรียบง่ายกับคุณ${spouse.nickname}`,
                logDetail: 'เลือกเก็บเงินสดไว้สร้างบ้านและเผื่ออนาคตแทนการจัดงานหรู',
                tone: 'milestone',
                delta: {money: -15000, happiness: 14, connections: 5, karma: 4, karmaReason: 'ไม่สร้างหนี้สินเกินตัว'},
                customApply: (ch) => ({
                  ...ch,
                  married: true,
                  spouseName: spouse.fullName,
                  seenEvents: [...ch.seenEvents, 'milestone_marriage'],
                }),
              };
            },
          },
          {
            id: 'single',
            label: 'เลือกใช้ชีวิตเป็นโสดอย่างอิสระ',
            hint: 'คล่องตัวเรื่องเงินและเวลา',
            resolve: () => ({
              logTitle: 'เลือกเดินทางสายโสด',
              logDetail: 'โฟกัสที่เป้าหมายของตัวเอง สุขภาพ และอิสรภาพเต็มที่',
              tone: 'neutral',
              delta: {happiness: 4, skill: 5, money: 20000},
              customApply: (ch) => ({...ch, seenEvents: [...ch.seenEvents, 'milestone_marriage']}),
            }),
          },
        ],
      },
    };
  }

  // 7. Age 30-38: Have a child & plan child education
  if (
    char.age >= 30 &&
    char.age <= 39 &&
    char.married &&
    char.children.length === 0 &&
    !char.seenEvents.includes('milestone_child')
  ) {
    return {
      yearsStep: 2,
      event: {
        id: 'milestone_child',
        title: `อายุ ${char.age} ปี — จะมีลูกและวางแผนการศึกษาอย่างไร?`,
        description: 'การมีลูกคือความสุขยิ่งใหญ่แต่มาพร้อมค่าใช้จ่ายระยะยาว หากมีลูกคุณสามารถเลือก "เล่นต่อเป็นรุ่นลูก" ได้เมื่อจบชีวิตนี้!',
        category: 'ครอบครัว',
        scene: 'childhood',
        isMilestone: true,
        choices: [
          {
            id: 'kid_local',
            label: 'มีลูก 1 คน — เรียนโรงเรียนรัฐ/ใกล้บ้าน',
            hint: 'ค่าเลี้ยงดู ฿18,000/ปี',
            resolve: (c) => {
              const g: Gender = Math.random() < 0.5 ? 'male' : 'female';
              const n = generateThaiName(g, c.religion);
              const kid: ChildProfile = {
                name: n.firstName,
                nickname: n.nickname,
                gender: g,
                birthAgeOfParent: c.age,
                eduPlan: 'local',
                skillBonus: 6,
                connectionBonus: 4,
              };
              return {
                logTitle: `ได้ลูกน้อยชื่อ "น้อง${kid.nickname}"`,
                logDetail: 'วางแผนให้เรียนใกล้บ้านและเติบโตอย่างอบอุ่นพอเพียง',
                tone: 'milestone',
                delta: {happiness: 18, money: -20000, karma: 10, karmaReason: 'อุปการะเลี้ยงดูลูกน้อย'},
                customApply: (ch) => ({...ch, children: [...ch.children, kid], seenEvents: [...ch.seenEvents, 'milestone_child']}),
              };
            },
          },
          {
            id: 'kid_private',
            label: 'มีลูก 1 คน — ส่งโรงเรียนเอกชน',
            hint: 'ค่าเลี้ยงดู ฿55,000/ปี · ต่อยอดทักษะลูก',
            resolve: (c) => {
              const g: Gender = Math.random() < 0.5 ? 'male' : 'female';
              const n = generateThaiName(g, c.religion);
              const kid: ChildProfile = {
                name: n.firstName,
                nickname: n.nickname,
                gender: g,
                birthAgeOfParent: c.age,
                eduPlan: 'private',
                skillBonus: 14,
                connectionBonus: 12,
              };
              return {
                logTitle: `ได้ลูกน้อยชื่อ "น้อง${kid.nickname}" (แผนเอกชน)`,
                logDetail: 'ทุ่มเทออมเงินส่งลูกเข้าโรงเรียนเอกชนเพื่อเปิดประตูโอกาส',
                tone: 'milestone',
                delta: {happiness: 20, money: -45000, karma: 14, karmaReason: 'ทุ่มเทวางอนาคตที่ดีให้ลูก'},
                customApply: (ch) => ({...ch, children: [...ch.children, kid], seenEvents: [...ch.seenEvents, 'milestone_child']}),
              };
            },
          },
          {
            id: 'kid_inter',
            label: 'มีลูก 1 คน — ส่งโรงเรียนนานาชาติ',
            hint: 'ค่าเลี้ยงดู ฿160,000/ปี · ทุนชีวิตสูงมาก',
            disabled: char.stats.money < 200000,
            disabledReason: 'เงินสำรองยังไม่ถึง ฿200,000',
            resolve: (c) => {
              const g: Gender = Math.random() < 0.5 ? 'male' : 'female';
              const n = generateThaiName(g, c.religion);
              const kid: ChildProfile = {
                name: n.firstName,
                nickname: n.nickname,
                gender: g,
                birthAgeOfParent: c.age,
                eduPlan: 'international',
                skillBonus: 20,
                connectionBonus: 24,
              };
              return {
                logTitle: `ได้ลูกน้อยชื่อ "น้อง${kid.nickname}" (แผนอินเตอร์)`,
                logDetail: 'วางรากฐานภาษานานาชาติและสังคมระดับสูงให้ทายาทรุ่นต่อไป',
                tone: 'milestone',
                delta: {happiness: 22, money: -120000, karma: 16, karmaReason: 'ให้โอกาสการศึกษาที่ดีที่สุดแก่ลูก'},
                customApply: (ch) => ({...ch, children: [...ch.children, kid], seenEvents: [...ch.seenEvents, 'milestone_child']}),
              };
            },
          },
          {
            id: 'no_kid',
            label: 'ตกลงกันว่ายังไม่มีลูก (DINK)',
            hint: 'ไม่มีค่าเล่าเรียน · ใช้ชีวิตคู่สบายใจ',
            resolve: () => ({
              logTitle: 'ตัดสินใจไม่มีลูก',
              logDetail: 'ใช้เวลาดูแลกันและกัน พร้อมเก็บเงินไว้เผื่อวัยเกษียณ',
              tone: 'neutral',
              delta: {happiness: 5, money: 30000},
              customApply: (ch) => ({...ch, seenEvents: [...ch.seenEvents, 'milestone_child']}),
            }),
          },
        ],
      },
    };
  }

  // 8. Age 60: Retirement Milestone
  if (char.age >= 60 && !char.retired) {
    const pension =
      char.career === 'civil_servant'
        ? 22000
        : char.stats.money >= 2500000
          ? 14000
          : char.career === 'business'
            ? 8500
            : 3600; // สิทธิประกันสังคม + เบี้ยยังชีพ
    return {
      yearsStep: 3,
      event: {
        id: 'milestone_retire',
        title: 'อายุ 60 ปี — ก้าวเข้าสู่วัยเกษียณ',
        description: `เดินทางมาถึงหลักไมล์ 60 ปี คุณจะพักผ่อนอย่างสงบ รับเบี้ยยังชีพ/บำนาญราว ${formatBaht(pension)}/เดือน หรือยังคงทำงานเบาๆ ต่อไป?`,
        category: 'วัยชรา',
        scene: 'temple',
        isMilestone: true,
        choices: [
          {
            id: 'retire_peace',
            label: 'เกษียณเต็มตัว พักผ่อนกับครอบครัวและเข้าวัด',
            hint: `รายรับประจำ ${formatBaht(pension)}/เดือน · สุขภาพใจดีขึ้น`,
            resolve: () => ({
              logTitle: 'เกษียณอายุอย่างสง่างาม',
              logDetail: `ได้พักจากการทำงานหนัก หันมาดูแลสุขภาพและใช้เวลากับคนที่รัก`,
              tone: 'milestone',
              delta: {happiness: 14, health: 4, karma: 10, karmaReason: 'ปล่อยวางความโลภเข้าสู่วัยสงบ'},
              customApply: (ch) => ({
                ...ch,
                retired: true,
                career: 'retired',
                careerTitle: 'ผู้สูงอายุวัยเกษียณ',
                monthlyIncome: pension,
                isGreyPath: false,
              }),
            }),
          },
          {
            id: 'keep_light_work',
            label: 'ยังทำงานเบาๆ / ค้าขายหน้าบ้านต่อ',
            hint: 'ได้รายได้เสริม · เสี่ยงเหนื่อยง่ายขึ้น',
            resolve: () => ({
              logTitle: 'ยังสนุกกับการทำงานในวัย 60+',
              logDetail: 'เปิดร้านเล็กๆ หน้าบ้าน พอมีรายได้หมุนเวียนและไม่เหงา',
              tone: 'neutral',
              delta: {money: 80000, health: -5, happiness: 5},
              customApply: (ch) => ({
                ...ch,
                retired: true,
                career: 'retired',
                careerTitle: 'ผู้สูงอายุ (ค้าขายอิสระ)',
                monthlyIncome: pension + 6500,
                isGreyPath: false,
              }),
            }),
          },
        ],
      },
    };
  }

  // ===== RANDOM THAI LIFE EVENTS BY STAGE =====
  const pool: {event: GameEvent; yearsStep: number}[] = [];

  if (char.age < 6) {
    pool.push(
      {
        yearsStep: 2,
        event: {
          id: 'kid_temple_fair',
          title: 'งานวัดประจำปีของหมู่บ้าน',
          description: 'เสียงลำโพงและกลิ่นลูกชิ้นปิ้งลอยมาถึงหน้าบ้าน ผู้เลี้ยงดูพาคุณออกมาเดินงานวัดยามค่ำ',
          category: 'วัยเด็ก',
          scene: 'childhood',
          choices: [
            {
              id: 'merit',
              label: 'ร่วมหยอดตู้ทำบุญและตักไข่พาโชค',
              hint: 'ใจเบิกบาน',
              resolve: () => ({
                logTitle: 'ความทรงจำอบอุ่นในงานวัด',
                logDetail: 'ได้ตุ๊กตาตัวเล็กกลับบ้าน พร้อมรอยยิ้มเต็มแก้ม',
                tone: 'good',
                delta: {happiness: 10, karma: 4, karmaReason: 'ทำบุญตั้งแต่ยังเด็ก'},
              }),
            },
            {
              id: 'book',
              label: 'ขอให้ซื้อหนังสือภาพและชุดระบายสี',
              hint: 'เริ่มรักการเรียนรู้',
              resolve: () => ({
                logTitle: 'ได้หนังสือเล่มแรกในชีวิต',
                logDetail: 'นั่งวาดรูปและอ่านสะกดคำทุกเย็นใต้แสงไฟส้ม',
                tone: 'good',
                delta: {skill: 8, happiness: 5},
              }),
            },
          ],
        },
      },
      {
        yearsStep: 2,
        event: {
          id: 'kid_sick',
          title: 'ไข้เลือดออกระบาดช่วงหน้าฝน',
          description: 'ยุงลายชุกชุมรอบบ้านและคุณเริ่มมีไข้สูงกะทันหัน ต้องรีบดูแลรักษา',
          category: 'สุขภาพ',
          scene: 'childhood',
          choices: [
            {
              id: 'public_hosp',
              label: 'ไปโรงพยาบาลรัฐใช้สิทธิบัตรทอง',
              hint: 'ประหยัด · รอคิวนานหน่อย',
              resolve: () => ({
                logTitle: 'หายจากไข้เลือดออกที่โรงพยาบาลรัฐ',
                logDetail: 'คุณหมอและพยาบาลดูแลอย่างเต็มที่ ปลอดภัยกลับบ้าน',
                tone: 'neutral',
                delta: {health: -5, happiness: -3, money: -1500},
              }),
            },
            {
              id: 'private_hosp',
              label: 'เข้าโรงพยาบาลเอกชนทันที',
              hint: 'ค่าใช้จ่าย ฿15,000 · พักฟื้นไว',
              disabled: char.stats.money < 15000,
              disabledReason: 'งบครอบครัวไม่พอ',
              resolve: () => ({
                logTitle: 'รักษาตัวที่โรงพยาบาลเอกชน',
                logDetail: 'ฟื้นตัวเร็วและไม่กระทบสุขภาพระยะยาว',
                tone: 'good',
                delta: {health: 2, money: -15000, happiness: 2},
              }),
            },
          ],
        },
      }
    );
  } else if (char.age < 18) {
    pool.push(
      {
        yearsStep: 2,
        event: {
          id: 'school_activity',
          title: 'กิจกรรมช่วงปิดเทอม',
          description: 'ปิดเทอมใหญ่กำลังมาถึง เพื่อนๆ ต่างมีแผนของตัวเอง คุณอยากใช้เวลาช่วงนี้ทำอะไร?',
          category: 'วัยเรียน',
          scene: 'school',
          choices: [
            {
              id: 'tutor',
              label: 'ลงคอร์สติวเข้ม/แข่งขันวิชาการ',
              hint: 'ทักษะพุ่ง · เหนื่อยนิดหน่อย',
              resolve: () => ({
                logTitle: 'ทุ่มเทเรียนเสริมช่วงปิดเทอม',
                logDetail: 'คว้ารางวัลชมเชยในการแข่งขันวิชาการของโรงเรียน',
                tone: 'good',
                delta: {skill: 12, happiness: -2, money: -3000},
              }),
            },
            {
              id: 'sport',
              label: 'เล่นฟุตบอล/กีฬาสีกับเพื่อนทั้งกลุ่ม',
              hint: 'สุขภาพและเส้นสายดี',
              resolve: () => ({
                logTitle: 'มิตรภาพจากสนามหญ้าโรงเรียน',
                logDetail: 'ร่างกายแข็งแรงขึ้นและมีเพื่อนสนิทคอยช่วยเหลือกัน',
                tone: 'good',
                delta: {health: 8, connections: 9, happiness: 8},
              }),
            },
            {
              id: 'parttime',
              label: 'ทำงานพาร์ทไทม์ช่วยที่บ้าน',
              hint: 'ได้เงินเก็บ + ประสบการณ์ชีวิต',
              resolve: () => ({
                logTitle: 'ทำงานพิเศษช่วงปิดเทอม',
                logDetail: 'รู้คุณค่าของเงินทุกบาทและแบ่งเบาภาระครอบครัวได้',
                tone: 'good',
                delta: {money: 12000, skill: 5, health: -2, karma: 6, karmaReason: 'กตัญญูช่วยงานครอบครัว'},
              }),
            },
          ],
        },
      },
      {
        yearsStep: 2,
        event: {
          id: 'school_bully',
          title: 'เหตุการณ์กลั่นแกล้งในห้องเรียน',
          description: 'เพื่อนร่วมห้องคนหนึ่งถูกกลุ่มรุ่นพี่รีดไถเงินและล้อเลียนหลังเลิกเรียน ไม่มีครูอยู่แถวนั้น',
          category: 'สังคม',
          scene: 'school',
          choices: [
            {
              id: 'help',
              label: 'เข้าไปช่วยเพื่อนและไปตามครู',
              hint: 'อาจเจ็บตัวบ้างแต่ได้ใจเพื่อน',
              resolve: () => ({
                logTitle: 'กล้ายืนหยัดปกป้องเพื่อน',
                logDetail: 'ครูเข้ามาระงับเหตุทันเวลา เพื่อนคนนั้นขอบคุณคุณไม่รู้ลืม',
                tone: 'good',
                delta: {health: -3, connections: 8, happiness: 6, karma: 14, karmaReason: 'ปกป้องคนที่อ่อนแอกว่า'},
              }),
            },
            {
              id: 'walk_away',
              label: 'เดินหนีเพราะไม่อยากมีเรื่อง',
              hint: 'ปลอดภัยแต่รู้สึกผิดนิดๆ',
              resolve: () => ({
                logTitle: 'เลือกหลีกเลี่ยงความขัดแย้ง',
                logDetail: 'ไม่โดนลูกหลง แต่ภาพนั้นยังติดอยู่ในใจพักใหญ่',
                tone: 'neutral',
                delta: {happiness: -4, karma: -3, karmaReason: 'เพิกเฉยต่อคนถูกกลั่นแกล้ง'},
              }),
            },
          ],
        },
      },
      {
        yearsStep: 2,
        event: {
          id: 'school_exam_crunch',
          title: 'โค้งสุดท้ายก่อนสอบใหญ่ (TGAT/TPAT)',
          description: 'แรงกดดันจากการสอบเข้าเริ่มถาโถม เพื่อนบางคนอ่านหนังสือจนดึก บางคนแอบชวนไปคลายเครียด',
          category: 'วัยเรียน',
          scene: 'school',
          choices: [
            {
              id: 'cram',
              label: 'อ่านหนังสือทบทวนอย่างมีวินัย',
              hint: 'ทักษะเพิ่มชัดเจน · พักผ่อนน้อยลง',
              resolve: () => ({
                logTitle: 'เตรียมสอบอย่างเต็มกำลัง',
                logDetail: 'ทำคะแนนจำลองได้สูงขึ้นมาก พร้อมรับมือสนามสอบจริง',
                tone: 'good',
                delta: {skill: 14, health: -4, happiness: -2},
              }),
            },
            {
              id: 'balance',
              label: 'พักผ่อนให้พอและติวเป็นกลุ่มกับเพื่อน',
              hint: 'ได้ทั้งทักษะและเพื่อนร่วมสู้',
              resolve: () => ({
                logTitle: 'ติวสอบอย่างสมดุลกับแก๊งเพื่อน',
                logDetail: 'คะแนนดีขึ้นแถมสุขภาพจิตยังสดใส',
                tone: 'good',
                delta: {skill: 8, connections: 7, happiness: 6},
              }),
            },
          ],
        },
      }
    );
  } else if (char.age < 60) {
    pool.push(
      {
        yearsStep: 3,
        event: {
          id: 'adult_side_hustle',
          title: 'เศรษฐกิจตึงมือ — โอกาสหารายได้เสริม',
          description: 'ค่าครองชีพขยับขึ้นทุกปี คุณกำลังคิดจะใช้เวลาหลังเลิกงานทำอะไรบางอย่างเพื่อเพิ่มความมั่นคง',
          category: 'การเงิน',
          scene: 'work',
          choices: [
            {
              id: 'learn_skill',
              label: 'ลงเรียนทักษะใหม่ (AI/ภาษา/บัญชี)',
              hint: 'ค่าเรียน ฿12,000 · ต่อยอดเงินเดือน',
              cost: 12000,
              resolve: () => ({
                logTitle: 'พัฒนาทักษะใหม่จนได้รับโอกาสเลื่อนขั้น',
                logDetail: 'เงินเดือนปรับขึ้นและมีงานเสริมเข้ามาเรื่อยๆ',
                tone: 'good',
                delta: {money: -12000, skill: 12, connections: 5},
                customApply: (c) => ({...c, monthlyIncome: Math.round(c.monthlyIncome * 1.12)}),
              }),
            },
            {
              id: 'street_food',
              label: 'เปิดร้านข้าวกล่อง/น้ำชงขายวันหยุด',
              hint: 'เหนื่อยเพิ่ม · ได้เงินหมุนดี',
              resolve: () => ({
                logTitle: 'ขายของวันหยุดสุดสัปดาห์',
                logDetail: 'ได้ลูกค้าประจำในซอย มีเงินเก็บก้อนเล็กเพิ่มขึ้น',
                tone: 'good',
                delta: {money: 55000, health: -4, connections: 6, happiness: 2},
              }),
            },
            {
              id: 'grey_offer',
              label: 'รับจ้างปล่อยกู้นอกระบบ / เปิดรับฝากบัญชี',
              hint: 'เงินก้อนโต ฿180,000 · เสี่ยงคุกสูง',
              isGreyOption: true,
              resolve: () => ({
                logTitle: 'ก้าวเข้าสู่งานสายสีเทา',
                logDetail: 'เงินเข้าบัญชีไวมากแต่ต้องแลกมากับความไม่สบายใจและความเสี่ยงทางกฎหมาย',
                tone: 'crime',
                delta: {money: 180000, happiness: -6, connections: 8, karma: -28, karmaReason: 'หาเงินจากการปล่อยกู้โหด/บัญชีม้า'},
                customApply: (c) => ({...c, isGreyPath: true}),
              }),
            },
          ],
        },
      },
      {
        yearsStep: 3,
        event: {
          id: 'adult_pm25_health',
          title: 'ฝุ่น PM 2.5 และความเครียดสะสม',
          description: 'หลายเดือนที่ผ่านมาคุณไอเรื้อรังและนอนไม่ค่อยหลับ ร่างกายเริ่มส่งสัญญาณเตือนให้พักบ้าง',
          category: 'สุขภาพ',
          scene: 'work',
          choices: [
            {
              id: 'checkup',
              label: 'ตรวจสุขภาพชุดใหญ่และออกกำลังกายจริงจัง',
              hint: 'ใช้เงิน ฿15,000 · ฟื้นสุขภาพชัด',
              cost: 15000,
              resolve: () => ({
                logTitle: 'หันมาดูแลสุขภาพอย่างจริงจัง',
                logDetail: 'ลดอาหารหวานมัน วิ่งตอนเย็นสม่ำเสมอ ร่างกายสดชื่นขึ้นมาก',
                tone: 'good',
                delta: {money: -15000, health: 12, happiness: 8},
              }),
            },
            {
              id: 'ignore',
              label: 'ซื้อยากินเองแล้วลุยงานต่อ',
              hint: 'ประหยัดเงิน · สุขภาพลดลง',
              resolve: () => ({
                logTitle: 'ฝืนทำงานทั้งที่ร่างกายอ่อนล้า',
                logDetail: 'ประหยัดค่ารักษาได้ชั่วคราว แต่สุขภาพถดถอยลง',
                tone: 'bad',
                delta: {health: -10, money: 15000, happiness: -5},
              }),
            },
          ],
        },
      },
      {
        yearsStep: 3,
        event: {
          id: 'adult_parent_care',
          title: 'ผู้มีพระคุณ/ญาติผู้ใหญ่ล้มป่วยกะทันหัน',
          description: 'โทรศัพท์จากบ้านเกิดดังขึ้นตอนดึก แจ้งว่าคนที่เลี้ยงคุณมาต้องเข้ารักษาตัวและมีค่ารักษาพอสมควร',
          category: 'ครอบครัว',
          scene: 'temple',
          choices: [
            {
              id: 'pay_full',
              label: 'ส่งเงินกลับไปดูแลเต็มที่ ฿60,000',
              hint: 'เงินลดลง · ใจอิ่มเอม',
              cost: 60000,
              resolve: () => ({
                logTitle: 'ช่วยค่ารักษาผู้มีพระคุณอย่างเต็มกำลัง',
                logDetail: 'ท่านอาการดีขึ้นและอวยพรให้คุณเจริญรุ่งเรือง',
                tone: 'good',
                delta: {money: -60000, happiness: 10, karma: 24, karmaReason: 'กตัญญูดูแลผู้มีพระคุณยามเจ็บป่วย'},
              }),
            },
            {
              id: 'visit_help',
              label: 'ลางานกลับไปเฝ้าไข้และช่วยตามกำลัง ฿15,000',
              hint: 'ประคับประคองทั้งเงินและน้ำใจ',
              cost: 15000,
              resolve: () => ({
                logTitle: 'กลับบ้านเกิดไปเฝ้าไข้อย่างอบอุ่น',
                logDetail: 'แม้ไม่รวยแต่ก็อยู่เคียงข้างในยามจำเป็น',
                tone: 'good',
                delta: {money: -15000, happiness: 6, karma: 14, karmaReason: 'ดูแลคนในครอบครัวด้วยใจ'},
              }),
            },
            {
              id: 'refuse',
              label: 'บอกปัดว่าไม่ว่างและเงินไม่พอ',
              hint: 'เก็บเงินไว้เอง',
              resolve: () => ({
                logTitle: 'ไม่ได้กลับไปเยี่ยมในยามลำบาก',
                logDetail: 'ประหยัดเงินได้ แต่ความรู้สึกค้างคาใจยังคงอยู่',
                tone: 'bad',
                delta: {happiness: -8, connections: -6, karma: -18, karmaReason: 'ทอดทิ้งผู้มีพระคุณยามเจ็บไข้'},
              }),
            },
          ],
        },
      },
      {
        yearsStep: 3,
        event: {
          id: 'adult_investment',
          title: 'เพื่อนสนิทชวนลงทุน',
          description: 'เพื่อนสมัยเรียนส่งข้อความมาชวนลงขันกับโปรเจกต์ใหม่ บอกว่าจะได้ผลตอบแทนงดงามในปีเดียว',
          category: 'การเงิน',
          scene: 'work',
          choices: [
            {
              id: 'invest_smart',
              label: 'แบ่งเงินเย็นไปลงทุน ฿50,000 (มีโอกาสกำไร/ขาดทุน)',
              hint: char.stats.skill >= 50 ? 'ทักษะวิเคราะห์ดี ช่วยลดความเสี่ยง' : 'เสี่ยงสูญเงินครึ่งหนึ่ง',
              cost: 50000,
              resolve: (c) => {
                const win = c.stats.skill >= 50 ? Math.random() < 0.7 : Math.random() < 0.48;
                return {
                  logTitle: win ? 'การลงทุนออกดอกออกผล!' : 'โปรเจกต์สะดุด ขาดทุนบางส่วน',
                  logDetail: win ? 'ได้กำไรกลับมาช่วยเพิ่มเงินออมเป็นกอบเป็นกำ' : 'ถือเป็นบทเรียนราคาแพงในเรื่องการเงิน',
                  tone: win ? 'good' : 'bad',
                  delta: {money: win ? 135000 : -50000, happiness: win ? 10 : -8, skill: 4},
                };
              },
            },
            {
              id: 'lottery',
              label: 'เสี่ยงโชคซื้อสลาก/หวยแทน (฿3,000)',
              hint: 'ลุ้นโชคเล็กๆ พอตื่นเต้น',
              resolve: () => {
                const hit = Math.random() < 0.16;
                return {
                  logTitle: hit ? 'ถูกรางวัลเลขท้าย! ได้เฮกันทั้งบ้าน' : 'ไม่ถูกรางวัลตามคาด',
                  logDetail: hit ? 'ได้เงินก้อนพิเศษมาฉลองมื้ออร่อย' : 'เก็บใบหวยไว้ดูต่างหน้าแล้วกลับไปทำงานต่อ',
                  tone: hit ? 'good' : 'neutral',
                  delta: {money: hit ? 32000 : -3000, happiness: hit ? 12 : -2},
                };
              },
            },
            {
              id: 'pass',
              label: 'เก็บเงินสดไว้ในบัญชีออมทรัพย์อย่างปลอดภัย',
              hint: 'ไม่เสี่ยง · อุ่นใจ',
              resolve: () => ({
                logTitle: 'รักษาเงินต้นไว้อย่างรอบคอบ',
                logDetail: 'ไม่หวือหวาแต่ปลอดภัยเมื่อเกิดเหตุฉุกเฉิน',
                tone: 'neutral',
                delta: {money: 12000, happiness: 3},
              }),
            },
          ],
        },
      },
      {
        yearsStep: 3,
        event: {
          id: 'adult_charity',
          title: 'เหตุการณ์น้ำท่วมใหญ่ในภูมิภาค',
          description: 'หลายจังหวัดจมอยู่ใต้น้ำ บ้านเรือนเสียหายจำนวนมาก กลุ่มอาสากำลังเปิดรับความช่วยเหลือ',
          category: 'สังคม',
          scene: 'temple',
          choices: [
            {
              id: 'donate_big',
              label: 'บริจาคเงินและสิ่งของ ฿25,000',
              hint: 'ช่วยเหลือผู้ประสบภัย',
              cost: 25000,
              resolve: () => ({
                logTitle: 'ร่วมบริจาคช่วยผู้ประสบภัยน้ำท่วม',
                logDetail: 'น้ำใจเล็กๆ ของคุณกลายเป็นมื้ออาหารอุ่นๆ ของหลายครอบครัว',
                tone: 'good',
                delta: {money: -25000, happiness: 10, connections: 6, karma: 22, karmaReason: 'บริจาคช่วยผู้ประสบภัยน้ำท่วม'},
              }),
            },
            {
              id: 'volunteer',
              label: 'ลงพื้นที่ช่วยแพ็กของและแจกข้าวกล่อง',
              hint: 'เหนื่อยหน่อย · ได้มิตรภาพแน่นแฟ้น',
              resolve: () => ({
                logTitle: 'ลงพื้นที่อาสาช่วยผู้ประสบภัย',
                logDetail: 'ได้เห็นรอยยิ้มและน้ำใจคนไทยที่แท้จริง',
                tone: 'good',
                delta: {health: -3, happiness: 12, connections: 10, karma: 18, karmaReason: 'ลงแรงเป็นจิตอาสาช่วยเหลือสังคม'},
              }),
            },
            {
              id: 'skip',
              label: 'แค่ติดตามข่าวจากหน้าจอ',
              hint: 'ประหยัดเงินและแรง',
              resolve: () => ({
                logTitle: 'ติดตามข่าวน้ำท่วมอยู่เงียบๆ',
                logDetail: 'ช่วงนี้ตัวเองก็ยังต้องประหยัดเช่นกัน',
                tone: 'neutral',
                delta: {happiness: -1},
              }),
            },
          ],
        },
      },
      {
        yearsStep: 3,
        event: {
          id: 'adult_corruption_tempt',
          title: 'โอกาสลัดขั้นตอน / ผลประโยชน์ทับซ้อน',
          description: 'มีคนกระซิบเสนอ "ค่าน้ำชา" ก้อนโตแลกกับการช่วยหลับตาข้างหนึ่งเซ็นเอกสารผ่านให้',
          category: 'สายสีเทา',
          scene: 'work',
          choices: [
            {
              id: 'take_bribe',
              label: 'รับเงินใต้โต๊ะ ฿220,000',
              hint: 'เงินก้อนโตทันที · เสี่ยงโดนตรวจสอบ',
              isGreyOption: true,
              resolve: () => {
                const caught = Math.random() < 0.25;
                if (caught) {
                  return {
                    logTitle: 'ถูกจับได้ว่าเรียกรับสินบน!',
                    logDetail: 'เรื่องแดงถึงหน่วยงาน โดนยึดเงินและดำเนินคดี',
                    tone: 'crime',
                    delta: {money: -80000, connections: -18, happiness: -20, karma: -35, karmaReason: 'ทุจริตเรียกรับสินบนจนถูกดำเนินคดี'},
                    customApply: (c) => ({...c, prisonYearsLeft: 3, career: 'prison', careerTitle: 'ต้องโทษในเรือนจำ (เหลือ 3 ปี)'}),
                  };
                }
                return {
                  logTitle: 'รับเงินใต้โต๊ะสำเร็จโดยไม่มีใครรู้',
                  logDetail: 'บัญชีธนาคารอู้ฟู่ขึ้นทันที แต่ความซื่อสัตย์ถูกแลกไปแล้ว',
                  tone: 'crime',
                  delta: {money: 220000, karma: -30, karmaReason: 'ทุจริตรับสินบนเพื่อผลประโยชน์ส่วนตัว'},
                };
              },
            },
            {
              id: 'refuse_honest',
              label: 'ปฏิเสธอย่างหนักแน่นและทำตามขั้นตอน',
              hint: 'นอนหลับสบายใจ',
              resolve: () => ({
                logTitle: 'ยืนหยัดในความซื่อสัตย์',
                logDetail: 'ไม่ได้เงินทางลัด แต่ความภูมิใจและชื่อเสียงยังสะอาด',
                tone: 'good',
                delta: {happiness: 8, connections: 4, karma: 20, karmaReason: 'ปฏิเสธสินบนและยึดมั่นความถูกต้อง'},
              }),
            },
          ],
        },
      }
    );

    if (char.isGreyPath) {
      pool.push({
        yearsStep: 2,
        event: {
          id: 'grey_quit_or_deep',
          title: 'จุดวัดใจในเส้นทางสีเทา',
          description: 'ตำรวจเริ่มลงพื้นที่กวาดล้างเครือข่ายใกล้ตัว คุณจะล้างมือกลับไปใช้ชีวิตสุจริต หรือทุ่มสุดตัวรับงานใหญ่?',
          category: 'สายสีเทา',
          scene: 'work',
          choices: [
            {
              id: 'quit_grey',
              label: 'ล้างมือถอนตัว กลับไปทำมาหากินสุจริต',
              hint: 'รายได้ลดฮวบ · แต่หลุดพ้นความเสี่ยงคุก',
              resolve: (c) => ({
                logTitle: 'ตัดสินใจหันหลังให้เส้นทางสีเทา',
                logDetail: 'รายได้ลดลงมากแต่กลับมาใช้ชีวิตได้อย่างเปิดเผยและสงบใจ',
                tone: 'good',
                delta: {happiness: 14, karma: 20, karmaReason: 'กลับใจเลิกทำธุรกิจผิดกฎหมาย'},
                customApply: (ch) => ({
                  ...ch,
                  isGreyPath: false,
                  career: 'business',
                  careerTitle: 'ค้าขายสุจริต',
                  monthlyIncome: getCareerSalary('business', c.stats.skill, c.currentProvince.tier),
                }),
              }),
            },
            {
              id: 'double_down',
              label: 'ลุยต่อ! รับดีลฟอกเงินก้อนยักษ์ ฿500,000',
              hint: 'รวยเร็วสุดขีด · เสี่ยงติดคุกหนัก',
              isGreyOption: true,
              resolve: () => {
                const bust = Math.random() < 0.42;
                if (bust) {
                  return {
                    logTitle: 'แผนแตก! ถูกจับคาหนังคาเขา',
                    logDetail: 'ถูกศาลตัดสินจำคุก 6 ปี และอายัดทรัพย์สินเกือบทั้งหมด',
                    tone: 'crime',
                    delta: {money: -300000, happiness: -25, connections: -22, karma: -40, karmaReason: 'ขยายขบวนการผิดกฎหมายจนถูกจับ'},
                    customApply: (ch) => ({
                      ...ch,
                      isGreyPath: false,
                      prisonYearsLeft: 6,
                      career: 'prison',
                      careerTitle: 'ต้องโทษในเรือนจำ (เหลือ 6 ปี)',
                    }),
                  };
                }
                return {
                  logTitle: 'กวาดเงินก้อนยักษ์จากดีลสีเทา',
                  logDetail: 'ได้เงินมหาศาลมาครอบครอง แต่ต้องคอยเหลียวหลังตลอดชีวิต',
                  tone: 'crime',
                  delta: {money: 500000, happiness: -8, karma: -42, karmaReason: 'มีส่วนร่วมในคดีฟอกเงินขนาดใหญ่'},
                };
              },
            },
          ],
        },
      });
    }
  } else {
    // Elderly Events (60+)
    pool.push(
      {
        yearsStep: 3,
        event: {
          id: 'senior_temple',
          title: 'เช้าวันพระอันแสนสงบ',
          description: 'อากาศยามเช้าเย็นสบาย ลมโชยพัดใบโพธิ์ไหวเบาๆ คุณอยากใช้เวลาช่วงบั้นปลายอย่างไร?',
          category: 'วัยชรา',
          scene: 'temple',
          choices: [
            {
              id: 'give_merit',
              label: 'ใส่บาตร ฟังธรรม และแบ่งปันแก่ผู้ยากไร้',
              hint: 'ใจสงบเย็นสบาย',
              resolve: () => ({
                logTitle: 'ใช้ชีวิตบั้นปลายอย่างสงบเย็น',
                logDetail: 'ยิ้มรับทุกเช้าวันใหม่โดยไม่ยึดติดกับเรื่องที่ผ่านมา',
                tone: 'good',
                delta: {happiness: 12, health: 2, money: -8000, karma: 20, karmaReason: 'ทำบุญให้ทานสม่ำเสมอในวัยชรา'},
              }),
            },
            {
              id: 'storytelling',
              label: 'เล่าเรื่องราวชีวิตและให้คำปรึกษาคนรุ่นใหม่',
              hint: 'มีคนเคารพรักเพิ่มขึ้น',
              resolve: () => ({
                logTitle: 'ส่งต่อบทเรียนชีวิตให้คนรุ่นหลัง',
                logDetail: 'เด็กๆ ในซอยและลูกหลานแวะมาเยี่ยมเยียนไม่ขาดสาย',
                tone: 'good',
                delta: {happiness: 14, connections: 10, karma: 14, karmaReason: 'ถ่ายทอดภูมิปัญญาแก่คนรุ่นใหม่'},
              }),
            },
          ],
        },
      },
      {
        yearsStep: 3,
        event: {
          id: 'senior_health',
          title: 'สุขภาพในวัยไม้ใกล้ฝั่ง',
          description: 'ช่วงนี้อาการปวดข้อและความดันเริ่มกำเริบ แพทย์แนะนำให้ดูแลใกล้ชิดมากขึ้น',
          category: 'สุขภาพ',
          scene: 'temple',
          choices: [
            {
              id: 'care_good',
              label: 'เข้ารักษาและกายภาพบำบัดสม่ำเสมอ',
              hint: 'ค่าดูแล ฿45,000 · ยืดอายุขัย',
              cost: 45000,
              resolve: () => ({
                logTitle: 'ดูแลร่างกายตามคำแนะนำแพทย์',
                logDetail: 'ยังคงเดินออกกำลังกายตอนเช้าได้ด้วยตัวเองอย่างภาคภูมิใจ',
                tone: 'good',
                delta: {money: -45000, health: 8, happiness: 5},
              }),
            },
            {
              id: 'gold_card',
              label: 'รับยาต่อเนื่องตามสิทธิบัตรทอง',
              hint: 'ประหยัดเงินเก็บไว้ให้ลูกหลาน',
              resolve: () => ({
                logTitle: 'รับการรักษาตามสิทธิสวัสดิการรัฐ',
                logDetail: 'ประหยัดเงินเก็บไว้ได้ แต่นัดตรวจคิวยาวและเหนื่อยง่ายขึ้น',
                tone: 'neutral',
                delta: {health: -5, happiness: 1},
              }),
            },
          ],
        },
      }
    );
  }

  // Pick a random event from pool avoiding repeating immediate last event if possible
  const fresh = pool.filter((p) => !char.seenEvents.slice(-2).includes(p.event.id));
  const chosen = fresh.length > 0 ? fresh[Math.floor(Math.random() * fresh.length)] : pool[Math.floor(Math.random() * pool.length)];

  // Append seen event ID cleanly when resolved via wrapper
  const origEvent = chosen.event;
  return {
    yearsStep: chosen.yearsStep,
    event: {
      ...origEvent,
      choices: origEvent.choices.map((ch) => ({
        ...ch,
        resolve: (c) => {
          const out = ch.resolve(c);
          const prevCustom = out.customApply;
          return {
            ...out,
            customApply: (state) => {
              const updated = prevCustom ? prevCustom(state) : state;
              return {
                ...updated,
                seenEvents: [...updated.seenEvents.slice(-10), origEvent.id],
              };
            },
          };
        },
      })),
    },
  };
}
