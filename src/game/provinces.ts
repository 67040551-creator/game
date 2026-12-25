import {Province} from './types';

// All 77 provinces of Thailand with realistic resident counts (scaled ≈ 65.0M)
export const THAI_PROVINCES: Province[] = [
  // กรุงเทพฯ และปริมณฑล
  {id: 'bkk', name: 'กรุงเทพมหานคร', region: 'กรุงเทพฯ และปริมณฑล', population: 5471000, tier: 1, flavor: 'เมืองหลวงที่ไม่เคยหลับ รถติดแต่โอกาสมาก'},
  {id: 'sp', name: 'สมุทรปราการ', region: 'กรุงเทพฯ และปริมณฑล', population: 1368000, tier: 1, flavor: 'เมืองโรงงาน นิคมอุตสาหกรรม และสนามบิน'},
  {id: 'nbi', name: 'นนทบุรี', region: 'กรุงเทพฯ และปริมณฑล', population: 1308000, tier: 1, flavor: 'ชานเมืองขยายตัวไว ใกล้ศูนย์ราชการและรถไฟฟ้า'},
  {id: 'pte', name: 'ปทุมธานี', region: 'กรุงเทพฯ และปริมณฑล', population: 1207000, tier: 1, flavor: 'ดงมหาวิทยาลัย ตลาดไท และย่านอุตสาหกรรม'},
  {id: 'npt', name: 'นครปฐม', region: 'กรุงเทพฯ และปริมณฑล', population: 922000, tier: 2, flavor: 'เมืองพระปฐมเจดีย์ ข้าวหมูแดง และสวนผลไม้'},
  {id: 'skn', name: 'สมุทรสาคร', region: 'กรุงเทพฯ และปริมณฑล', population: 589000, tier: 1, flavor: 'ศูนย์กลางอาหารทะเลและโรงงานริมอ่าวไทย'},

  // ภาคอีสาน
  {id: 'nma', name: 'นครราชสีมา', region: 'ภาคอีสาน', population: 2630000, tier: 2, flavor: 'ประตูสู่อีสาน เมืองใหญ่และฐานเศรษฐกิจภูมิภาค'},
  {id: 'ubn', name: 'อุบลราชธานี', region: 'ภาคอีสาน', population: 1869000, tier: 2, flavor: 'เมืองดอกบัวงาม แม่น้ำสองสี และวัฒนธรรมอีสานใต้'},
  {id: 'kkn', name: 'ขอนแก่น', region: 'ภาคอีสาน', population: 1781000, tier: 2, flavor: 'ศูนย์กลางการศึกษา การแพทย์ และสตาร์ทอัพอีสาน'},
  {id: 'brm', name: 'บุรีรัมย์', region: 'ภาคอีสาน', population: 1579000, tier: 3, flavor: 'เมืองกีฬา ปราสาทหิน และทุ่งนาอันกว้างใหญ่'},
  {id: 'udn', name: 'อุดรธานี', region: 'ภาคอีสาน', population: 1563000, tier: 2, flavor: 'ประตูสู่อินโดจีน เมืองการค้าคึกคัก'},
  {id: 'ssk', name: 'ศรีสะเกษ', region: 'ภาคอีสาน', population: 1454000, tier: 3, flavor: 'ดินแดนหอมแดง ทุเรียนภูเขาไฟ และเกษตรกรรม'},
  {id: 'srn', name: 'สุรินทร์', region: 'ภาคอีสาน', population: 1372000, tier: 3, flavor: 'เมืองช้าง ผ้าไหมสวย และข้าวหอมมะลิทุ่งกุลาร้องไห้'},
  {id: 'ret', name: 'ร้อยเอ็ด', region: 'ภาคอีสาน', population: 1291000, tier: 3, flavor: 'ทุ่งกุลา หอโหวด และครอบครัวอบอุ่นสายเกษตร'},
  {id: 'cpm', name: 'ชัยภูมิ', region: 'ภาคอีสาน', population: 1118000, tier: 3, flavor: 'ทุ่งดอกกระเจียว พืชไร่ และเทือกเขาพญาฝ่อ'},
  {id: 'skm', name: 'สกลนคร', region: 'ภาคอีสาน', population: 1145000, tier: 3, flavor: 'เมืองธรรมะ ผ้าย้อมคราม และสายลมหนาว'},
  {id: 'ksn', name: 'กาฬสินธุ์', region: 'ภาคอีสาน', population: 974000, tier: 3, flavor: 'ดินแดนไดโนเสาร์ ผ้าไหมแพรวา และน้ำใจงาม'},
  {id: 'mkm', name: 'มหาสารคาม', region: 'ภาคอีสาน', population: 944000, tier: 2, flavor: 'ตักสิลานคร เมืองนักศึกษาแห่งอีสานกลาง'},
  {id: 'nkp', name: 'นครพนม', region: 'ภาคอีสาน', population: 716000, tier: 3, flavor: 'เมืองริมโขงเงียบสงบ อากาศดี และพระธาตุพนม'},
  {id: 'lei', name: 'เลย', region: 'ภาคอีสาน', population: 638000, tier: 3, flavor: 'เมืองภูเขาอากาศเย็น เชียงคาน และไร่สตรอว์เบอร์รี'},
  {id: 'yst', name: 'ยโสธร', region: 'ภาคอีสาน', population: 531000, tier: 3, flavor: 'เมืองบั้งไฟ ข้าวหอมมะลิอินทรีย์'},
  {id: 'nki', name: 'หนองคาย', region: 'ภาคอีสาน', population: 516000, tier: 3, flavor: 'เมืองน่าอยู่ริมโขง ตรงข้ามเวียงจันทน์'},
  {id: 'nbp', name: 'หนองบัวลำภู', region: 'ภาคอีสาน', population: 509000, tier: 3, flavor: 'เมืองสงบเชิงเขาและวิถีชีวิตเกษตรกรรม'},
  {id: 'bkn', name: 'บึงกาฬ', region: 'ภาคอีสาน', population: 422000, tier: 3, flavor: 'จังหวัดน้องใหม่ ริมโขงและสวนยางพารา'},
  {id: 'acr', name: 'อำนาจเจริญ', region: 'ภาคอีสาน', population: 375000, tier: 3, flavor: 'เมืองเล็กเรียบง่าย ผู้คนเป็นมิตร'},
  {id: 'mdh', name: 'มุกดาหาร', region: 'ภาคอีสาน', population: 351000, tier: 3, flavor: 'เมืองชายแดนการค้าข้ามแม่น้ำโขง'},

  // ภาคเหนือ
  {id: 'cmi', name: 'เชียงใหม่', region: 'ภาคเหนือ', population: 1792000, tier: 2, flavor: 'เมืองศิลปวัฒนธรรม ท่องเที่ยว และคาเฟ่กลางหุบเขา'},
  {id: 'cri', name: 'เชียงราย', region: 'ภาคเหนือ', population: 1299000, tier: 2, flavor: 'เหนือสุดแดนสยาม ดอยสวย ชา กาแฟ และศิลปะ'},
  {id: 'nks', name: 'นครสวรรค์', region: 'ภาคเหนือ', population: 1031000, tier: 2, flavor: 'ปากน้ำโพ ชุมทางระหว่างเหนือกับกลาง'},
  {id: 'psn', name: 'พิษณุโลก', region: 'ภาคเหนือ', population: 846000, tier: 2, flavor: 'เมืองสองแคว ศูนย์กลางภาคเหนือตอนล่าง'},
  {id: 'pnb', name: 'เพชรบูรณ์', region: 'ภาคเหนือ', population: 978000, tier: 3, flavor: 'เมืองทะเลหมอก ไร่กะหล่ำ และมะขามหวาน'},
  {id: 'lpg', name: 'ลำปาง', region: 'ภาคเหนือ', population: 718000, tier: 3, flavor: 'เมืองรถม้า เซรามิก และวิถีสโลว์ไลฟ์'},
  {id: 'kpt', name: 'กำแพงเพชร', region: 'ภาคเหนือ', population: 709000, tier: 3, flavor: 'เมืองกล้วยไข่ อุทยานประวัติศาสตร์ และไร่อ้อย'},
  {id: 'stg', name: 'สุโขทัย', region: 'ภาคเหนือ', population: 583000, tier: 3, flavor: 'เมืองมรดกโลก วิถีเรียบง่ายริมแม่น้ำยม'},
  {id: 'pct', name: 'พิจิตร', region: 'ภาคเหนือ', population: 527000, tier: 3, flavor: 'เมืองชาละวัน ทุ่งนาเขียวขจี'},
  {id: 'nan', name: 'น่าน', region: 'ภาคเหนือ', population: 474000, tier: 3, flavor: 'เมืองน่ารักกลางขุนเขา อากาศบริสุทธิ์'},
  {id: 'pyo', name: 'พะเยา', region: 'ภาคเหนือ', population: 462000, tier: 3, flavor: 'กว๊านพะเยายามเย็น ชีวิตไม่เร่งรีบ'},
  {id: 'pre', name: 'แพร่', region: 'ภาคเหนือ', population: 430000, tier: 3, flavor: 'เมืองไม้สัก บ้านเรือนไทยล้านนาและหม้อห้อม'},
  {id: 'utd', name: 'อุตรดิตถ์', region: 'ภาคเหนือ', population: 442000, tier: 3, flavor: 'เมืองลับแล ทุเรียนหลง-หลิน'},
  {id: 'lpn', name: 'ลำพูน', region: 'ภาคเหนือ', population: 400000, tier: 2, flavor: 'เมืองเล็กใกล้นิคมอุตสาหกรรมและสวนลำไย'},
  {id: 'uti', name: 'อุทัยธานี', region: 'ภาคเหนือ', population: 323000, tier: 3, flavor: 'เมืองสงบริมน้ำสะแกกรัง'},
  {id: 'mhs', name: 'แม่ฮ่องสอน', region: 'ภาคเหนือ', population: 286000, tier: 3, flavor: 'เมืองสามหมอก หุบเขาเงียบสงบห่างไกลเมืองใหญ่'},

  // ภาคตะวันออก
  {id: 'cbi', name: 'ชลบุรี', region: 'ภาคตะวันออก', population: 1606000, tier: 1, flavor: 'พัทยา บางแสน และเขตเศรษฐกิจพิเศษ EEC'},
  {id: 'ryg', name: 'ระยอง', region: 'ภาคตะวันออก', population: 763000, tier: 1, flavor: 'อุตสาหกรรมปิโตรเคมี รายได้เฉลี่ยสูงและสวนทุเรียน'},
  {id: 'ccs', name: 'ฉะเชิงเทรา', region: 'ภาคตะวันออก', population: 728000, tier: 1, flavor: 'เมืองแปดริ้ว โรงงานขยายตัวใกล้กรุงเทพฯ'},
  {id: 'ska', name: 'สระแก้ว', region: 'ภาคตะวันออก', population: 562000, tier: 3, flavor: 'เมืองชายแดนตลาดโรงเกลือและพื้นที่เกษตร'},
  {id: 'cti', name: 'จันทบุรี', region: 'ภาคตะวันออก', population: 536000, tier: 2, flavor: 'เมืองพลอยและเมืองหลวงแห่งผลไม้ตะวันออก'},
  {id: 'pri', name: 'ปราจีนบุรี', region: 'ภาคตะวันออก', population: 497000, tier: 2, flavor: 'นิคมอุตสาหกรรมใกล้เขาใหญ่'},
  {id: 'nyi', name: 'นครนายก', region: 'ภาคตะวันออก', population: 261000, tier: 3, flavor: 'เมืองน้ำตกและธรรมชาติใกล้กรุง'},
  {id: 'trt', name: 'ตราด', region: 'ภาคตะวันออก', population: 227000, tier: 2, flavor: 'เกาะช้าง เกาะกูด การประมงและสวนผลไม้'},

  // ภาคกลาง
  {id: 'aya', name: 'พระนครศรีอยุธยา', region: 'ภาคกลาง', population: 821000, tier: 1, flavor: 'กรุงเก่า นิคมอุตสาหกรรม และท่องเที่ยวประวัติศาสตร์'},
  {id: 'spb', name: 'สุพรรณบุรี', region: 'ภาคกลาง', population: 830000, tier: 2, flavor: 'อู่ข้าวอู่น้ำ สำเนียงเหน่ออันเป็นเอกลักษณ์'},
  {id: 'lri', name: 'ลพบุรี', region: 'ภาคกลาง', population: 737000, tier: 2, flavor: 'เมืองลิง ค่ายทหาร และไร่ทานตะวัน'},
  {id: 'sri', name: 'สระบุรี', region: 'ภาคกลาง', population: 642000, tier: 2, flavor: 'เมืองปูนซีเมนต์ ทางผ่านสู่ภาคอีสาน'},
  {id: 'cnt', name: 'ชัยนาท', region: 'ภาคกลาง', population: 318000, tier: 3, flavor: 'เมืองเขื่อนเจ้าพระยาและทุ่งนากลาง'},
  {id: 'atg', name: 'อ่างทอง', region: 'ภาคกลาง', population: 272000, tier: 3, flavor: 'เมืองเล็กแห่งวัดวาและนาข้าว'},
  {id: 'sbr', name: 'สิงห์บุรี', region: 'ภาคกลาง', population: 202000, tier: 3, flavor: 'เมืองวีรชนบ้านระจันริมเจ้าพระยา'},
  {id: 'skw', name: 'สมุทรสงคราม', region: 'ภาคกลาง', population: 190000, tier: 2, flavor: 'เมืองแม่กลองเล็กที่สุด ตลาดร่มหุบและอัมพวา'},

  // ภาคตะวันตก
  {id: 'kri', name: 'กาญจนบุรี', region: 'ภาคตะวันตก', population: 896000, tier: 2, flavor: 'เมืองแควใหญ่ ธรรมชาติ ป่าเขา และท่องเที่ยว'},
  {id: 'rbr', name: 'ราชบุรี', region: 'ภาคตะวันตก', population: 866000, tier: 2, flavor: 'เมืองโอ่งมังกร ตลาดน้ำดำเนินสะดวก และสวนผึ้ง'},
  {id: 'tak', name: 'ตาก', region: 'ภาคตะวันตก', population: 684000, tier: 3, flavor: 'ด่านแม่สอด ขุนเขา และเขื่อนภูมิพล'},
  {id: 'pbi', name: 'เพชรบุรี', region: 'ภาคตะวันตก', population: 482000, tier: 2, flavor: 'เมืองขนมหวาน ชะอำ และโตนดเมืองเพชร'},
  {id: 'pkn', name: 'ประจวบคีรีขันธ์', region: 'ภาคตะวันตก', population: 554000, tier: 2, flavor: 'หัวหิน ชายทะเลทอดยาว และไร่สับปะรด'},

  // ภาคใต้
  {id: 'nst', name: 'นครศรีธรรมราช', region: 'ภาคใต้', population: 1545000, tier: 2, flavor: 'เมืองใหญ่แดนใต้ วัดพระมหาธาตุ และสวนยาง'},
  {id: 'ska_s', name: 'สงขลา', region: 'ภาคใต้', population: 1432000, tier: 2, flavor: 'หาดใหญ่ ศูนย์กลางการค้าและการศึกษาภาคใต้'},
  {id: 'sni', name: 'สุราษฎร์ธานี', region: 'ภาคใต้', population: 1074000, tier: 2, flavor: 'เมืองร้อยเกาะ สมุย พะงัน เต่า และสวนปาล์ม'},
  {id: 'nwt', name: 'นราธิวาส', region: 'ภาคใต้', population: 816000, tier: 3, flavor: 'ดินแดนพหุวัฒนธรรม ชายแดนใต้สุด'},
  {id: 'ptn', name: 'ปัตตานี', region: 'ภาคใต้', population: 735000, tier: 3, flavor: 'เมืองท่าเก่าแก่และชุมชนพหุวัฒนธรรม'},
  {id: 'trg', name: 'ตรัง', region: 'ภาคใต้', population: 638000, tier: 2, flavor: 'เมืองหมูย่าง ติ่มซำเช้า และทะเลอันดามัน'},
  {id: 'yli', name: 'ยะลา', region: 'ภาคใต้', population: 547000, tier: 3, flavor: 'เมืองผังใยแมงมุม เงียบสงบท่ามกลางขุนเขา'},
  {id: 'plg', name: 'พัทลุง', region: 'ภาคใต้', population: 521000, tier: 3, flavor: 'เมืองลุง หนังตะลุง โนรา และทะเลน้อย'},
  {id: 'cpn', name: 'ชุมพร', region: 'ภาคใต้', population: 509000, tier: 2, flavor: 'ประตูสู่ภาคใต้ สวนกาแฟและทุเรียน'},
  {id: 'kbi', name: 'กระบี่', region: 'ภาคใต้', population: 480000, tier: 2, flavor: 'เมืองทะเลสวย ภูเขาหินปูน และการท่องเที่ยว'},
  {id: 'pkt', name: 'ภูเก็ต', region: 'ภาคใต้', population: 418000, tier: 1, flavor: 'ไข่มุกอันดามัน ค่าครองชีพสูงแต่โอกาสท่องเที่ยวล้น'},
  {id: 'stn', name: 'สตูล', region: 'ภาคใต้', population: 325000, tier: 3, flavor: 'เกาะหลีเป๊ะ และวิถีชุมชนประมง'},
  {id: 'png', name: 'พังงา', region: 'ภาคใต้', population: 267000, tier: 2, flavor: 'เขาหลัก อ่าวพังงา และเมืองเงียบสงบ'},
  {id: 'rng', name: 'ระนอง', region: 'ภาคใต้', population: 194000, tier: 3, flavor: 'เมืองฝนแปดแดดสี่ น้ำแร่ร้อน และประมง'},
];

export const TOTAL_POPULATION = THAI_PROVINCES.reduce((sum, p) => sum + p.population, 0);

export function rollProvinceWeighted(): Province {
  let r = Math.random() * TOTAL_POPULATION;
  for (const p of THAI_PROVINCES) {
    r -= p.population;
    if (r <= 0) return p;
  }
  return THAI_PROVINCES[0];
}

export function getBirthOddsLabel(province: Province): string {
  const ratio = TOTAL_POPULATION / province.population;
  if (ratio >= 100) return `1 ใน ${Math.round(ratio)} คน`;
  return `1 ใน ${ratio.toFixed(1)} คน`;
}
