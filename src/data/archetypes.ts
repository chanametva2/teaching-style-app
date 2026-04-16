export type ElementType = 'fire' | 'earth' | 'air' | 'water';
export type ModalityType = 'cardinal' | 'fixed' | 'mutable';

export interface Archetype {
  id: string;
  element: ElementType;
  modality: ModalityType;
  name_en: string;
  name_th: string;
  shortDescription: string;
  description: string;
  strengths: string[];
  cautions: string[];
  suitableMethods: string[];
}

export const archetypes: Archetype[] = [
  {
    id: 'activator',
    element: 'fire',
    modality: 'cardinal',
    name_en: 'Activator',
    name_th: 'ผู้กระตุ้นการเริ่มต้น',
    shortDescription: 'ครูประเภทนี้เก่งในการเปิดชั้นเรียนและสร้างพลังตั้งแต่ต้น ทำให้ผู้เรียนรู้สึกตื่นตัว กล้าเริ่ม และอยากมีส่วนร่วมกับบทเรียนตั้งแต่ช่วงแรก',
    description: 'คุณเป็นครูที่สร้างพลังและแรงกระตุ้นในชั้นเรียนได้อย่างรวดเร็ว การสอนของคุณมักเปิดด้วยความตื่นเต้นและความชัดเจนของเป้าหมาย ทำให้ผู้เรียนพร้อมลงมือทันที',
    strengths: [
      'เปิดบทเรียนได้น่าสนใจ',
      'สร้างแรงกระตุ้นในชั้นเรียนได้เร็ว',
      'ทำให้ผู้เรียนรู้สึกอยากเริ่มลงมือ',
    ],
    cautions: [
      'อาจเน้นการเริ่มต้นมากกว่าการพาผู้เรียนไปจนจบ',
      'บางครั้งจังหวะเร็วเกินไปสำหรับผู้เรียนที่ต้องการเวลา',
    ],
    suitableMethods: [
      'กิจกรรมเปิดคลาส',
      'การจุดประเด็น',
      'การเริ่มโปรเจกต์หรือโจทย์ใหม่',
    ],
  },
  {
    id: 'motivator',
    element: 'fire',
    modality: 'fixed',
    name_en: 'Motivator',
    name_th: 'ผู้หล่อเลี้ยงแรงบันดาลใจ',
    shortDescription: 'ครูประเภทนี้ไม่ได้แค่จุดประกาย แต่ยังช่วยคงแรงใจของผู้เรียนไว้ได้อย่างต่อเนื่อง สอนด้วยพลัง ความเชื่อมั่น และการส่งผ่านความหมายของความพยายาม',
    description: 'คุณสามารถรักษาพลังและแรงบันดาลใจของผู้เรียนไว้ได้ตลอดการสอน คุณไม่เพียงแค่จุดประกายในช่วงแรก แต่ยังช่วยให้ผู้เรียนมุ่งมั่นต่อไปแม้ในช่วงยากลำบาก',
    strengths: [
      'สร้างขวัญกำลังใจให้ผู้เรียน',
      'ทำให้ผู้เรียนอยากพยายามต่อ',
      'เหมาะกับการพาผู้เรียนฝ่าช่วงยากของการเรียน',
    ],
    cautions: [
      'อาจคาดหวังความทุ่มเทจากผู้เรียนสูงเกินไป',
      'ถ้าขาดโครงสร้าง อาจอาศัยแรงใจมากกว่าระบบการสอน',
    ],
    suitableMethods: [
      'การโค้ชผู้เรียน',
      'การสร้างความมุ่งมั่นระยะยาว',
      'การนำชั้นเรียนที่ต้องการแรงใจต่อเนื่อง',
    ],
  },
  {
    id: 'adventure-guide',
    element: 'fire',
    modality: 'mutable',
    name_en: 'Adventure Guide',
    name_th: 'ผู้นำการเรียนรู้ผ่านการค้นพบ',
    shortDescription: 'ครูประเภทนี้ชอบการสอนที่มีชีวิตชีวา หลากหลาย และเปิดพื้นที่ให้ผู้เรียนลอง ค้นหา และเรียนรู้ผ่านประสบการณ์ที่เคลื่อนไหว',
    description: 'คุณเป็นครูที่ทำให้การเรียนรู้เป็นการผจญภัย คุณปรับเปลี่ยนกิจกรรมได้คล่องและชอบให้ผู้เรียนได้สำรวจ ทดลอง และค้นพบด้วยตนเอง',
    strengths: [
      'ปรับกิจกรรมได้คล่อง',
      'ทำให้การเรียนไม่น่าเบื่อ',
      'เหมาะกับการเรียนแบบสำรวจ ทดลอง และค้นพบ',
    ],
    cautions: [
      'อาจกระจายมากเกินไปถ้าไม่มีแกนกลางชัด',
      'ผู้เรียนบางคนอาจต้องการโครงสร้างมากกว่านี้',
    ],
    suitableMethods: [
      'inquiry-based learning',
      'project-based learning',
      'exploratory workshop',
    ],
  },
  {
    id: 'organizer',
    element: 'earth',
    modality: 'cardinal',
    name_en: 'Organizer',
    name_th: 'ผู้จัดระบบการเรียน',
    shortDescription: 'ครูประเภทนี้เด่นเรื่องการวางแผนบทเรียนอย่างชัดเจน กำหนดเป้าหมาย ขั้นตอน และการขับเคลื่อนกิจกรรมอย่างเป็นระบบ ทำให้ผู้เรียนเห็นเส้นทางการเรียนรู้ชัดเจน',
    description: 'คุณเป็นครูที่มีโครงสร้างชัดเจนและขับเคลื่อนการสอนได้อย่างมีทิศทาง ผู้เรียนของคุณจะรู้ว่ากำลังจะไปทางไหนและต้องทำอะไรต่อไป',
    strengths: [
      'วางแผนดี',
      'เป้าหมายชัด',
      'ทำให้ผู้เรียนไม่หลงทาง',
    ],
    cautions: [
      'อาจแน่นเกินไปจนลดความยืดหยุ่น',
      'บางครั้งการสอนอาจกลายเป็น task-driven มากเกินไป',
    ],
    suitableMethods: [
      'บทเรียนที่มีขั้นตอนชัด',
      'การสอนเนื้อหาที่ต้องการลำดับ',
      'การจัดการชั้นเรียนเชิงระบบ',
    ],
  },
  {
    id: 'stabilizer',
    element: 'earth',
    modality: 'fixed',
    name_en: 'Stabilizer Teacher',
    name_th: 'ผู้สร้างความมั่นคงในการเรียนรู้',
    shortDescription: 'ครูประเภทนี้ทำให้ผู้เรียนรู้สึกมั่นคง ปลอดภัย และค่อย ๆ พัฒนาความเข้าใจอย่างแน่นหนา ผ่านการฝึกซ้ำ ความต่อเนื่อง และการเรียนอย่างเป็นขั้นตอน',
    description: 'คุณเป็นครูที่สร้างความมั่นคงและความต่อเนื่องในการเรียนรู้ ผู้เรียนของคุณจะค่อย ๆ เติบโตอย่างมั่นคงผ่านการฝึกซ้ำและการลงลึกอย่างสม่ำเสมอ',
    strengths: [
      'สม่ำเสมอ',
      'เหมาะกับการสร้างพื้นฐานและความชำนาญ',
      'ช่วยให้ผู้เรียนก้าวหน้าอย่างมั่นคง',
    ],
    cautions: [
      'อาจเปลี่ยนช้าเมื่อผู้เรียนต้องการวิธีใหม่',
      'บางครั้งดูหนักหรือเป็นทางการเกินไป',
    ],
    suitableMethods: [
      'การฝึกทักษะ',
      'การสร้างพื้นฐาน',
      'การทบทวนและเสริมความแน่นของความรู้',
    ],
  },
  {
    id: 'practical-planner',
    element: 'earth',
    modality: 'mutable',
    name_en: 'Practical Planner',
    name_th: 'ผู้วางแผนเชิงปฏิบัติ',
    shortDescription: 'ครูประเภทนี้ยังคงความเป็นระบบไว้ แต่ยืดหยุ่นพอจะปรับแผนให้เข้ากับบริบทจริง เหมาะกับการสอนที่ต้องเชื่อมทฤษฎีกับการใช้งานจริง',
    description: 'คุณเป็นครูที่รักษาโครงสร้างไว้แต่พร้อมปรับเปลี่ยนตามสถานการณ์จริง คุณเน้นการนำไปใช้ได้จริงและเชื่อมช่องว่างระหว่างทฤษฎีกับการปฏิบัติ',
    strengths: [
      'วางระบบเก่ง',
      'ปรับแผนเก่ง',
      'เน้นการใช้ได้จริง',
    ],
    cautions: [
      'อาจเน้น practicality มากจนลดพื้นที่ให้การคิดเชิงลึก',
      'ถ้าปรับมากเกินไป ผู้เรียนบางคนอาจรู้สึกทิศทางไม่คงที่',
    ],
    suitableMethods: [
      'applied learning',
      'workplace learning',
      'การสอนที่มีข้อจำกัดจริงให้ต้องปรับตัว',
    ],
  },
  {
    id: 'discussion-leader',
    element: 'air',
    modality: 'cardinal',
    name_en: 'Discussion Leader',
    name_th: 'ผู้นำการเรียนรู้ผ่านการแลกเปลี่ยน',
    shortDescription: 'ครูประเภทนี้ชอบเปิดประเด็น ตั้งคำถาม และทำให้ห้องเรียนมีชีวิตผ่านการสนทนา เหมาะกับการเรียนที่ต้องการการแลกเปลี่ยนมุมมองและการคิดแบบมีปฏิสัมพันธ์',
    description: 'คุณเป็นครูที่ขับเคลื่อนการเรียนรู้ผ่านการสนทนาและการตั้งคำถาม คุณเปิดพื้นที่ให้ผู้เรียนมีส่วนร่วมทางปัญญาและแลกเปลี่ยนความคิดเห็นกัน',
    strengths: [
      'เปิดคำถามเก่ง',
      'กระตุ้นการอภิปราย',
      'ทำให้ผู้เรียนคิดและมีส่วนร่วมทางปัญญา',
    ],
    cautions: [
      'อาจพึ่งการพูดคุยมากเกินไปสำหรับผู้เรียนบางกลุ่ม',
      'ถ้าคุมเวลาไม่ดี การอภิปรายอาจกระจาย',
    ],
    suitableMethods: [
      'seminar',
      'discussion-based class',
      'debate และ reflective dialogue',
    ],
  },
  {
    id: 'concept-builder',
    element: 'air',
    modality: 'fixed',
    name_en: 'Concept Builder',
    name_th: 'ผู้สร้างความเข้าใจเชิงแนวคิด',
    shortDescription: 'ครูประเภทนี้เด่นเรื่องการอธิบายหลักการ โครงสร้าง และเหตุผลเบื้องหลัง ช่วยให้ผู้เรียนเข้าใจ "แกนคิด" ของเรื่องได้อย่างลึกและเป็นระบบ',
    description: 'คุณเป็นครูที่สร้างความเข้าใจเชิงแนวคิดให้ผู้เรียนอย่างลึกซึ้ง คุณช่วยให้ผู้เรียนเห็นความสัมพันธ์ระหว่างแนวคิดและเข้าใจหลักการเบื้องหลัง',
    strengths: [
      'อธิบายหลักคิดได้ชัด',
      'ช่วยผู้เรียนมองเห็นความสัมพันธ์ของความรู้',
      'เหมาะกับการสอนเนื้อหาเชิงทฤษฎี',
    ],
    cautions: [
      'อาจอยู่ในระดับแนวคิดมากไป จนผู้เรียนบางคนอยากได้ตัวอย่างหรือการปฏิบัติมากกว่า',
      'ถ้าภาษาแน่นเกินไป อาจทำให้ผู้เรียนบางกลุ่มตามยาก',
    ],
    suitableMethods: [
      'lecture เชิงแนวคิด',
      'theoretical explanation',
      'conceptual scaffolding',
    ],
  },
  {
    id: 'synthesizing-facilitator',
    element: 'air',
    modality: 'mutable',
    name_en: 'Synthesizing Facilitator',
    name_th: 'ผู้ประสานความรู้และมุมมอง',
    shortDescription: 'ครูประเภทนี้เก่งในการเชื่อมหลายแนวคิด หลายวิชา และหลายวิธีสอนเข้าด้วยกัน ทำให้ผู้เรียนเห็นภาพรวมและความสัมพันธ์ข้ามกรอบ',
    description: 'คุณเป็นครูที่บูรณาการความรู้จากหลายมิติเข้าด้วยกัน คุณช่วยให้ผู้เรียนเห็นความเชื่อมโยงระหว่างแนวคิดที่ดูเหมือนแยกจากกันและสร้างความเข้าใจแบบองค์รวม',
    strengths: [
      'บูรณาการเก่ง',
      'เปรียบเทียบหลายกรอบคิดได้ดี',
      'เหมาะกับการสอนแบบสหวิทยาการ',
    ],
    cautions: [
      'อาจทำให้ผู้เรียนบางคนรู้สึกว่ามีหลายมุมเกินไป',
      'ถ้าไม่มีแกนหลักชัดเจน อาจดูซับซ้อนหรือกระจัดกระจาย',
    ],
    suitableMethods: [
      'interdisciplinary learning',
      'comparative framework teaching',
      'synthesis workshop',
    ],
  },
  {
    id: 'encourager',
    element: 'water',
    modality: 'cardinal',
    name_en: 'Encourager',
    name_th: 'ผู้ปลุกพลังผ่านความใส่ใจ',
    shortDescription: 'ครูประเภทนี้ทำให้ผู้เรียนรู้สึกได้รับการมองเห็น ได้รับการสนับสนุน และกล้าเริ่มเรียนหรือแสดงออกมากขึ้นผ่านความใส่ใจและพลังเชิงบวก',
    description: 'คุณเป็นครูที่สร้างบรรยากาศปลอดภัยและกระตุ้นให้ผู้เรียนกล้าเปิดเผยตัวตน คุณช่วยให้ผู้เรียนที่ไม่มั่นใจรู้สึกมีคุณค่าและพร้อมเริ่มต้น',
    strengths: [
      'สร้างบรรยากาศปลอดภัย',
      'กระตุ้นผู้เรียนที่ไม่มั่นใจให้กล้าขึ้น',
      'ทำให้ผู้เรียนรู้สึกมีคุณค่า',
    ],
    cautions: [
      'อาจอ่อนเกินไปเมื่อต้องคุมโครงสร้างหรือวินัย',
      'ถ้าเน้นกำลังใจอย่างเดียว อาจยังไม่พอสำหรับการพัฒนาทักษะที่ต้องการระบบ',
    ],
    suitableMethods: [
      'mentoring',
      'small-group teaching',
      'การดูแลผู้เรียนที่ต้องการ emotional safety',
    ],
  },
  {
    id: 'deep-mentor',
    element: 'water',
    modality: 'fixed',
    name_en: 'Deep Mentor',
    name_th: 'พี่เลี้ยงเชิงลึก',
    shortDescription: 'ครูประเภทนี้ช่วยให้ผู้เรียนเติบโตจากภายใน เชื่อมการเรียนกับตัวตน คุณค่า และการเปลี่ยนแปลงที่มีความหมาย ทำงานได้ดีมากกับผู้เรียนที่ต้องการการเติบโตเชิงลึก',
    description: 'คุณเป็นครูที่พาผู้เรียนลงลึกในตัวเองและเชื่อมการเรียนรู้กับการเติบโตภายใน คุณสร้างพื้นที่ให้ผู้เรียนได้สำรวจความหมายและคุณค่าส่วนตัว',
    strengths: [
      'พาผู้เรียนลงลึก',
      'เชื่อมการเรียนกับการเติบโตภายใน',
      'สร้างความหมายระยะยาวจากการเรียน',
    ],
    cautions: [
      'อาจเข้มข้นหรือจริงจังเกินไปในบางบริบท',
      'ถ้าขาดโครงสร้าง อาจกลายเป็นนามธรรมเกินไป',
    ],
    suitableMethods: [
      'reflective mentorship',
      'transformative learning',
      'การเรียนที่เชื่อมตัวตนและคุณค่า',
    ],
  },
  {
    id: 'reflective-guide',
    element: 'water',
    modality: 'mutable',
    name_en: 'Reflective Guide',
    name_th: 'ผู้นำการเรียนรู้ผ่านการสะท้อนคิด',
    shortDescription: 'ครูประเภทนี้ชอบชวนผู้เรียนใคร่ครวญ ตีความ และสร้างความหมายของตนเอง ปรับวิธีสอนตามความละเอียดอ่อนของผู้เรียนและบริบทได้ดี',
    description: 'คุณเป็นครูที่เปิดพื้นที่ให้ผู้เรียนได้สะท้อนคิดและสร้างความหมายด้วยตนเอง คุณปรับวิธีสอนอย่างอ่อนโยนตามความต้องการของผู้เรียนแต่ละคน',
    strengths: [
      'ชวนคิดลึกและสะท้อนตนเองได้ดี',
      'ยืดหยุ่นต่อบริบทของผู้เรียน',
      'เหมาะกับกิจกรรมการตีความและ reflection',
    ],
    cautions: [
      'อาจคลุมเครือสำหรับผู้เรียนที่ต้องการคำตอบชัดหรือโครงสร้างชัด',
      'ถ้าขาดการกำกับ อาจหลุดจากเป้าหมายหลักของบทเรียน',
    ],
    suitableMethods: [
      'reflective writing',
      'arts / humanities discussion',
      'contemplative or meaning-centered learning',
    ],
  },
];

export const elementInfo: Record<
  ElementType,
  { name_en: string; name_th: string; color: string; description: string }
> = {
  fire: {
    name_en: 'Fire',
    name_th: 'ไฟ',
    color: '#ef4444',
    description: 'การสอนที่เน้นพลัง แรงบันดาลใจ วิสัยทัศน์ และการปลุกความอยากเรียนของผู้เรียน',
  },
  earth: {
    name_en: 'Earth',
    name_th: 'ดิน',
    color: '#22c55e',
    description: 'การสอนที่เน้นโครงสร้าง ขั้นตอน ความชัดเจน การลงมือทำ และการนำไปใช้ได้จริง',
  },
  air: {
    name_en: 'Air',
    name_th: 'ลม',
    color: '#06b6d4',
    description: 'การสอนที่เน้นการอธิบาย การตั้งคำถาม การสนทนา และการเชื่อมโยงแนวคิด',
  },
  water: {
    name_en: 'Water',
    name_th: 'น้ำ',
    color: '#3b82f6',
    description: 'การสอนที่เน้นความหมาย ความสัมพันธ์ บรรยากาศ และประสบการณ์ภายในของผู้เรียน',
  },
};

export const modalityInfo: Record<
  ModalityType,
  { name_en: string; name_th: string; color: string; description: string }
> = {
  cardinal: {
    name_en: 'Cardinal',
    name_th: 'พลังขับเคลื่อน',
    color: '#f97316',
    description: 'เด่นด้านการเริ่มต้น การริเริ่มกิจกรรม การเปิดบทเรียน และการผลักดันให้ชั้นเรียนเคลื่อนไหว',
  },
  fixed: {
    name_en: 'Fixed',
    name_th: 'พลังคงที่',
    color: '#a855f7',
    description: 'เด่นด้านความต่อเนื่อง ความมั่นคง การลงลึก และการรักษาทิศทางของการเรียนรู้',
  },
  mutable: {
    name_en: 'Mutable',
    name_th: 'พลังยืดหยุ่น',
    color: '#ec4899',
    description: 'เด่นด้านความยืดหยุ่น การปรับเปลี่ยน และการตอบสนองต่อผู้เรียนหรือสถานการณ์ที่หลากหลาย',
  },
};

export function getArchetype(
  element: ElementType,
  modality: ModalityType
): Archetype | undefined {
  return archetypes.find(a => a.element === element && a.modality === modality);
}

export type FitLevel = 'clear' | 'moderate' | 'mixed' | 'blended';

export interface FitRating {
  level: FitLevel;
  label: string;
  description: string;
  color: string;
}

export function calculateFitRating(
  elementScores: Record<ElementType, number>,
  modalityScores: Record<ModalityType, number>
): FitRating {
  const elementVals = Object.values(elementScores);
  const modalityVals = Object.values(modalityScores);

  const sortedElements = [...elementVals].sort((a, b) => b - a);
  const sortedModalities = [...modalityVals].sort((a, b) => b - a);

  const elementGap = sortedElements[0] - sortedElements[1];
  const modalityGap = sortedModalities[0] - sortedModalities[1];
  const avgGap = (elementGap + modalityGap) / 2;

  if (avgGap >= 8) {
    return {
      level: 'clear',
      label: 'โปรไฟล์ชัดเจน',
      description: 'ผลของคุณมีความชัดเจนมาก มีแนวโน้มเด่นชัดในมิติหนึ่ง ๆ',
      color: '#22c55e',
    };
  } else if (avgGap >= 5) {
    return {
      level: 'moderate',
      label: 'โปรไฟล์ค่อนข้างชัด',
      description: 'ผลของคุณมีแนวโน้มเด่นในบางมิติ แต่ยังมีมิติอื่นที่ใกล้เคียง',
      color: '#f59e0b',
    };
  } else if (avgGap >= 2) {
    return {
      level: 'mixed',
      label: 'โปรไฟล์ผสม',
      description: 'ผลของคุณแสดงให้เห็นว่าคุณมีลักษณะของหลายรูปแบบร่วมกัน',
      color: '#6b7280',
    };
  } else {
    return {
      level: 'blended',
      label: 'โปรไฟล์ผสมผสาน',
      description: 'ผลของคุณมีลักษณะผสมผสานหลายแบบอย่างชัดเจน คุณอาจปรับเปลี่ยนวิธีสอนได้หลากหลาย',
      color: '#9ca3af',
    };
  }
}

export function getFitRatingBars(level: FitLevel): { key: string; filled: boolean }[] {
  const bars = { clear: 4, moderate: 3, mixed: 2, blended: 1 };
  const count = bars[level];
  return Array.from({ length: 4 }, (_, i) => ({
    key: `bar-${i}`,
    filled: i < count,
  }));
}
