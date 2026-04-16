import React from 'react';

interface IntroPageProps {
  onStart: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="card text-center">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto bg-indigo-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              ฉันสอนแบบไหน
            </h1>
            <p className="text-gray-600">
              My Teaching Style
            </p>
          </div>

          <div className="text-left bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="font-semibold text-amber-800 mb-1">ข้อควรทราบ</p>
                <p className="text-amber-700 text-sm">
                  แบบประเมินนี้ใช้เพื่อสำรวจแนวโน้มการสอนของคุณผ่าน 2 มิติ ได้แก่ "ธาตุการสอน (Element)" และ "รูปแบบการขับเคลื่อน (Modality)" ผลลัพธ์จะช่วยสะท้อนว่าคุณมีแนวโน้มสอนแบบใด และสภาพแวดล้อมหรือวิธีสอนแบบใดอาจเหมาะกับคุณมากที่สุด
                </p>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
            <p className="text-indigo-800 text-sm">
              <strong>หมายเหตุ:</strong> แบบประเมินนี้เป็นเครื่องมือสะท้อนตนเองและคัดกรองเชิงแนวโน้ม ไม่ใช่การตัดสินตัวตนแบบตายตัว
            </p>
          </div>

          <div className="text-left mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">วิธีทำแบบประเมิน</h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="bg-indigo-100 text-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">1</span>
                <span>อ่านแต่ละข้อความแล้วเลือกระดับความเห็นด้วยตนเอง</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-indigo-100 text-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">2</span>
                <span>ใช้มาตราคะแนน 1–5 โดย 1 คือไม่ตรง และ 5 คือตรงมากที่สุด</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-indigo-100 text-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">3</span>
                <span>แบบประเมินมีทั้งหมด 35 ข้อ ใช้เวลาประมาณ 5–10 นาที</span>
              </li>
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">มาตราคำตอบ</h2>
            <div className="flex justify-center gap-2 flex-wrap">
              {[1, 2, 3, 4, 5].map((num) => (
                <div key={num} className="bg-gray-50 rounded-lg p-2 text-center min-w-[60px]">
                  <div className="font-bold text-indigo-600">{num}</div>
                  <div className="text-xs text-gray-600">
                    {num === 1 && 'ไม่ตรงเลย'}
                    {num === 2 && 'ค่อนข้างไม่ตรง'}
                    {num === 3 && 'ปานกลาง'}
                    {num === 4 && 'ค่อนข้างตรง'}
                    {num === 5 && 'ตรงมาก'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onStart}
            className="btn-primary w-full text-lg"
          >
            เริ่มทำแบบประเมิน
          </button>
        </div>
      </div>
    </div>
  );
};
