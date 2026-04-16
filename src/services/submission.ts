import { v4 as uuidv4 } from 'uuid';

export const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzJy_Yc7rVmDJXtKuFqy9lPOydXc_81NxGlztsD5dBN2cdQoA5UjtKGdsqc1VZzpOi3aw/exec';

export interface SubmissionPayload {
  respondent_id: string;
  t01: number; t02: number; t03: number; t04: number; t05: number;
  t06: number; t07: number; t08: number; t09: number; t10: number;
  t11: number; t12: number; t13: number; t14: number; t15: number;
  t16: number; t17: number; t18: number; t19: number; t20: number;
  t21: number; t22: number; t23: number; t24: number; t25: number;
  t26: number; t27: number; t28: number; t29: number; t30: number;
  t31: number; t32: number; t33: number; t34: number; t35: number;
  fire: number; earth: number; air: number; water: number;
  cardinal: number; fixed: number; mutable: number;
  top_element: string; top_modality: string;
  archetype_en: string; archetype_th: string;
  fit_rating: string; is_blended_profile: boolean;
  self_accuracy: number; submitted_at_iso: string; app_version: string;
}

const reverseItems = [5, 10, 15, 20, 25, 30, 35];

export function buildPayload(
  answers: Record<number, number>,
  selfAccuracy: number
): SubmissionPayload {
  const getScore = (num: number) => {
    const raw = answers[num] ?? 1;
    return reverseItems.includes(num) ? 6 - raw : raw;
  };

  const fire = getScore(1) + getScore(2) + getScore(3) + getScore(4) + getScore(5);
  const earth = getScore(6) + getScore(7) + getScore(8) + getScore(9) + getScore(10);
  const air = getScore(11) + getScore(12) + getScore(13) + getScore(14) + getScore(15);
  const water = getScore(16) + getScore(17) + getScore(18) + getScore(19) + getScore(20);
  const cardinal = getScore(21) + getScore(22) + getScore(23) + getScore(24) + getScore(25);
  const fixed = getScore(26) + getScore(27) + getScore(28) + getScore(29) + getScore(30);
  const mutable = getScore(31) + getScore(32) + getScore(33) + getScore(34) + getScore(35);

  const elementScores: Record<string, number> = { fire, earth, air, water };
  const modalityScores: Record<string, number> = { cardinal, fixed, mutable };

  const topElement = Object.entries(elementScores).reduce((a, b) => b[1] > a[1] ? b : a)[0];
  const topModality = Object.entries(modalityScores).reduce((a, b) => b[1] > a[1] ? b : a)[0];

  const archetypeMap: Record<string, { en: string; th: string }> = {
    'fire-cardinal': { en: 'Activator', th: 'ผู้กระตุ้นการเริ่มต้น' },
    'fire-fixed': { en: 'Motivator', th: 'ผู้หล่อเลี้ยงแรงบันดาลใจ' },
    'fire-mutable': { en: 'Adventure Guide', th: 'ผู้นำการเรียนรู้ผ่านการค้นพบ' },
    'earth-cardinal': { en: 'Organizer', th: 'ผู้จัดระบบการเรียน' },
    'earth-fixed': { en: 'Stabilizer Teacher', th: 'ผู้สร้างความมั่นคงในการเรียนรู้' },
    'earth-mutable': { en: 'Practical Planner', th: 'ผู้วางแผนเชิงปฏิบัติ' },
    'air-cardinal': { en: 'Discussion Leader', th: 'ผู้นำการเรียนรู้ผ่านการแลกเปลี่ยน' },
    'air-fixed': { en: 'Concept Builder', th: 'ผู้สร้างความเข้าใจเชิงแนวคิด' },
    'air-mutable': { en: 'Synthesizing Facilitator', th: 'ผู้ประสานความรู้และมุมมอง' },
    'water-cardinal': { en: 'Encourager', th: 'ผู้ปลุกพลังผ่านความใส่ใจ' },
    'water-fixed': { en: 'Deep Mentor', th: 'พี่เลี้ยงเชิงลึก' },
    'water-mutable': { en: 'Reflective Guide', th: 'ผู้นำการเรียนรู้ผ่านการสะท้อนคิด' },
  };

  const key = `${topElement}-${topModality}`;
  const archetype = archetypeMap[key] ?? { en: 'Unknown', th: 'ไม่ทราบ' };

  const getAns = (n: number) => answers[n] ?? 1;

  return {
    respondent_id: uuidv4(),
    t01: getAns(1), t02: getAns(2), t03: getAns(3), t04: getAns(4), t05: getAns(5),
    t06: getAns(6), t07: getAns(7), t08: getAns(8), t09: getAns(9), t10: getAns(10),
    t11: getAns(11), t12: getAns(12), t13: getAns(13), t14: getAns(14), t15: getAns(15),
    t16: getAns(16), t17: getAns(17), t18: getAns(18), t19: getAns(19), t20: getAns(20),
    t21: getAns(21), t22: getAns(22), t23: getAns(23), t24: getAns(24), t25: getAns(25),
    t26: getAns(26), t27: getAns(27), t28: getAns(28), t29: getAns(29), t30: getAns(30),
    t31: getAns(31), t32: getAns(32), t33: getAns(33), t34: getAns(34), t35: getAns(35),
    fire, earth, air, water, cardinal, fixed, mutable,
    top_element: topElement, top_modality: topModality,
    archetype_en: archetype.en, archetype_th: archetype.th,
    fit_rating: 'N/A', is_blended_profile: false,
    self_accuracy: selfAccuracy,
    submitted_at_iso: new Date().toISOString(),
    app_version: '1.0.0',
  };
}

export async function submitResults(payload: SubmissionPayload): Promise<void> {
  if (!APPS_SCRIPT_URL) {
    console.log('Submission skipped — no APPS_SCRIPT_URL configured');
    return;
  }

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error('[Submission] Failed to submit results:', err);
    throw err;
  }
}
