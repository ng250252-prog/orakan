/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Copy, Check, Database, GitFork, Server, Code } from "lucide-react";

export default function DeveloperInfo() {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const firebaseSnippet = `import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";

// ==========================================
// 1. คัดลอก Firebase Config จาก Console มาวางที่นี่
// ==========================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};

// เริ่มต้นเปิดใช้งาน Firebase & Firestore
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// ==========================================
// 2. ฟังก์ชันเพิ่มข้อมูลลง Firestore (addDoc)
// ==========================================
export async function saveStudentScore(studentId, courseId, scores) {
  try {
    const docRef = await addDoc(collection(db, "scores"), {
      studentId,
      courseId,
      keepScore: Number(scores.keepScore),       // คะแนนเก็บ (Max 40)
      midtermScore: Number(scores.midtermScore), // คะแนนกลางภาค (Max 30)
      finalScore: Number(scores.finalScore),     // คะแนนปลายภาค (Max 30)
      totalScore: Number(scores.totalScore),     // คะแนนรวม (Max 100)
      grade: scores.grade,                       // เกรดผลลัพธ์ (เช่น "4", "3.5", "3")
      createdAt: serverTimestamp(),              // เวลาที่บันทึก
      semester: "1/2567"                         // ปีการศึกษา/เทอม
    });
    console.log("บันทึกคะแนนสำเร็จด้วย ID: ", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการบันทึกคะแนน: ", error);
    throw error;
  }
}

// ==========================================
// 3. ฟังก์ชันดึงข้อมูลแบบ Real-time (onSnapshot)
// ==========================================
export function subscribeToStudentScores(courseId, callback) {
  const scoresCollection = collection(db, "scores");
  
  // สร้าง Query จัดเรียงลำดับคะแนนรวมจากสูงไปต่ำ
  const q = query(scoresCollection, orderBy("totalScore", "desc"));

  // เริ่มต้นติดตามข้อมูลแบบ Real-time
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const scoreList = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      // ดึงเฉพาะข้อมูลของวิชาที่กำหนด
      if (data.courseId === courseId) {
        scoreList.push({
          id: doc.id,
          ...data,
          // แปลง Timestamp ของ Firebase เป็น JS Date (ถ้ามี)
          createdAt: data.createdAt ? data.createdAt.toDate() : new Date()
        });
      }
    });
    
    // ส่งข้อมูลกลับผ่าน Callback ไปยัง React State
    callback(scoreList);
  }, (error) => {
    console.error("เกิดข้อผิดพลาดในการดึงข้อมูล Real-time: ", error);
  });

  // คืนค่าฟังก์ชันสำหรับ Unsubscribe เมื่อ Component ถูกทำลาย (Unmount)
  return unsubscribe;
}`;

  return (
    <div id="developer-info-container" className="space-y-8 animate-fade-in text-on-surface">
      {/* Overview Card */}
      <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm border-t-4 border-t-secondary-container">
        <h3 className="text-xl font-bold text-primary flex items-center gap-2 mb-2">
          <Code className="text-secondary" size={24} />
          เอกสารทางเทคนิคและโครงสร้างฐานข้อมูล (Technical Specs & Schema)
        </h3>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          หน้าเอกสารนี้จัดทำขึ้นสำหรับโปรแกรมเมอร์และผู้เกี่ยวข้อง 
          เพื่ออธิบายการออกแบบฐานข้อมูล (Database Schema), ลำดับการทำงาน (Workflows), 
          คำแนะนำเทคโนโลยีที่ใช้ (Tech Stack) และตัวอย่างโค้ดเชื่อมต่อ **Firebase Firestore (v9 modular)** 
          เพื่อใช้งานจริงกับนักเรียนจำนวน 400 คนขึ้นไปอย่างราบรื่น
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Schema Design Card */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm space-y-6">
          <h4 className="font-bold text-lg text-primary flex items-center gap-2 pb-3 border-b border-outline-variant/30">
            <Database className="text-secondary" size={20} />
            1. Database Schema Design (โครงสร้างฐานข้อมูล)
          </h4>
          
          <div className="space-y-4">
            <div>
              <span className="font-bold text-sm text-secondary bg-secondary-container/20 px-2 py-0.5 rounded">
                Table 1: Students (ข้อมูลนักเรียน)
              </span>
              <div className="overflow-x-auto mt-2">
                <table className="w-full text-left text-xs border border-outline-variant/30">
                  <thead className="bg-surface-container text-primary font-bold">
                    <tr>
                      <th className="p-2 border border-outline-variant/30">Field Name</th>
                      <th className="p-2 border border-outline-variant/30">Type</th>
                      <th className="p-2 border border-outline-variant/30">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono font-bold text-primary">id (PK)</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">รหัสนักเรียน (เช่น 66010001)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">firstName</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">ชื่อจริงภาษาไทย</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">lastName</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">นามสกุลภาษาไทย</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">level</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">ระดับชั้นห้องเรียน (เช่น ม.1/1, ม.5/2)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">behaviorPoints</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">Number</td>
                      <td className="p-2 border border-outline-variant/30">คะแนนพฤติกรรมสะสม (เริ่มต้นที่ 100)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">attendancePercent</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">Number</td>
                      <td className="p-2 border border-outline-variant/30">เปอร์เซ็นต์การเข้าเรียน (0-100)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <span className="font-bold text-sm text-secondary bg-secondary-container/20 px-2 py-0.5 rounded">
                Table 2: Courses (รายวิชา)
              </span>
              <div className="overflow-x-auto mt-2">
                <table className="w-full text-left text-xs border border-outline-variant/30">
                  <thead className="bg-surface-container text-primary font-bold">
                    <tr>
                      <th className="p-2 border border-outline-variant/30">Field Name</th>
                      <th className="p-2 border border-outline-variant/30">Type</th>
                      <th className="p-2 border border-outline-variant/30">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono font-bold text-primary">id (PK)</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">รหัสวิชา (เช่น TH21101, SC30101)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">name</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">ชื่อวิชา (เช่น ภาษาไทย, ฟิสิกส์)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">level</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">ระดับชั้นที่เปิดสอน (เช่น ม.1, ม.5)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">credit</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">Number</td>
                      <td className="p-2 border border-outline-variant/30">หน่วยกิตรายวิชา (เช่น 1.0, 1.5)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <span className="font-bold text-sm text-secondary bg-secondary-container/20 px-2 py-0.5 rounded">
                Table 3: Scores (บันทึกคะแนน)
              </span>
              <div className="overflow-x-auto mt-2">
                <table className="w-full text-left text-xs border border-outline-variant/30">
                  <thead className="bg-surface-container text-primary font-bold">
                    <tr>
                      <th className="p-2 border border-outline-variant/30">Field Name</th>
                      <th className="p-2 border border-outline-variant/30">Type</th>
                      <th className="p-2 border border-outline-variant/30">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono font-bold text-primary">id (PK)</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">รหัสเอกสารอ้างอิงของคะแนน</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">studentId (FK)</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">รหัสนักเรียน (เชื่อมกับ Table Students)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">courseId (FK)</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">รหัสวิชา (เชื่อมกับ Table Courses)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">keepScore</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">Number</td>
                      <td className="p-2 border border-outline-variant/30">คะแนนเก็บระหว่างภาคเรียน (สูงสุด 40)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">midtermScore</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">Number</td>
                      <td className="p-2 border border-outline-variant/30">คะแนนสอบกลางภาค (สูงสุด 30)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">finalScore</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">Number</td>
                      <td className="p-2 border border-outline-variant/30">คะแนนสอบปลายภาค (สูงสุด 30)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">totalScore</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">Number</td>
                      <td className="p-2 border border-outline-variant/30">คะแนนรวมสะสม (สูงสุด 100)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-outline-variant/30 font-mono text-primary">grade</td>
                      <td className="p-2 border border-outline-variant/30 text-on-surface-variant">String</td>
                      <td className="p-2 border border-outline-variant/30">ระดับคะแนน / เกรด (4, 3.5, 3, 2.5, 2, 1.5, 1, 0)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Workflow & Tech Stack Card */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm space-y-6">
          {/* Workflows */}
          <div>
            <h4 className="font-bold text-lg text-primary flex items-center gap-2 pb-3 border-b border-outline-variant/30">
              <GitFork className="text-secondary" size={20} />
              2. Grading Workflow (ขั้นตอนการทำงาน)
            </h4>
            
            <div className="mt-4 space-y-3">
              <div className="flex gap-3">
                <span className="w-6 h-6 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
                <div>
                  <h5 className="font-bold text-sm text-primary">อาจารย์บันทึกคะแนน</h5>
                  <p className="text-xs text-on-surface-variant">อาจารย์เลือกห้องเรียนและรายวิชา กรอกคะแนนเก็บ (40), กลางภาค (30) และปลายภาค (30)</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="w-6 h-6 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
                <div>
                  <h5 className="font-bold text-sm text-primary">ประมวลผลคำนวณเกรดอัตโนมัติ</h5>
                  <p className="text-xs text-on-surface-variant">
                    ระบบคำนวณคะแนนรวมทันที (คะแนนเก็บ + กลางภาค + ปลายภาค) 
                    และเทียบเกณฑ์เกรด: 80+ ได้เกรด 4, 75-79 ได้ 3.5, 70-74 ได้ 3, 65-69 ได้ 2.5, 60-64 ได้ 2, 55-59 ได้ 1.5, 50-54 ได้ 1, และ ต่ำกว่า 50 ได้เกรด 0
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="w-6 h-6 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</span>
                <div>
                  <h5 className="font-bold text-sm text-primary">คำนวณผลการเรียนเฉลี่ย (GPA)</h5>
                  <p className="text-xs text-on-surface-variant">ระบบนำเกรดที่คำนวณได้คูณด้วยหน่วยกิตของแต่ละรายวิชา แล้วรวมกันหารด้วยผลรวมหน่วยกิตทั้งหมดของภาคเรียน เพื่อออกเป็น GPA และสะสม (GPax)</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="w-6 h-6 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">4</span>
                <div>
                  <h5 className="font-bold text-sm text-primary">จัดทำรายงานและส่งออก PDF</h5>
                  <p className="text-xs text-on-surface-variant">ระบบสรุปผลคะแนนออกมาในรูปแบบตารางแจกแจง พร้อมกราฟการกระจายตัวของเกรด (Grade Distribution) พร้อมให้กดพิมพ์หรือส่งออกเป็นไฟล์ PDF รายวิชา</p>
                </div>
              </div>
            </div>
          </div>

          {/* Technology Stack Recommendations */}
          <div>
            <h4 className="font-bold text-lg text-primary flex items-center gap-2 pb-3 border-b border-outline-variant/30">
              <Server className="text-secondary" size={20} />
              3. Technology Stack Recommendation
            </h4>
            
            <div className="mt-4 space-y-3 text-xs leading-relaxed">
              <p className="text-on-surface-variant">
                สำหรับระบบบันทึกคะแนนนักเรียนจำนวน **400 คน** ในโรงเรียนระดับชุมชน/ท้องถิ่น เทคโนโลยีที่เหมาะสมเพื่อให้ระบบเสถียรและใช้งานง่ายที่สุด มีดังนี้:
              </p>
              <ul className="list-disc pl-4 space-y-2 text-on-surface-variant">
                <li>
                  <strong className="text-primary">Google Sheets + Google Apps Script (ทางเลือกประหยัดและคุ้นเคย):</strong>
                  <br />เหมาะกับระบบที่ริเริ่มพัฒนา เพราะคุณครูสามารถเข้ามาดูฐานข้อมูลผ่าน Google Sheets ได้โดยตรง เขียนโค้ด API เพื่อรับ-ส่งข้อมูลกับหน้ากากเว็บแอป (Frontend) ได้ง่ายและฟรีค่าเซิร์ฟเวอร์
                </li>
                <li>
                  <strong className="text-primary">Firebase / Supabase (ทางเลือกพรีเมียมและยืดหยุ่นสูง - แนะนำ):</strong>
                  <br />มีระบบ Authentication ในตัว ช่วยคัดกรองความปลอดภัยของครูและนักเรียนได้อย่างแม่นยำ พร้อมระบบ Firestore Database ที่รองรับการอัปเดตแบบ **Real-time** ครูลงเกรดได้พร้อมกันหลายท่านโดยข้อมูลไม่ชนกัน (Zebra-striping & Conflict Prevention)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Firebase Snippet Card */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
          <h4 className="font-bold text-lg text-primary flex items-center gap-2">
            <Code className="text-secondary" size={20} />
            4. Firebase Modular v9 Integration Code (โค้ดสำหรับนำไปเชื่อมระบบจริง)
          </h4>
          <button
            onClick={() => copyToClipboard(firebaseSnippet, "firebase-code")}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-primary bg-surface-container border border-outline-variant hover:bg-secondary-container/20 hover:border-secondary rounded transition-colors"
          >
            {copiedSection === "firebase-code" ? (
              <>
                <Check size={14} className="text-green-600" />
                <span>คัดลอกแล้ว!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>คัดลอกโค้ด</span>
              </>
            )}
          </button>
        </div>
        
        <p className="text-xs text-on-surface-variant leading-relaxed">
          นี่คือโค้ดเชื่อมต่อกับ **Firebase Firestore (v9 modular)** ที่ใช้งานจริงกับระบบของคุณ 
          โดยใช้ฟังก์ชัน <code className="font-mono bg-surface-container px-1 py-0.5 rounded text-secondary font-bold">addDoc</code> เพื่อบันทึกคะแนนใหม่ 
          และ <code className="font-mono bg-surface-container px-1 py-0.5 rounded text-secondary font-bold">onSnapshot</code> เพื่อดึงข้อมูลแบบ Real-time ดึงมาแสดงในตารางผลการเรียนทันทีเมื่อฐานข้อมูลมีการอัปเดต
        </p>

        <div className="relative">
          <pre className="p-4 bg-slate-900 text-slate-100 font-mono text-xs rounded-xl overflow-x-auto border border-slate-800 leading-relaxed max-h-[500px] overflow-y-auto custom-scrollbar">
            {firebaseSnippet}
          </pre>
        </div>
      </div>
    </div>
  );
}
