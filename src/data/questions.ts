export type Dimension =
  | 'fire'
  | 'earth'
  | 'air'
  | 'water'
  | 'cardinal'
  | 'fixed'
  | 'mutable';

export type Section = 'element' | 'modality';

export interface TeachingQuestion {
  id: string;
  section: Section;
  dimension: Dimension;
  text: string;
  reverse: boolean;
  index: number;
}

export const questions: TeachingQuestion[] = [
  // Fire (Element)
  {
    id: 'T01',
    section: 'element',
    dimension: 'fire',
    text: 'ฉันชอบเริ่มบทเรียนด้วยสิ่งที่กระตุ้นความสนใจของผู้เรียน',
    reverse: false,
    index: 1,
  },
  {
    id: 'T02',
    section: 'element',
    dimension: 'fire',
    text: 'ฉันเชื่อว่าการสอนที่ดีควรปลุกพลังและความอยากเรียนของผู้เรียน',
    reverse: false,
    index: 2,
  },
  {
    id: 'T03',
    section: 'element',
    dimension: 'fire',
    text: 'หากบทเรียนมีเป้าหมายหรือความท้าทายที่ชัด ผู้เรียนมักตอบสนองได้ดีขึ้นในการสอนของฉัน',
    reverse: false,
    index: 3,
  },
  {
    id: 'T04',
    section: 'element',
    dimension: 'fire',
    text: 'ฉันมักสอนได้เต็มที่เมื่อบรรยากาศของบทเรียนมีชีวิตชีวา',
    reverse: false,
    index: 4,
  },
  {
    id: 'T05',
    section: 'element',
    dimension: 'fire',
    text: 'แม้บทเรียนจะดำเนินไปอย่างเรียบ ๆ และไม่ค่อยกระตุ้นความสนใจ ฉันก็มองว่าคุณภาพการสอนไม่ได้ต่างกันมากนัก',
    reverse: true,
    index: 5,
  },
  // Earth (Element)
  {
    id: 'T06',
    section: 'element',
    dimension: 'earth',
    text: 'ฉันให้ความสำคัญกับลำดับขั้นของบทเรียนอย่างชัดเจน',
    reverse: false,
    index: 6,
  },
  {
    id: 'T07',
    section: 'element',
    dimension: 'earth',
    text: 'ฉันต้องการให้ผู้เรียนเห็นว่าเนื้อหานำไปใช้จริงได้อย่างไร',
    reverse: false,
    index: 7,
  },
  {
    id: 'T08',
    section: 'element',
    dimension: 'earth',
    text: 'ฉันสอนแล้วมั่นใจขึ้นเมื่อมีเป้าหมาย ขั้นตอน หรือเกณฑ์ที่ชัดเจน',
    reverse: false,
    index: 8,
  },
  {
    id: 'T09',
    section: 'element',
    dimension: 'earth',
    text: 'ฉันมักออกแบบการสอนให้ผู้เรียนค่อย ๆ เข้าใจทีละขั้น',
    reverse: false,
    index: 9,
  },
  {
    id: 'T10',
    section: 'element',
    dimension: 'earth',
    text: 'ฉันสามารถสอนได้ดีแม้ไม่ได้กำหนดโครงสร้างหรือลำดับของบทเรียนไว้อย่างชัดเจน',
    reverse: true,
    index: 10,
  },
  // Air (Element)
  {
    id: 'T11',
    section: 'element',
    dimension: 'air',
    text: 'ฉันมักใช้คำถามเพื่อช่วยให้ผู้เรียนคิดต่อ',
    reverse: false,
    index: 11,
  },
  {
    id: 'T12',
    section: 'element',
    dimension: 'air',
    text: 'ฉันชอบอธิบายความสัมพันธ์ของแนวคิดมากกว่าการให้จำแยกส่วน',
    reverse: false,
    index: 12,
  },
  {
    id: 'T13',
    section: 'element',
    dimension: 'air',
    text: 'การอภิปรายช่วยให้การสอนของฉันมีคุณภาพมากขึ้น',
    reverse: false,
    index: 13,
  },
  {
    id: 'T14',
    section: 'element',
    dimension: 'air',
    text: 'ฉันให้ความสำคัญกับการทำให้ผู้เรียนเข้าใจเหตุผลหรือหลักการเบื้องหลัง',
    reverse: false,
    index: 14,
  },
  {
    id: 'T15',
    section: 'element',
    dimension: 'air',
    text: 'หากผู้เรียนทำตามได้ ฉันไม่ค่อยจำเป็นต้องอธิบายเหตุผลหรือความเชื่อมโยงมากนัก',
    reverse: true,
    index: 15,
  },
  // Water (Element)
  {
    id: 'T16',
    section: 'element',
    dimension: 'water',
    text: 'ฉันให้ความสำคัญกับบรรยากาศทางอารมณ์ในชั้นเรียน',
    reverse: false,
    index: 16,
  },
  {
    id: 'T17',
    section: 'element',
    dimension: 'water',
    text: 'ฉันสอนได้ดีขึ้นเมื่อผู้เรียนรู้สึกปลอดภัยและได้รับการรับฟัง',
    reverse: false,
    index: 17,
  },
  {
    id: 'T18',
    section: 'element',
    dimension: 'water',
    text: 'ฉันมองว่าการเรียนควรเชื่อมกับความหมายในชีวิตของผู้เรียน',
    reverse: false,
    index: 18,
  },
  {
    id: 'T19',
    section: 'element',
    dimension: 'water',
    text: 'ฉันใส่ใจว่าผู้เรียนกำลังรู้สึกอย่างไรระหว่างการเรียนรู้',
    reverse: false,
    index: 19,
  },
  {
    id: 'T20',
    section: 'element',
    dimension: 'water',
    text: 'บรรยากาศทางอารมณ์ในห้องเรียนมักไม่ค่อยมีผลต่อคุณภาพการสอนของฉันมากนัก',
    reverse: true,
    index: 20,
  },
  // Cardinal (Modality)
  {
    id: 'T21',
    section: 'modality',
    dimension: 'cardinal',
    text: 'ฉันชอบเป็นผู้เริ่มต้นกิจกรรมหรือเปิดประเด็นใหม่ในการสอน',
    reverse: false,
    index: 21,
  },
  {
    id: 'T22',
    section: 'modality',
    dimension: 'cardinal',
    text: 'ฉันมักรู้สึกมีพลังในช่วงเริ่มบทเรียนหรือเริ่มกิจกรรมใหม่',
    reverse: false,
    index: 22,
  },
  {
    id: 'T23',
    section: 'modality',
    dimension: 'cardinal',
    text: 'เมื่อเห็นเป้าหมายชัด ฉันมักผลักดันให้บทเรียนเคลื่อนไปข้างหน้าอย่างรวดเร็ว',
    reverse: false,
    index: 23,
  },
  {
    id: 'T24',
    section: 'modality',
    dimension: 'cardinal',
    text: 'ฉันชอบออกแบบการสอนที่ทำให้ห้องเรียนเริ่มต้นด้วยพลังและความชัดเจน',
    reverse: false,
    index: 24,
  },
  {
    id: 'T25',
    section: 'modality',
    dimension: 'cardinal',
    text: 'ฉันมักรอให้ทุกอย่างพร้อมมากก่อน จึงค่อยเริ่มกิจกรรมใหม่ในชั้นเรียน',
    reverse: true,
    index: 25,
  },
  // Fixed (Modality)
  {
    id: 'T26',
    section: 'modality',
    dimension: 'fixed',
    text: 'ฉันให้ความสำคัญกับความต่อเนื่องของการเรียนรู้มากกว่าการเปลี่ยนกิจกรรมบ่อย ๆ',
    reverse: false,
    index: 26,
  },
  {
    id: 'T27',
    section: 'modality',
    dimension: 'fixed',
    text: 'ฉันชอบพาผู้เรียนอยู่กับประเด็นหนึ่งให้นานพอจนเข้าใจลึกขึ้น',
    reverse: false,
    index: 27,
  },
  {
    id: 'T28',
    section: 'modality',
    dimension: 'fixed',
    text: 'เมื่อฉันพบวิธีสอนที่ได้ผล ฉันมักใช้วิธีนั้นอย่างต่อเนื่อง',
    reverse: false,
    index: 28,
  },
  {
    id: 'T29',
    section: 'modality',
    dimension: 'fixed',
    text: 'ฉันเชื่อว่าการเรียนรู้ที่มั่นคงต้องอาศัยความสม่ำเสมอและความอดทน',
    reverse: false,
    index: 29,
  },
  {
    id: 'T30',
    section: 'modality',
    dimension: 'fixed',
    text: 'ระหว่างการสอน ฉันมักเปลี่ยนแนวทางไปมาได้ง่ายแม้บทเรียนกำลังดำเนินไปอยู่',
    reverse: true,
    index: 30,
  },
  // Mutable (Modality)
  {
    id: 'T31',
    section: 'modality',
    dimension: 'mutable',
    text: 'ฉันปรับวิธีสอนตามผู้เรียนและสถานการณ์ได้ค่อนข้างดี',
    reverse: false,
    index: 31,
  },
  {
    id: 'T32',
    section: 'modality',
    dimension: 'mutable',
    text: 'ฉันชอบผสมผสานหลายวิธีการสอนเข้าด้วยกัน',
    reverse: false,
    index: 32,
  },
  {
    id: 'T33',
    section: 'modality',
    dimension: 'mutable',
    text: 'ฉันรู้สึกว่าความยืดหยุ่นเป็นคุณสมบัติสำคัญของการสอนที่ดี',
    reverse: false,
    index: 33,
  },
  {
    id: 'T34',
    section: 'modality',
    dimension: 'mutable',
    text: 'เมื่อผู้เรียนตอบสนองต่างจากที่คาด ฉันมักปรับกิจกรรมหรือคำอธิบายได้ทันที',
    reverse: false,
    index: 34,
  },
  {
    id: 'T35',
    section: 'modality',
    dimension: 'mutable',
    text: 'เมื่อฉันเจอวิธีสอนที่ใช้ได้แล้ว ฉันไม่ค่อยอยากปรับเปลี่ยนตามสถานการณ์มากนัก',
    reverse: true,
    index: 35,
  },
];

export const ACCURACY_OPTIONS = [
  { value: 5, label: 'ตรงมากที่สุด' },
  { value: 4, label: 'ตรงมาก' },
  { value: 3, label: 'ตรงปานกลาง' },
  { value: 2, label: 'ตรงน้อย' },
  { value: 1, label: 'ไม่ตรงเลย' },
];
