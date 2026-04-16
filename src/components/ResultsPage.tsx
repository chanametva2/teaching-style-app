import React, { useState, useRef } from 'react';
import {
  elementInfo,
  modalityInfo,
  getFitRatingBars,
  type ElementType,
  type ModalityType,
} from '../data/archetypes';
import { ACCURACY_OPTIONS } from '../data/questions';
import type { TeachingResults } from '../data/scoring';

interface ScoreBarProps {
  label: string;
  score: number;
  color: string;
}

const ScoreBar: React.FC<ScoreBarProps> = ({ label, score, color }) => (
  <div className="mb-3 last:mb-0">
    <div className="flex justify-between text-sm mb-1">
      <span className="text-gray-600">{label}</span>
      <span className="font-medium" style={{ color }}>
        {score}
      </span>
    </div>
    <div className="w-full bg-gray-100 rounded-full h-2">
      <div
        className="h-2 rounded-full transition-all duration-500"
        style={{ width: `${(score / 25) * 100}%`, backgroundColor: color }}
      />
    </div>
  </div>
);

interface ResultsPageProps {
  results: TeachingResults;
  submissionStatus: 'idle' | 'submitting' | 'success' | 'error';
  onAccuracySubmit: (accuracy: number) => void;
  onRestart: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  results,
  submissionStatus,
  onAccuracySubmit,
  onRestart,
}) => {
  const [accuracySubmitted, setAccuracySubmitted] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const getResultTitle = () => {
    if (results.isMixed && results.blendedArchetypes) {
      return results.blendedArchetypes.map(a => a.name_th).join(' + ');
    }
    return results.archetype?.name_th ?? '';
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!contentRef.current) return;
    const text = contentRef.current.innerText;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teaching-style-result.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const text = `แนวการสอนของฉัน: ${getResultTitle()}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'ฉันสอนแบบไหน', text });
      } catch {}
    } else {
      await navigator.clipboard.writeText(text);
      alert('คัดลอกไปยังคลิปบอร์ดแล้ว');
    }
  };

  const renderArchetypeImage = (size: 'small' | 'large') => {
    const archId = results.isMixed && results.blendedArchetypes
      ? results.blendedArchetypes[0].id
      : results.archetype?.id ?? 'activator';

    const idMap: Record<string, string> = {
      'activator': '01',
      'motivator': '02',
      'adventure-guide': '03',
      'organizer': '04',
      'stabilizer': '05',
      'practical-planner': '06',
      'discussion-leader': '07',
      'concept-builder': '08',
      'synthesizing-facilitator': '09',
      'encourager': '10',
      'deep-mentor': '11',
      'reflective-guide': '12',
    };

    const num = idMap[archId] ?? '01';
    const w = size === 'small' ? 80 : 160;
    return (
      <img
        src={`/images/${num}.png`}
        alt=""
        className="object-contain"
        style={{ width: w, height: w }}
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />
    );
  };

  const renderArchetypeCard = (arch: NonNullable<TeachingResults['archetype']>, primary: boolean) => (
    <div className="card mb-6">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="flex-shrink-0">{renderArchetypeImage('large')}</div>
        <div className="flex-1 text-center md:text-left">
          <div className="text-sm text-indigo-500 font-medium mb-1">
            {elementInfo[arch.element].name_th} + {modalityInfo[arch.modality].name_th}
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">{arch.name_th}</h3>
          <p className="text-gray-600 text-sm mb-3">{arch.shortDescription}</p>
          {primary && arch.strengths && (
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {arch.strengths.slice(0, 2).map((s, i) => (
                <span key={i} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      {!primary && (
        <p className="text-sm text-gray-500 mt-3 italic">รูปแบบรอง</p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <header className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-xl font-bold text-indigo-700">ฉันสอนแบบไหน</h1>
          {submissionStatus === 'success' && (
            <p className="text-xs text-green-600 mt-1">✓ บันทึกผลเรียบร้อยแล้ว</p>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6" ref={contentRef}>
        <div className="card mb-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <p className="text-sm opacity-80 mb-2">My Teaching Style ของคุณคือ</p>
          <h2 className="text-2xl font-bold mb-2">{getResultTitle()}</h2>
          {results.isMixed && (
            <p className="text-sm opacity-90">
              โปรไฟล์ผสม — คุณมีแนวโน้มผสมระหว่างหลายรูปแบบ
            </p>
          )}
          {!results.isMixed && results.archetype && (
            <p className="text-sm opacity-90">
              คุณมีแนวโน้มเด่นในมิติ {elementInfo[results.archetype.element].name_th} และ {modalityInfo[results.archetype.modality].name_th}
            </p>
          )}
        </div>

        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            {results.isMixed && results.blendedArchetypes ? (
              <>
                <div className="flex gap-4">
                  {results.blendedArchetypes.slice(0, 2).map(arch => (
                    <div key={arch.id} className="text-center">
                      {renderArchetypeImage('small')}
                      <p className="text-sm font-medium mt-2">{arch.name_th}</p>
                    </div>
                  ))}
                </div>
                {results.blendedArchetypes.length > 2 && (
                  <p className="text-sm text-gray-500">+{results.blendedArchetypes.length - 2} รูปแบบอื่น</p>
                )}
              </>
            ) : results.archetype ? (
              renderArchetypeCard(results.archetype, true)
            ) : null}
          </div>
        </div>

        {results.isMixed && results.blendedArchetypes ? (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              โปรไฟล์การสอนผสม (Mixed Profile)
            </h3>
            <p className="text-gray-600 mb-4">
              ผลของคุณแสดงให้เห็นว่า คุณมีแนวโน้มผสมระหว่างมากกว่าหนึ่งรูปแบบ จึงไม่ควรตีความแบบแยกขาดเป็นประเภทเดียว
            </p>
            <div className="space-y-4">
              {results.blendedArchetypes.map((arch, i) => renderArchetypeCard(arch, i === 0))}
            </div>
          </div>
        ) : null}

        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">ความชัดเจนของผลลัพธ์</h3>
          <div className="mb-2">
            <span className="font-medium text-gray-700">{results.fitRating.label}</span>
            <p className="text-sm text-gray-600 mb-3">{results.fitRating.description}</p>
            <div className="flex gap-1">
              {getFitRatingBars(results.fitRating.level).map(bar => (
                <div
                  key={bar.key}
                  className={`h-2 flex-1 rounded-full ${
                    bar.filled ? '' : 'bg-gray-200'
                  }`}
                  style={bar.filled ? { backgroundColor: results.fitRating.color } : undefined}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="card bg-amber-50 border border-amber-200 mb-6">
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-semibold text-amber-800 mb-1">หมายเหตุ</p>
              <p className="text-amber-700 text-sm">
                ผลลัพธ์นี้สะท้อนแนวโน้มการสอนของคุณในช่วงเวลานี้ ไม่ใช่คำจำกัดความตายตัว คุณอาจมีลักษณะของหลายรูปแบบร่วมกันได้ โดยเฉพาะหากคะแนนบางมิติใกล้เคียงกัน
              </p>
            </div>
          </div>
        </div>

        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">คะแนนธาตุการสอน (Element)</h3>
          {(Object.keys(results.elementScores) as ElementType[]).map(el => (
            <ScoreBar
              key={el}
              label={`${elementInfo[el].name_en} (${elementInfo[el].name_th})`}
              score={results.elementScores[el]}
              color={elementInfo[el].color}
            />
          ))}
        </div>

        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">คะแนนรูปแบบการขับเคลื่อน (Modality)</h3>
          {(Object.keys(results.modalityScores) as ModalityType[]).map(mod => (
            <ScoreBar
              key={mod}
              label={`${modalityInfo[mod].name_en} (${modalityInfo[mod].name_th})`}
              score={results.modalityScores[mod]}
              color={modalityInfo[mod].color}
            />
          ))}
        </div>

        {!accuracySubmitted && (
          <div className="card mb-6 border-2 border-dashed border-amber-300 bg-amber-50 text-center py-8">
            <h3 className="text-base font-semibold text-amber-700 mb-4">
              กรุณาประเมินเพื่ออ่านต่อ
            </h3>
            <div className="flex justify-center gap-2 mb-2">
              {ACCURACY_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { setAccuracySubmitted(true); onAccuracySubmit(opt.value); }}
                  className="px-4 py-2 rounded-lg border-2 border-gray-200 hover:border-amber-400 hover:bg-amber-100 transition-colors text-sm font-medium text-gray-700"
                >
                  {opt.value}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">ตรงมากที่สุด ← ไม่ตรงเลย</p>
          </div>
        )}

        <div className={`${accuracySubmitted ? '' : 'blur-sm select-none pointer-events-none opacity-60'}`}>
          <div className="card mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">ธาตุการสอนของคุณคืออะไร?</h3>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🔥</span>
                  <h4 className="font-semibold text-red-700">Fire — ไฟ</h4>
                </div>
                <p className="text-sm text-red-800 mb-2">
                  <strong>คุณสอนได้ดีที่สุดเมื่อปลุกพลังและความอยากเรียนของผู้เรียน มีเป้าหมายหรือความท้าทายที่ชัด</strong>
                </p>
                <p className="text-sm text-red-700">
                  คุณต้องการความท้าทาย ความตื่นเต้น และรู้สึกว่าตนเองกำลังขับเคลื่อนบางอย่างให้เกิดขึ้น พลังและความกระตือรือร้นเป็นตัวขับเคลื่อนการสอนของคุณ
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🌱</span>
                  <h4 className="font-semibold text-green-700">Earth — ดิน</h4>
                </div>
                <p className="text-sm text-green-800 mb-2">
                  <strong>คุณสอนได้ดีเมื่อบทเรียนมีโครงสร้าง ลำดับขั้นชัดเจน และนำไปใช้จริงได้</strong>
                </p>
                <p className="text-sm text-green-700">
                  คุณชอบความเป็นระบบ ขั้นตอนที่ชัดเจน และรู้สึกมั่นใจเมื่อมีเป้าหมายหรือเกณฑ์ที่ชัดเจน การลงมือทำจริงเป็นสิ่งสำคัญสำหรับคุณ
                </p>
              </div>
              <div className="p-4 bg-cyan-50 rounded-lg border border-cyan-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">💨</span>
                  <h4 className="font-semibold text-cyan-700">Air — ลม</h4>
                </div>
                <p className="text-sm text-cyan-800 mb-2">
                  <strong>คุณสอนได้ดีจากการอธิบาย ตั้งคำถาม เชื่อมโยงแนวคิด และทำให้เห็นเหตุผลเบื้องหลัง</strong>
                </p>
                <p className="text-sm text-cyan-700">
                  คุณชอบวิเคราะห์ เชื่อมโยงสิ่งที่สอนกับแนวคิดอื่น และเข้าใจบทเรียนมากขึ้นเมื่อได้อธิบายด้วยคำพูดของตนเอง ความคิดและการเชื่อมโยงเป็นสิ่งสำคัญสำหรับคุณ
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">💧</span>
                  <h4 className="font-semibold text-blue-700">Water — น้ำ</h4>
                </div>
                <p className="text-sm text-blue-800 mb-2">
                  <strong>คุณสอนได้ดีเมื่อบรรยากาศในชั้นเรียนดี ผู้เรียนรู้สึกปลอดภัย และเชื่อมการเรียนกับความหมายในชีวิต</strong>
                </p>
                <p className="text-sm text-blue-700">
                  คุณให้ความสำคัญกับบรรยากาศ ความสัมพันธ์ และประสบการณ์ภายในของผู้เรียน คุณใส่ใจว่าผู้เรียนกำลังรู้สึกอย่างไรระหว่างการเรียนรู้
                </p>
              </div>
            </div>
          </div>

          <div className="card mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">รูปแบบการขับเคลื่อนของคุณคืออะไร?</h3>
            <div className="space-y-4">
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🚀</span>
                  <h4 className="font-semibold text-orange-700">Cardinal — พลังขับเคลื่อน</h4>
                </div>
                <p className="text-sm text-orange-800 mb-2">
                  <strong>คุณเริ่มต้นเก่ง ริเริ่มไว ชอบเปิดบทเรียนหรือกิจกรรมใหม่ด้วยพลัง</strong>
                </p>
                <p className="text-sm text-orange-700">
                  คุณพร้อมเริ่มต้นงานใหม่ได้เร็ว มีพลังมากในช่วงเริ่มต้น และอยากผลักดันให้ชั้นเรียนเคลื่อนไปข้างหน้าอย่างรวดเร็วเมื่อเห็นเป้าหมายชัด
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🏔️</span>
                  <h4 className="font-semibold text-purple-700">Fixed — พลังคงที่</h4>
                </div>
                <p className="text-sm text-purple-800 mb-2">
                  <strong>คุณสอนได้ดีเมื่อมีความต่อเนื่อง ค่อย ๆ พาผู้เรียนลงลึกอย่างสม่ำเสมอ</strong>
                </p>
                <p className="text-sm text-purple-700">
                  คุณชอบความคงที่และการฝึกซ้ำ เมื่อเจอวิธีสอนที่ได้ผลแล้วจะใช้ต่อเนื่อง คุณเชื่อว่าความชำนาญเกิดจากความสม่ำเสมอและความอดทน
                </p>
              </div>
              <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🌊</span>
                  <h4 className="font-semibold text-pink-700">Mutable — พลังยืดหยุ่น</h4>
                </div>
                <p className="text-sm text-pink-800 mb-2">
                  <strong>คุณปรับวิธีสอนเก่ง เชื่อมหลายวิธีและหลายมุมมองเข้าด้วยกัน</strong>
                </p>
                <p className="text-sm text-pink-700">
                  คุณปรับวิธีสอนได้ตามผู้เรียนและสถานการณ์ ไม่ติดกับวิธีเดิมหากเห็นว่าวิธีใหม่อาจเหมาะกว่า และสอนได้ดีในสภาพแวดล้อมที่ยืดหยุ่น
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 print:hidden">
          <button onClick={onRestart} className="btn-secondary flex-1">
            ทำแบบประเมินใหม่
          </button>
          <button onClick={handlePrint} className="btn-secondary flex-1">
            พิมพ์ผลลัพธ์
          </button>
          <button onClick={handleDownload} className="btn-secondary flex-1">
            ดาวน์โหลดผลลัพธ์
          </button>
          <button onClick={handleShare} className="btn-primary flex-1">
            แชร์ผลลัพธ์
          </button>
        </div>
      </main>
    </div>
  );
};
