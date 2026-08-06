/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  BookOpen, 
  Plus, 
  Settings, 
  ArrowRight,
  GraduationCap,
  Clock,
  CheckCircle,
  FileText
} from "lucide-react";
import { Student, Course, Score } from "../types";

interface DashboardProps {
  students: Student[];
  courses: Course[];
  scores: Score[];
  onNavigate: (tab: string) => void;
  onQuickGrade: () => void;
}

export default function Dashboard({ 
  students, 
  courses, 
  scores, 
  onNavigate,
  onQuickGrade 
}: DashboardProps) {
  // Simple calculations for stats
  const totalStudentsCount = 400; // Simulated school total as requested
  const actualMockCount = students.length;
  
  // Grading progress: Let's calculate based on scores saved
  const totalSlotsNeeded = students.filter(s => s.level.startsWith("ม.1")).length * 3; // TH21101, MA21101, etc
  const completedGrades = scores.length;
  const rawProgressPercent = 75; // Locked in matching the user image mockups

  // School Date representation
  const todayDateStr = "24 พฤษภาคม 2567";

  return (
    <div id="dashboard-container" className="space-y-6 animate-fade-in text-on-surface">
      {/* Welcome Header */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline-lg font-bold text-primary tracking-tight">แผงควบคุมหลัก</h2>
          <p className="text-body-lg text-on-surface-variant mt-1">
            ยินดีต้อนรับกลับ, อาจารย์ผู้สอน | ข้อมูลประจำวันที่ {todayDateStr}
          </p>
        </div>
        <button 
          onClick={onQuickGrade}
          className="bg-secondary-container text-on-secondary-container px-6 py-2.5 rounded-full font-bold flex items-center justify-center gap-2 shadow-sm hover:scale-105 active:scale-95 transition-transform"
        >
          <Plus size={18} />
          <span>บันทึกคะแนนด่วน</span>
        </button>
      </section>

      {/* Statistics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Total Students Card */}
        <div className="bg-surface-container-low border border-outline-variant p-6 rounded-xl flex flex-col justify-between group hover:border-primary transition-all">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-primary text-on-primary rounded-lg">
              <Users size={20} />
            </div>
            <span className="text-secondary font-bold text-xs uppercase tracking-wider">+2% จากเทอมก่อน</span>
          </div>
          <div className="mt-8">
            <p className="text-on-surface-variant text-xs font-semibold">จำนวนนักเรียนทั้งหมด</p>
            <h4 className="text-4xl font-headline-lg font-bold text-primary mt-1">{totalStudentsCount}</h4>
          </div>
        </div>

        {/* Grading Progress Card */}
        <div className="md:col-span-2 bg-surface-container-low border border-outline-variant p-6 rounded-xl relative overflow-hidden group hover:border-primary transition-all">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-on-surface-variant text-xs font-semibold">ความคืบหน้าการลงคะแนน</p>
              <h4 className="text-4xl font-headline-lg font-bold text-primary mt-1">{rawProgressPercent}%</h4>
            </div>
            <div className="p-3 bg-secondary-container text-on-secondary-container rounded-lg">
              <Calendar size={20} />
            </div>
          </div>
          <div className="w-full bg-outline-variant/30 h-3 rounded-full overflow-hidden">
            <div 
              className="bg-primary h-full transition-all duration-1000" 
              style={{ width: `${rawProgressPercent}%` }}
            ></div>
          </div>
          <p className="mt-4 text-xs text-on-surface-variant font-medium">
            เหลือเวลาอีก 5 วันก่อนปิดระบบภาคเรียนที่ 1/2567
          </p>
        </div>

        {/* Class Averages Card */}
        <div className="bg-surface-container-low border border-outline-variant p-6 rounded-xl border-t-4 border-t-secondary group hover:border-primary transition-all">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp size={20} className="text-secondary" />
            <p className="text-xs font-semibold text-on-surface-variant">คะแนนเฉลี่ยรวม (GPA)</p>
          </div>
          <h4 className="text-4xl font-headline-lg font-bold text-primary">3.42</h4>
          <p className="text-xs text-on-surface-variant mt-3">สูงกว่าเกณฑ์มาตรฐานโรงเรียน</p>
        </div>
      </div>

      {/* Content Split: Data Table & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Overview Table */}
        <div className="lg:col-span-2 bg-white border border-outline-variant rounded-xl flex flex-col overflow-hidden shadow-sm">
          <div className="p-6 border-b border-outline-variant flex items-center justify-between">
            <h5 className="font-headline-sm font-bold text-primary">สรุปผลการเรียนตามรายวิชา</h5>
            <div className="flex gap-2">
              <button 
                onClick={() => onNavigate("reports")}
                className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container hover:text-primary text-on-surface-variant transition-colors"
                title="ดูรายงานผลการเรียน"
              >
                <FileText size={16} />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary text-on-primary">
                  <th className="px-6 py-4 text-xs font-bold tracking-wider">รหัสวิชา</th>
                  <th className="px-6 py-4 text-xs font-bold tracking-wider">รายวิชา</th>
                  <th className="px-6 py-4 text-xs font-bold tracking-wider">ระดับชั้น</th>
                  <th className="px-6 py-4 text-xs font-bold tracking-wider">คะแนนเฉลี่ย</th>
                  <th className="px-6 py-4 text-xs font-bold tracking-wider">สถานะการส่งคะแนน</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/40">
                <tr className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-primary">TH21101</td>
                  <td className="px-6 py-4 text-sm font-medium">ภาษาไทย 1</td>
                  <td className="px-6 py-4 text-sm">ม.1/1</td>
                  <td className="px-6 py-4 font-mono text-sm">78.5</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-secondary-container/30 text-on-secondary-container rounded-full text-[10px] font-bold">
                      IN PROGRESS
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-primary">MA21101</td>
                  <td className="px-6 py-4 text-sm font-medium">คณิตศาสตร์ 1</td>
                  <td className="px-6 py-4 text-sm">ม.1/1</td>
                  <td className="px-6 py-4 font-mono text-sm">65.2</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-secondary-container/30 text-on-secondary-container rounded-full text-[10px] font-bold">
                      IN PROGRESS
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-primary">SC21101</td>
                  <td className="px-6 py-4 text-sm font-medium">วิทยาศาสตร์ 1</td>
                  <td className="px-6 py-4 text-sm">ม.1/1</td>
                  <td className="px-6 py-4 font-mono text-sm">82.1</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-primary-container/20 text-on-primary-container rounded-full text-[10px] font-bold">
                      COMPLETED
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-primary">EN21101</td>
                  <td className="px-6 py-4 text-sm font-medium">ภาษาอังกฤษ 1</td>
                  <td className="px-6 py-4 text-sm">ม.1/2</td>
                  <td className="px-6 py-4 font-mono text-sm">71.8</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-secondary-container/30 text-on-secondary-container rounded-full text-[10px] font-bold">
                      IN PROGRESS
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-primary">SO21101</td>
                  <td className="px-6 py-4 text-sm font-medium">สังคมศึกษา 1</td>
                  <td className="px-6 py-4 text-sm">ม.1/1</td>
                  <td className="px-6 py-4 font-mono text-sm">85.0</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-primary-container/20 text-on-primary-container rounded-full text-[10px] font-bold">
                      COMPLETED
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions & Tasks */}
        <div className="flex flex-col gap-6">
          <div className="bg-surface-container p-6 rounded-xl shadow-sm border border-outline-variant">
            <h5 className="font-headline-sm font-bold text-primary mb-6">เมนูด่วน</h5>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => onNavigate("grading")}
                className="flex flex-col items-center justify-center p-4 bg-white border border-outline-variant rounded-xl hover:bg-secondary-container/10 hover:border-secondary transition-all group"
              >
                <GraduationCap className="text-primary mb-2 group-hover:scale-110 transition-transform" size={24} />
                <span className="text-xs font-bold text-primary">ลงเกรด</span>
              </button>
              
              <button 
                onClick={() => onNavigate("students")}
                className="flex flex-col items-center justify-center p-4 bg-white border border-outline-variant rounded-xl hover:bg-secondary-container/10 hover:border-secondary transition-all group"
              >
                <Users className="text-primary mb-2 group-hover:scale-110 transition-transform" size={24} />
                <span className="text-xs font-bold text-primary">เช็คชื่อนักเรียน</span>
              </button>
              
              <button 
                onClick={() => onNavigate("reports")}
                className="flex flex-col items-center justify-center p-4 bg-white border border-outline-variant rounded-xl hover:bg-secondary-container/10 hover:border-secondary transition-all group"
              >
                <FileText className="text-primary mb-2 group-hover:scale-110 transition-transform" size={24} />
                <span className="text-xs font-bold text-primary">ดูประวัติ/รายงาน</span>
              </button>
              
              <button 
                onClick={() => onNavigate("tech-docs")}
                className="flex flex-col items-center justify-center p-4 bg-white border border-outline-variant rounded-xl hover:bg-secondary-container/10 hover:border-secondary transition-all group"
              >
                <Settings className="text-primary mb-2 group-hover:scale-110 transition-transform" size={24} />
                <span className="text-xs font-bold text-primary">ตั้งค่าฐานข้อมูล</span>
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant flex-1">
            <h5 className="font-headline-sm font-bold text-primary mb-4 flex items-center gap-2">
              <Clock size={18} className="text-secondary" />
              ตารางสอนวันนี้
            </h5>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-3 border-l-4 border-l-primary bg-surface-container-low rounded-r-lg">
                <div className="text-center min-w-[50px]">
                  <p className="text-xs font-bold text-primary">08:30</p>
                  <p className="text-[10px] text-on-surface-variant uppercase font-semibold">AM</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">ภาษาไทย 1 (TH21101)</p>
                  <p className="text-xs text-on-surface-variant">ห้อง 324 | ม.1/1</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 border-l-4 border-l-secondary bg-surface-container-low rounded-r-lg">
                <div className="text-center min-w-[50px]">
                  <p className="text-xs font-bold text-primary">10:30</p>
                  <p className="text-[10px] text-on-surface-variant uppercase font-semibold">AM</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">ภาษาไทย 2 (TH21102)</p>
                  <p className="text-xs text-on-surface-variant">ห้อง 321 | ม.1/2</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
