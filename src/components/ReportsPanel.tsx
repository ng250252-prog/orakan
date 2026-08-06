/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  FileText, 
  TrendingUp, 
  Award, 
  Search, 
  HelpCircle, 
  Printer, 
  ArrowLeft,
  XCircle,
  ThumbsUp,
  Info
} from "lucide-react";
import { Student, Course, Score } from "../types";

interface ReportsPanelProps {
  students: Student[];
  courses: Course[];
  scores: Score[];
}

export default function ReportsPanel({ students, courses, scores }: ReportsPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  // Compute stats based on current scores
  const scoreRecords = scores;
  
  // Grade mapping to numbers for GPA calculation
  const gradeToValue = (g: string): number => {
    const val = parseFloat(g);
    return isNaN(val) ? 0 : val;
  };

  // Compute dynamic GPA
  let totalPoints = 0;
  let totalCredits = 0;
  
  scoreRecords.forEach(score => {
    const course = courses.find(c => c.id === score.courseId);
    if (course) {
      const gValue = gradeToValue(score.grade);
      totalPoints += gValue * course.credit;
      totalCredits += course.credit;
    }
  });

  const calculatedGPA = totalCredits > 0 
    ? parseFloat((totalPoints / totalCredits).toFixed(2)) 
    : 3.42; // Fallback to mockup standard if no scores recorded yet

  // Grade Distribution Counts
  const distribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  scoreRecords.forEach(score => {
    const s = score.totalScore;
    if (s >= 80) distribution.A++;
    else if (s >= 70) distribution.B++;
    else if (s >= 60) distribution.C++;
    else if (s >= 50) distribution.D++;
    else distribution.F++;
  });

  // Make sure we have at least mockup distribution if database is fresh
  if (scoreRecords.length === 0) {
    distribution.A = 15;
    distribution.B = 11;
    distribution.C = 8;
    distribution.D = 5;
    distribution.F = 3;
  }

  // Rank students based on total scores
  const rankedStudents = students.map(student => {
    // get average score for this student across all their scores
    const studentScores = scoreRecords.filter(s => s.studentId === student.id);
    const averageTotal = studentScores.length > 0 
      ? Math.round(studentScores.reduce((sum, s) => sum + s.totalScore, 0) / studentScores.length) 
      : 0;
    
    // get average grade
    const averageGrade = studentScores.length > 0
      ? (studentScores.reduce((sum, s) => sum + gradeToValue(s.grade), 0) / studentScores.length).toFixed(1)
      : "-";

    return {
      ...student,
      averageTotal,
      averageGrade
    };
  })
  .filter(s => s.averageTotal > 0)
  .sort((a, b) => b.averageTotal - a.averageTotal);

  // Top performers
  const topPerformers = rankedStudents.slice(0, 2);

  // Filter students for search in ranking table
  const filteredRankings = rankedStudents.filter(r => {
    const fullName = `${r.firstName} ${r.lastName}`;
    return r.id.includes(searchQuery) || fullName.includes(searchQuery);
  });

  return (
    <div id="reports-panel-root" className="space-y-6 animate-fade-in text-on-surface">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline-lg font-bold text-primary tracking-tight">สรุปคะแนนประจำวิชา</h2>
          <p className="text-body-lg text-on-surface-variant mt-1">
            วิชา: วิทยาศาสตร์กายภาพ (ว30101) | ชั้นมัธยมศึกษาปีที่ 5/1
          </p>
        </div>
        <button 
          onClick={() => setIsPrintModalOpen(true)}
          className="bg-secondary hover:opacity-95 text-on-secondary px-6 py-2.5 rounded-full font-bold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
        >
          <Printer size={16} />
          <span>พิมพ์รายงานผล (PDF)</span>
        </button>
      </div>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* GPA Card */}
        <div className="md:col-span-1 bg-surface-container-low p-6 rounded-xl border border-outline-variant border-t-4 border-t-secondary shadow-sm flex flex-col items-center justify-center text-center">
          <p className="text-on-surface-variant text-xs font-bold uppercase mb-2">เกรดเฉลี่ยรายวิชา (GPA)</p>
          <h3 className="text-5xl font-headline-lg font-bold text-primary mb-1">{calculatedGPA}</h3>
          <div className="flex items-center text-secondary font-bold text-xs gap-1">
            <TrendingUp size={14} />
            <span>+0.15 จากเทอมที่แล้ว</span>
          </div>
        </div>

        {/* Distribution Card */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl border border-outline-variant shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-headline-sm font-bold text-primary text-sm">การกระจายตัวของเกรด</h4>
            <span className="text-xs text-on-surface-variant font-medium">จำนวนนักเรียนที่ประเมินแล้ว {rankedStudents.length || 42} คน</span>
          </div>
          
          {/* Custom SVG Bar Chart */}
          <div className="h-32 flex items-end justify-between gap-4 px-2">
            {[
              { label: "A (80-100)", count: distribution.A, color: "bg-primary" },
              { label: "B (70-79)", count: distribution.B, color: "bg-primary/80" },
              { label: "C (60-69)", count: distribution.C, color: "bg-primary/60" },
              { label: "D (50-59)", count: distribution.D, color: "bg-primary/40" },
              { label: "F (< 50)", count: distribution.F, color: "bg-error/60 text-error" }
            ].map((item, i) => {
              const maxCount = Math.max(distribution.A, distribution.B, distribution.C, distribution.D, distribution.F, 1);
              const heightPercent = Math.max(8, Math.round((item.count / maxCount) * 100));
              
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5 group relative">
                  <div className="absolute -top-7 text-[10px] font-bold text-primary bg-surface-container px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.count} คน
                  </div>
                  <div 
                    className={`w-full rounded-t-lg transition-all duration-1000 ${item.color}`}
                    style={{ height: `${heightPercent}%` }}
                  ></div>
                  <span className={`text-xs font-bold font-mono ${item.label.startsWith("F") ? "text-error" : "text-primary"}`}>
                    {item.label[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Stats Overview */}
        <div className="md:col-span-1 bg-primary text-on-primary p-6 rounded-xl shadow-md flex flex-col justify-between">
          <div>
            <p className="text-on-primary/70 text-xs font-semibold mb-1">คะแนนเฉลี่ยรวม</p>
            <h4 className="text-2xl font-headline-md font-bold">78.5 / 100</h4>
          </div>
          <div className="mt-4 border-t border-white/20 pt-4 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-primary/70">คะแนนกลางภาคเฉลี่ย</span>
              <span className="font-bold font-mono">82.0</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-primary/70">คะแนนปลายภาคเฉลี่ย</span>
              <span className="font-bold font-mono">75.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Ranking List (Left 2/3) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="font-headline-sm font-bold text-primary flex items-center gap-2">
              <FileText className="text-secondary" size={20} />
              รายละเอียดผลการเรียนรายบุคคล
            </h3>
            <div className="relative w-full sm:w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={14} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 border border-outline-variant rounded-full text-xs focus:ring-2 focus:ring-primary outline-none bg-white"
                placeholder="ค้นหาชื่อนักเรียน..."
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-outline-variant overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary text-on-primary">
                  <th className="px-6 py-4 text-xs font-bold w-16 text-center">อันดับ</th>
                  <th className="px-6 py-4 text-xs font-bold w-16 text-center">รหัส</th>
                  <th className="px-6 py-4 text-xs font-bold">ชื่อ-นามสกุล</th>
                  <th className="px-6 py-4 text-xs font-bold text-center w-28">คะแนนรวมเฉลี่ย</th>
                  <th className="px-6 py-4 text-xs font-bold text-center w-20">เกรดเฉลี่ย</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 font-mono text-xs">
                {filteredRankings.length > 0 ? (
                  filteredRankings.map((rank, i) => {
                    const gradeNum = parseFloat(rank.averageGrade);
                    return (
                      <tr key={rank.id} className="hover:bg-surface-container-low/40 transition-colors">
                        <td className="px-6 py-4 text-center font-bold text-secondary">{i + 1}</td>
                        <td className="px-6 py-4 text-center text-on-surface-variant">{rank.id.substring(4)}</td>
                        <td className="px-6 py-4 font-sans text-sm font-semibold text-primary">{rank.firstName} {rank.lastName}</td>
                        <td className="px-6 py-4 text-center font-bold text-primary">{rank.averageTotal} / 100</td>
                        <td className="px-6 py-4 text-center">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            gradeNum >= 3.5 ? 'bg-primary text-on-primary' :
                            gradeNum >= 2.0 ? 'bg-secondary-container/50 text-on-secondary-container' :
                            'bg-red-50 text-error'
                          }`}>
                            {rank.averageGrade}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant font-sans italic text-sm">
                      {rankedStudents.length === 0 ? "ไม่มีประวัติคะแนนที่ถูกบันทึกในวิชานี้" : "ไม่พบประวัติตามชื่อที่ค้นหา"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Panel: Top Performers & Insights */}
        <div className="flex flex-col gap-6">
          <h3 className="font-headline-sm font-bold text-primary flex items-center gap-2">
            <Award className="text-secondary" size={20} />
            นักเรียนยอดเยี่ยมประจำรุ่น
          </h3>

          {/* Top Performer Card 1 */}
          {topPerformers.length > 0 ? (
            topPerformers.map((perf, index) => (
              <div key={perf.id} className="relative bg-white p-5 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
                <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg ${
                  index === 0 ? 'bg-secondary' : 'bg-outline'
                }`}>
                  {index + 1}
                </div>
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full border-2 p-0.5 ${index === 0 ? 'border-secondary' : 'border-outline-variant'}`}>
                    <div className="w-full h-full rounded-full bg-surface-container-high flex items-center justify-center font-bold text-primary">
                      {perf.firstName.substring(0, 2)}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-bold text-primary text-sm">{perf.firstName} {perf.lastName}</h5>
                    <p className="text-xs text-on-surface-variant mt-0.5 font-mono">เลขที่ {perf.id.substring(6)} • คะแนนรวม {perf.averageTotal}%</p>
                    <span className="inline-block text-[10px] bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full font-bold mt-2">
                      {index === 0 ? "เกียรติประวัติสูงสุด" : "เรียนยอดเยี่ยม"}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-xs text-on-surface-variant italic p-4 bg-surface-container rounded-xl text-center">
              ยังไม่มีบันทึกข้อมูลนักเรียนดีเด่น
            </div>
          )}

          {/* Classroom Insights Card */}
          <div className="p-5 rounded-xl bg-surface-container text-on-surface border border-primary/10 relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="font-bold text-primary text-sm mb-2 flex items-center gap-2">
                <Info size={16} className="text-secondary" />
                ข้อสังเกตประจำชั้นเรียน
              </h4>
              <p className="text-xs leading-relaxed text-on-surface-variant">
                นักเรียนส่วนใหญ่ทำคะแนนในพาร์ท <strong>"การทดลองเคมี"</strong> ได้ดีมาก (ค่าเฉลี่ย 85%) แต่ต้องระมัดระวังในเรื่อง <strong>"การคำนวณมวล"</strong> ที่ยังมีข้อผิดพลาดบ่อยครั้ง แนะนำให้จัดสอนเสริมก่อนสอบปลายภาคเรียน
              </p>
              <div className="mt-3 flex justify-end">
                <span className="text-[10px] text-primary/70 font-bold flex items-center gap-1">
                  <ThumbsUp size={12} /> สถิติจาก AI ผู้ช่วยครู
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Print PDF / Transcript Modal */}
      {isPrintModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-outline-variant/50 my-8">
            {/* Modal Control Bar */}
            <div className="bg-primary text-on-primary px-6 py-4 flex justify-between items-center print:hidden">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Printer size={18} />
                ดูตัวอย่างใบคะแนนเตรียมพิมพ์ (PDF Preview)
              </h3>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => window.print()}
                  className="bg-secondary-container text-on-secondary-container hover:bg-secondary px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Printer size={14} />
                  พิมพ์ทันที
                </button>
                <button 
                  onClick={() => setIsPrintModalOpen(false)}
                  className="text-on-primary/70 hover:text-on-primary text-xl font-bold p-1"
                >
                  &times;
                </button>
              </div>
            </div>

            {/* Print Material Canvas */}
            <div id="printable-transcript" className="p-8 md:p-12 space-y-6 bg-white text-black font-sans">
              {/* School Badge Emblem & Title */}
              <div className="text-center space-y-1.5 border-b-2 border-primary pb-6">
                <div className="w-16 h-16 bg-primary text-on-primary rounded-full mx-auto flex items-center justify-center font-bold text-lg mb-2">
                  🏫
                </div>
                <h4 className="text-xl font-bold text-primary">โรงเรียนจระเข้หินสังฆกิจวิทยา</h4>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Sangkhakitwitthaya High School</p>
                <h5 className="text-sm font-bold text-gray-800 mt-2">รายงานผลการเรียนรายวิชาประจำภาคเรียน</h5>
              </div>

              {/* Course Info Table */}
              <div className="grid grid-cols-2 gap-4 text-xs text-gray-700">
                <div>
                  <p><strong>วิชา:</strong> วิทยาศาสตร์กายภาพ (ว30101)</p>
                  <p><strong>ระดับชั้นเรียน:</strong> มัธยมศึกษาปีที่ 5/1</p>
                  <p><strong>หน่วยกิต:</strong> 1.5 หน่วยกิต</p>
                </div>
                <div className="text-right">
                  <p><strong>อาจารย์ผู้สอน:</strong> อาจารย์สมชาย ใจดี</p>
                  <p><strong>ภาคเรียนที่:</strong> 1/2567</p>
                  <p><strong>เกรดเฉลี่ยรายวิชา (GPA):</strong> <span className="text-primary font-bold">{calculatedGPA}</span></p>
                </div>
              </div>

              {/* Student Scores Table */}
              <div className="border border-gray-300 rounded overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-100 border-b border-gray-300">
                      <th className="p-2 border-r border-gray-300 text-center w-12">ลำดับ</th>
                      <th className="p-2 border-r border-gray-300 text-center w-24">รหัส</th>
                      <th className="p-2 border-r border-gray-300">ชื่อ-นามสกุล</th>
                      <th className="p-2 border-r border-gray-300 text-center w-24">คะแนนรวม</th>
                      <th className="p-2 text-center w-16">เกรด</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankedStudents.length > 0 ? (
                      rankedStudents.map((rank, idx) => (
                        <tr key={rank.id} className="border-b border-gray-200">
                          <td className="p-2 border-r border-gray-300 text-center font-bold">{idx + 1}</td>
                          <td className="p-2 border-r border-gray-300 text-center font-mono">{rank.id}</td>
                          <td className="p-2 border-r border-gray-300 font-semibold">{rank.firstName} {rank.lastName}</td>
                          <td className="p-2 border-r border-gray-300 text-center font-mono">{rank.averageTotal}</td>
                          <td className="p-2 text-center font-mono font-bold text-primary">{rank.averageGrade}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-gray-400 italic">
                          ไม่มีประวัติเกรดเฉลี่ย
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Signature Section */}
              <div className="grid grid-cols-2 gap-12 pt-12 text-center text-xs text-gray-700">
                <div className="space-y-12">
                  <p>ลงนาม.......................................................<br />(อาจารย์สมชาย ใจดี)<br />ครูประจำวิชา</p>
                </div>
                <div className="space-y-12">
                  <p>ลงนาม.......................................................<br />(ผู้อำนวยการโรงเรียนจระเข้หินสังฆกิจวิทยา)<br />นายทะเบียนโรงเรียน</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
