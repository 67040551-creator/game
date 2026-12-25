import {Gender, Religion} from './types';

const MALE_FIRST_BUDDHIST = [
  'สมชาย', 'กิตติพงศ์', 'ธนากร', 'ณัฐพล', 'ภูมิพัฒน์', 'ศุภชัย', 'ธีรภัทร', 'ปิยะวัฒน์',
  'ชานนท์', 'วรพล', 'อนุชา', 'เอกชัย', 'ก้องภพ', 'จิรายุ', 'รณกร', 'พชร', 'นพดล', 'วีระพล',
];

const FEMALE_FIRST_BUDDHIST = [
  'กัญญา', 'ณัฐธิดา', 'ศิริพร', 'ชนิสรา', 'พิชญา', 'พิมพ์ชนก', 'ปภาวรินท์', 'อารียา',
  'สุธิดา', 'แพรวา', 'วราภรณ์', 'กมลชนก', 'นฤมล', 'รัตนา', 'มณีรัตน์', 'ชลธิชา', 'พลอยใส', 'ญาดา',
];

const MALE_FIRST_MUSLIM = [
  'มูฮัมหมัด', 'อับดุลเลาะห์', 'อิบรอฮีม', 'ฟารีส', 'อาดัม', 'ซัลมาน', 'ฮาฟิส', 'ยูซุฟ',
];

const FEMALE_FIRST_MUSLIM = [
  'ฟาติมะฮ์', 'อามีนะฮ์', 'ซาร่า', 'นูรฮายาตี', 'มารียัม', 'ฮัสนา', 'ซัลมา', 'ยัสมีน',
];

const MALE_FIRST_CHRISTIAN = [
  'ปิติ', 'ดนัย', 'ปีเตอร์', 'โทมัส', 'เอ็มมานูเอล', 'คาเล็บ', 'พอล',
];

const FEMALE_FIRST_CHRISTIAN = [
  'มารีอา', 'แอนนา', 'เกรซ', 'ลินดา', 'มิเชล', 'จอย', 'ริเบคก้า',
];

const SURNAMES = [
  'สุขสมบูรณ์', 'ใจดี', 'เจริญสุข', 'ศรีสุวรรณ', 'วงศ์สกุล', 'ทองแท้', 'มีสุข', 'รัตนโชติ',
  'บุญมาก', 'พงศ์ไพศาล', 'อินทร์จันทร์', 'แสงทอง', 'วัฒนากูล', 'คำแก้ว', 'จันทร์เพ็ญ', 'สิงห์โต',
  'นาคเจริญ', 'พิทักษ์ไทย', 'มั่นคง', 'ทรัพย์ทวี', 'แก้วมณี', 'รุ่งเรือง', 'ปิ่นทอง', 'ไกรสร',
];

const MUSLIM_SURNAMES = [
  'มะแซ', 'ดอเลาะ', 'สาและ', 'หะยี', 'บือราเฮง', 'ยะลา', 'มามะ', 'แวหะยี',
];

const NICK_MALE = ['ต้น', 'บีม', 'นนท์', 'เจ', 'โอ๊ต', 'มิกซ์', 'กอล์ฟ', 'อาร์ม', 'ฟลุ๊ค', 'ปอนด์', 'ภู', 'เติ้ล', 'บอส', 'เต้ย'];
const NICK_FEMALE = ['มิ้นท์', 'เมย์', 'ฟ้า', 'พลอย', 'แนน', 'แพร', 'มายด์', 'บิว', 'ไอซ์', 'นิว', 'เฟิร์น', 'น้ำ', 'จูน', 'ออม'];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateThaiName(gender: Gender, religion: Religion, fixedSurname?: string): {
  fullName: string;
  firstName: string;
  surname: string;
  nickname: string;
} {
  let firstName: string;
  let surname: string;

  if (religion === 'อิสลาม') {
    firstName = gender === 'male' ? pick(MALE_FIRST_MUSLIM) : pick(FEMALE_FIRST_MUSLIM);
    surname = fixedSurname ?? pick(MUSLIM_SURNAMES);
  } else if (religion === 'คริสต์') {
    firstName = gender === 'male' ? pick(MALE_FIRST_CHRISTIAN) : pick(FEMALE_FIRST_CHRISTIAN);
    surname = fixedSurname ?? pick(SURNAMES);
  } else {
    firstName = gender === 'male' ? pick(MALE_FIRST_BUDDHIST) : pick(FEMALE_FIRST_BUDDHIST);
    surname = fixedSurname ?? pick(SURNAMES);
  }

  const nickname = gender === 'male' ? pick(NICK_MALE) : pick(NICK_FEMALE);
  return {
    firstName,
    surname,
    fullName: `${firstName} ${surname}`,
    nickname,
  };
}
