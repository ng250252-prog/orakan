/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  FileText, 
  Code, 
  LogOut, 
  Bell, 
  School,
  User,
  Settings,
  Calendar
} from "lucide-react";

import { Student, Course, Score } from "./types";
import { initialStudents, initialCourses, initialScores } from "./mockData";

import Dashboard from "./components/Dashboard";
import StudentManager from "./components/StudentManager";
import GradingSystem from "./components/GradingSystem";
import ReportsPanel from "./components/ReportsPanel";
import DeveloperInfo from "./components/DeveloperInfo";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // State with LocalStorage fallbacks
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem("s_students");
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [courses, setCourses] = useState<Course[]>(initialCourses);

  const [scores, setScores] = useState<Score[]>(() => {
    const saved = localStorage.getItem("s_scores");
    return saved ? JSON.parse(saved) : initialScores;
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("s_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("s_scores", JSON.stringify(scores));
  }, [scores]);

  // CRUD Actions
  const handleAddStudent = (newStudent: Student) => {
    setStudents(prev => [newStudent, ...prev]);
  };

  const handleEditStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    // Also remove their score entries
    setScores(prev => prev.filter(s => s.studentId !== id));
  };

  const handleSaveScores = (updatedScoresList: Score[]) => {
    setScores(updatedScoresList);
  };

  // Quick action from dashboard
  const handleQuickGrade = () => {
    setActiveTab("grading");
  };

  return (
    <div className="bg-background text-on-surface font-sans min-h-screen flex flex-col md:flex-row">
      {/* Sidebar Navigation Drawer (Desktop Only) */}
      <aside className="hidden md:flex flex-col h-full w-[260px] bg-surface-container py-8 sticky top-0 border-r border-outline-variant/40 shrink-0 min-h-screen">
        <div className="px-6 mb-8 flex items-center gap-2">
          <School className="text-primary" size={28} />
          <h1 className="font-headline-sm text-headline-sm text-primary font-bold leading-tight">
            จระเข้หินสังฆกิจวิทยา
          </h1>
        </div>

        {/* User Card */}
        <div className="px-4 mb-6">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-highest">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary">
              <User size={20} />
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-xs text-primary truncate">อาจารย์สมชาย ใจดี</p>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">ครูประจำชั้น ม.5/1</p>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 space-y-1">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "dashboard" 
                ? "bg-secondary-container text-on-secondary-container font-bold" 
                : "text-on-surface-variant hover:bg-surface-variant"
            }`}
          >
            <LayoutDashboard size={18} />
            <span>หน้าหลัก (Dashboard)</span>
          </button>

          <button 
            onClick={() => setActiveTab("students")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "students" 
                ? "bg-secondary-container text-on-secondary-container font-bold" 
                : "text-on-surface-variant hover:bg-surface-variant"
            }`}
          >
            <Users size={18} />
            <span>นักเรียน (Students)</span>
          </button>

          <button 
            onClick={() => setActiveTab("grading")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "grading" 
                ? "bg-secondary-container text-on-secondary-container font-bold" 
                : "text-on-surface-variant hover:bg-surface-variant"
            }`}
          >
            <GraduationCap size={18} />
            <span>ลงคะแนน (Grading)</span>
          </button>

          <button 
            onClick={() => setActiveTab("reports")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "reports" 
                ? "bg-secondary-container text-on-secondary-container font-bold" 
                : "text-on-surface-variant hover:bg-surface-variant"
            }`}
          >
            <FileText size={18} />
            <span>รายงานผล (Reports)</span>
          </button>

          <button 
            onClick={() => setActiveTab("tech-docs")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "tech-docs" 
                ? "bg-secondary-container text-on-secondary-container font-bold" 
                : "text-on-surface-variant hover:bg-surface-variant"
            }`}
          >
            <Code size={18} />
            <span>คู่มือ & โค้ด Firebase</span>
          </button>
        </nav>

        {/* Footer info */}
        <div className="px-6 mt-auto pt-6 border-t border-outline-variant/30 space-y-1.5 text-[11px] text-on-surface-variant/70 font-semibold">
          <p>ระบบบันทึกคะแนนพฤติกรรม</p>
          <p>© 2026 สงวนลิขสิทธิ์</p>
        </div>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-1 flex flex-col min-h-screen pb-20 md:pb-0 overflow-x-hidden">
        {/* Top App Bar Banner */}
        <header className="bg-primary flex items-center px-6 h-16 w-full justify-between sticky top-0 z-30 shadow-md">
          <div className="flex items-center gap-3">
            <School className="text-on-primary md:hidden" size={24} />
            <h2 className="font-headline-sm text-headline-sm text-on-primary font-bold tracking-tight">
              จระเข้หินสังฆกิจวิทยา
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right text-white">
              <span className="text-xs font-bold">ภาคเรียนที่ 1/2567</span>
              <span className="text-[10px] text-on-primary/70">กลุ่มสาระฯ วิทยาศาสตร์และเทคโนโลยี</span>
            </div>
            
            <button className="p-2 text-on-primary/80 hover:bg-white/10 rounded-full transition-colors relative" title="การแจ้งเตือน">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Tab Canvas Area */}
        <div className="p-6 md:p-8 flex-1 max-w-7xl w-full mx-auto">
          {activeTab === "dashboard" && (
            <Dashboard 
              students={students}
              courses={courses}
              scores={scores}
              onNavigate={(tab) => setActiveTab(tab)}
              onQuickGrade={handleQuickGrade}
            />
          )}

          {activeTab === "students" && (
            <StudentManager 
              students={students}
              onAddStudent={handleAddStudent}
              onEditStudent={handleEditStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )}

          {activeTab === "grading" && (
            <GradingSystem 
              students={students}
              courses={courses}
              scores={scores}
              onSaveScores={handleSaveScores}
            />
          )}

          {activeTab === "reports" && (
            <ReportsPanel 
              students={students}
              courses={courses}
              scores={scores}
            />
          )}

          {activeTab === "tech-docs" && (
            <DeveloperInfo />
          )}
        </div>
      </main>

      {/* Bottom Navigation Bar (Mobile Devices Only) */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-white border-t border-outline-variant/60 shadow-lg flex justify-around items-center py-2 px-3">
        <button 
          onClick={() => setActiveTab("dashboard")}
          className={`flex flex-col items-center justify-center p-1.5 transition-all rounded-xl ${
            activeTab === "dashboard" ? "text-primary scale-105" : "text-on-surface-variant/70"
          }`}
        >
          <LayoutDashboard size={20} />
          <span className="text-[10px] font-bold mt-1">หน้าแรก</span>
        </button>

        <button 
          onClick={() => setActiveTab("students")}
          className={`flex flex-col items-center justify-center p-1.5 transition-all rounded-xl ${
            activeTab === "students" ? "text-primary scale-105" : "text-on-surface-variant/70"
          }`}
        >
          <Users size={20} />
          <span className="text-[10px] font-bold mt-1">นักเรียน</span>
        </button>

        <button 
          onClick={() => setActiveTab("grading")}
          className={`flex flex-col items-center justify-center p-1.5 transition-all rounded-xl ${
            activeTab === "grading" ? "text-primary scale-105" : "text-on-surface-variant/70"
          }`}
        >
          <GraduationCap size={20} />
          <span className="text-[10px] font-bold mt-1">ลงคะแนน</span>
        </button>

        <button 
          onClick={() => setActiveTab("reports")}
          className={`flex flex-col items-center justify-center p-1.5 transition-all rounded-xl ${
            activeTab === "reports" ? "text-primary scale-105" : "text-on-surface-variant/70"
          }`}
        >
          <FileText size={20} />
          <span className="text-[10px] font-bold mt-1">รายงาน</span>
        </button>

        <button 
          onClick={() => setActiveTab("tech-docs")}
          className={`flex flex-col items-center justify-center p-1.5 transition-all rounded-xl ${
            activeTab === "tech-docs" ? "text-primary scale-105" : "text-on-surface-variant/70"
          }`}
        >
          <Code size={20} />
          <span className="text-[10px] font-bold mt-1">เทคนิค</span>
        </button>
      </nav>
    </div>
  );
}
