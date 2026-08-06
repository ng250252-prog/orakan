/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Save, 
  BookOpen, 
  Layers, 
  CheckCircle, 
  AlertTriangle, 
  HelpCircle,
  TrendingUp,
  CircleDot
} from "lucide-react";
import { Student, Course, Score } from "../types";
import { calculateGrade } from "../mockData";

interface GradingSystemProps {
  students: Student[];
  courses: Course[];
  scores: Score[];
  onSaveScores: (updatedScores: Score[]) => void;
}

export default function GradingSystem({
  students,
  courses,
  scores,
  onSaveScores
}: GradingSystemProps) {
  // Selection state
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || "TH21101");
  const [selectedLevel, setSelectedLevel] = useState("ม.1/1");

  // Local scores state for active editing
  const [localScores, setLocalScores] = useState<{ [studentId: string]: { keep: number; midterm: number; final: number } }>({});
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Filter students based on selected level
  const classStudents = students.filter(student => student.level === selectedLevel);
  const selectedCourse = courses.find(c => c.id === selectedCourseId);

  // Sync state when level or course changes
  useEffect(() => {
    const scoreMap: typeof localScores = {};
    classStudents.forEach(student => {
      // Find existing score
      const existing = scores.find(s => s.studentId === student.id && s.courseId === selectedCourseId);
      if (existing) {
        scoreMap[student.id] = {
          keep: existing.keepScore,
          midterm: existing.midtermScore,
          final: existing.finalScore
        };
      } else {
        scoreMap[student.id] = { keep: 0, midterm: 0, final: 0 };
      }
    });
    setLocalScores(scoreMap);
  }, [selectedCourseId, selectedLevel, scores, students]);

  // Handle value change for a student cell
  const handleScoreChange = (studentId: string, field: "keep" | "midterm" | "final", value: string) => {
    let numVal = parseInt(value) || 0;
    
    // Bounds check
    const maxVal = field === "keep" ? 40 : 30;
    if (numVal < 0) numVal = 0;
    if (numVal > maxVal) numVal = maxVal;

    setLocalScores(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: numVal
      }
    }));
  };

  // Auto calculate: Autofill empty scores with sensible grades (for demonstrating GPA system)
  const handleAutoCalc = () => {
    const updated = { ...localScores };
    classStudents.forEach(student => {
      const current = updated[student.id];
      // If empty or all zero, fill with random passing scores
      if (!current || (current.keep === 0 && current.midterm === 0 && current.final === 0)) {
        updated[student.id] = {
          keep: Math.floor(Math.random() * 11) + 28,  // 28-38
          midterm: Math.floor(Math.random() * 11) + 18, // 18-28
          final: Math.floor(Math.random() * 11) + 18   // 18-28
        };
      }
    });
    setLocalScores(updated);

    // Show notice
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  // Save changes
  const handleSave = () => {
    const updatedScoresList: Score[] = [...scores];

    classStudents.forEach(student => {
      const vals = localScores[student.id] || { keep: 0, midterm: 0, final: 0 };
      const total = vals.keep + vals.midterm + vals.final;
      const grade = calculateGrade(total);

      // Find if we already have this score to update or need to add new
      const idx = updatedScoresList.findIndex(s => s.studentId === student.id && s.courseId === selectedCourseId);
      
      const scoreObj: Score = {
        id: idx >= 0 ? updatedScoresList[idx].id : `score_${student.id}_${selectedCourseId}`,
        studentId: student.id,
        courseId: selectedCourseId,
        keepScore: vals.keep,
        midtermScore: vals.midterm,
        finalScore: vals.final,
        totalScore: total,
        grade,
        semester: "1/2567"
      };

      if (idx >= 0) {
        updatedScoresList[idx] = scoreObj;
      } else {
        updatedScoresList.push(scoreObj);
      }
    });

    onSaveScores(updatedScoresList);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Stats computation for active panel
  let totalCalculated = 0;
  let studentsWithScoreCount = 0;
  let averageScore = 0;

  classStudents.forEach(student => {
    const vals = localScores[student.id];
    if (vals) {
      const total = vals.keep + vals.midterm + vals.final;
      if (total > 0) {
        totalCalculated += total;
        studentsWithScoreCount++;
      }
    }
  });

  if (studentsWithScoreCount > 0) {
    averageScore = parseFloat((totalCalculated / studentsWithScoreCount).toFixed(1));
  }

  const pendingCount = classStudents.length - studentsWithScoreCount;

  return (
    <div id="grading-system-root" className="space-y-6 animate-fade-in text-on-surface">
      {/* Configuration & Selectors */}
      <section className="bg-surface-container border border-outline-variant p-6 rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-end gap-4 justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:max-w-xl">
            {/* Course Selector */}
            <div>
              <label className="block text-xs font-bold text-primary mb-1">เลือกรายวิชา</label>
              <select 
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-outline-variant bg-white focus:ring-2 focus:ring-primary text-sm transition-all"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.id} - {c.name} ({c.level})
                  </option>
                ))}
              </select>
            </div>

            {/* Level selector */}
            <div>
              <label className="block text-xs font-bold text-primary mb-1">เลือกระดับชั้นเรียน</label>
              <select 
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-outline-variant bg-white focus:ring-2 focus:ring-primary text-sm transition-all"
              >
                <option value="ม.1/1">ม.1/1 (นักเรียน 10 คน)</option>
                <option value="ม.1/2">ม.1/2 (นักเรียน 4 คน)</option>
                <option value="ม.2/1">ม.2/1 (นักเรียน 2 คน)</option>
                <option value="ม.3/1">ม.3/1 (นักเรียน 2 คน)</option>
                <option value="ม.4/1">ม.4/1 (นักเรียน 2 คน)</option>
                <option value="ม.5/1">ม.5/1 (นักเรียน 8 คน)</option>
                <option value="ม.6/1">ม.6/1 (นักเรียน 2 คน)</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <button 
              onClick={handleAutoCalc}
              className="flex-1 sm:flex-initial bg-secondary hover:opacity-95 text-on-secondary px-5 py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <TrendingUp size={14} />
              <span>คำนวณคะแนนรวมอัตโนมัติ</span>
            </button>
            <button 
              onClick={handleSave}
              className="flex-1 sm:flex-initial bg-primary hover:bg-primary-container text-on-primary px-5 py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Save size={14} />
              <span>บันทึกคะแนน</span>
            </button>
          </div>
        </div>
      </section>

      {/* Header Info Banner */}
      <section className="bg-white border border-outline-variant p-6 rounded-xl shadow-sm border-t-4 border-t-secondary-container flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-headline-md font-bold text-primary">ห้องเรียน {selectedLevel}</h3>
          <p className="text-xs text-on-surface-variant mt-1">
            วิชา: {selectedCourse?.name || ""} ({selectedCourseId}) | ผู้สอน: {selectedCourse?.teacherName || ""} | หน่วยกิต: {selectedCourse?.credit || 1.5}
          </p>
        </div>
        {saveSuccess && (
          <div className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-lg text-xs font-bold animate-pulse">
            ✓ ดำเนินการอัปเดตข้อมูลสำเร็จ!
          </div>
        )}
      </section>

      {/* Stats Summary Bento Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-primary-container text-on-primary-container p-5 rounded-xl flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs opacity-80 uppercase tracking-wide">คะแนนเฉลี่ยห้องเรียน</p>
            <p className="text-3xl font-headline-md font-bold mt-1">{averageScore > 0 ? averageScore : "-"}</p>
          </div>
          <TrendingUp className="opacity-20" size={32} />
        </div>

        <div className="bg-surface-container-high text-primary p-5 rounded-xl border border-outline-variant flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs opacity-80 uppercase tracking-wide">บันทึกผลการเรียนแล้ว</p>
            <p className="text-3xl font-headline-md font-bold mt-1">
              {studentsWithScoreCount} / {classStudents.length} คน
            </p>
          </div>
          <CircleDot className="text-primary/20" size={32} />
        </div>

        <div className="bg-surface-container-lowest text-on-surface p-5 rounded-xl border border-outline-variant flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs text-on-surface-variant uppercase tracking-wide">ยังไม่ได้ลงคะแนน</p>
            <p className={`text-3xl font-headline-md font-bold mt-1 ${pendingCount > 0 ? "text-error" : "text-primary"}`}>
              {pendingCount} คน
            </p>
          </div>
          <AlertTriangle className="opacity-20 text-error" size={32} />
        </div>
      </section>

      {/* Score Input Table */}
      <section className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-primary text-on-primary text-left">
                <th className="px-4 py-4 text-xs font-bold w-16 text-center">ลำดับ</th>
                <th className="px-4 py-4 text-xs font-bold min-w-[200px]">ชื่อ-นามสกุล</th>
                <th className="px-4 py-4 text-xs font-bold text-center bg-primary-container/20 w-36">คะแนนเก็บ (40)</th>
                <th className="px-4 py-4 text-xs font-bold text-center bg-primary-container/20 w-36">คะแนนกลางภาค (30)</th>
                <th className="px-4 py-4 text-xs font-bold text-center bg-primary-container/20 w-36">คะแนนปลายภาค (30)</th>
                <th className="px-4 py-4 text-xs font-bold text-center bg-secondary-container text-on-secondary-container w-28">รวม (100)</th>
                <th className="px-4 py-4 text-xs font-bold text-center w-24">เกรด</th>
                <th className="px-4 py-4 text-xs font-bold text-center w-24">สถานะ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {classStudents.map((student, index) => {
                const sVals = localScores[student.id] || { keep: 0, midterm: 0, final: 0 };
                const total = sVals.keep + sVals.midterm + sVals.final;
                const grade = calculateGrade(total);
                const hasScore = total > 0;

                return (
                  <tr key={student.id} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="px-4 py-4 text-center font-mono text-xs font-bold text-on-surface-variant">
                      {index + 1}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-primary">{student.firstName} {student.lastName}</span>
                        <span className="text-[10px] font-mono text-on-surface-variant">{student.id}</span>
                      </div>
                    </td>
                    {/* Keep Score */}
                    <td className="px-4 py-3 text-center bg-primary-container/5">
                      <input 
                        type="number" 
                        max={40}
                        min={0}
                        value={sVals.keep || ""}
                        onChange={(e) => handleScoreChange(student.id, "keep", e.target.value)}
                        placeholder="0"
                        className="w-20 text-center border border-outline-variant bg-white p-1.5 rounded focus:ring-2 focus:ring-primary text-sm font-mono font-semibold"
                      />
                    </td>
                    {/* Midterm Score */}
                    <td className="px-4 py-3 text-center bg-primary-container/5">
                      <input 
                        type="number" 
                        max={30}
                        min={0}
                        value={sVals.midterm || ""}
                        onChange={(e) => handleScoreChange(student.id, "midterm", e.target.value)}
                        placeholder="0"
                        className="w-20 text-center border border-outline-variant bg-white p-1.5 rounded focus:ring-2 focus:ring-primary text-sm font-mono font-semibold"
                      />
                    </td>
                    {/* Final Score */}
                    <td className="px-4 py-3 text-center bg-primary-container/5">
                      <input 
                        type="number" 
                        max={30}
                        min={0}
                        value={sVals.final || ""}
                        onChange={(e) => handleScoreChange(student.id, "final", e.target.value)}
                        placeholder="0"
                        className="w-20 text-center border border-outline-variant bg-white p-1.5 rounded focus:ring-2 focus:ring-primary text-sm font-mono font-semibold"
                      />
                    </td>
                    {/* Total */}
                    <td className="px-4 py-4 text-center bg-secondary-container/10">
                      <span className={`text-base font-bold font-mono ${hasScore ? "text-primary" : "text-error"}`}>
                        {hasScore ? total : "-"}
                      </span>
                    </td>
                    {/* Grade */}
                    <td className="px-4 py-4 text-center">
                      <span className={`text-base font-bold font-mono ${hasScore ? "text-primary" : "text-on-surface-variant"}`}>
                        {hasScore ? grade : "-"}
                      </span>
                    </td>
                    {/* Status badge */}
                    <td className="px-4 py-4 text-center">
                      {hasScore ? (
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          total >= 50 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {total >= 50 ? "PASS" : "FAIL"}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold">
                          PENDING
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Helper Instructions Footer */}
        <div className="bg-surface-container-low p-4 flex items-center gap-2 border-t border-outline-variant/40 text-xs text-on-surface-variant">
          <HelpCircle size={16} className="text-secondary" />
          <span>เกณฑ์คะแนนเก็บสูงสุด: คะแนนเก็บ (40), กลางภาค (30), ปลายภาค (30) | รวมเต็ม 100 คะแนน | คุณครูต้องกด **บันทึกคะแนน** เพื่ออัปเดตลงเกรดสะสมอย่างเป็นทางการ</span>
        </div>
      </section>
    </div>
  );
}
