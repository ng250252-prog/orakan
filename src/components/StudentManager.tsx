/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Search, 
  Plus, 
  Trash2, 
  Edit, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight, 
  Filter, 
  AlertTriangle,
  Award,
  BookOpen
} from "lucide-react";
import { Student } from "../types";

interface StudentManagerProps {
  students: Student[];
  onAddStudent: (student: Student) => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
}

export default function StudentManager({
  students,
  onAddStudent,
  onEditStudent,
  onDeleteStudent
}: StudentManagerProps) {
  // Local state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isBehaviorModalOpen, setIsBehaviorModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Form Fields
  const [studentId, setStudentId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [level, setLevel] = useState("ม.1/1");
  const [gender, setGender] = useState<"ชาย" | "หญิง">("ชาย");
  const [behaviorPoints, setBehaviorPoints] = useState(100);
  const [attendance, setAttendance] = useState(100);

  // Behavior Adjust Field
  const [adjustType, setAdjustType] = useState<"add" | "deduct">("deduct");
  const [adjustPoints, setAdjustPoints] = useState(5);
  const [adjustReason, setAdjustReason] = useState("");

  // Filtering students
  const filteredStudents = students.filter(student => {
    const fullName = `${student.firstName} ${student.lastName}`;
    const matchesSearch = student.id.includes(searchQuery) || 
                          fullName.includes(searchQuery);
    const matchesLevel = selectedLevel === "" || student.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  // Calculate paginated index
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredStudents.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Submit handlers
  const handleOpenAdd = () => {
    // Generate logical next ID
    const nextIdStr = String(66010000 + students.length + 1);
    setStudentId(nextIdStr);
    setFirstName("");
    setLastName("");
    setLevel("ม.1/1");
    setGender("ชาย");
    setBehaviorPoints(100);
    setAttendance(100);
    setIsAddModalOpen(true);
  };

  const submitAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !studentId.trim()) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }
    // Prevent duplicate ID
    if (students.some(s => s.id === studentId)) {
      alert("รหัสนักเรียนซ้ำในระบบ");
      return;
    }

    const newStudent: Student = {
      id: studentId,
      firstName,
      lastName,
      level,
      gender,
      behaviorPoints,
      attendancePercent: attendance
    };
    onAddStudent(newStudent);
    setIsAddModalOpen(false);
  };

  const handleOpenEdit = (student: Student) => {
    setSelectedStudent(student);
    setStudentId(student.id);
    setFirstName(student.firstName);
    setLastName(student.lastName);
    setLevel(student.level);
    setGender(student.gender);
    setBehaviorPoints(student.behaviorPoints);
    setAttendance(student.attendancePercent);
    setIsEditModalOpen(true);
  };

  const submitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }
    if (selectedStudent) {
      const updated: Student = {
        id: selectedStudent.id, // ID is primary, immutable
        firstName,
        lastName,
        level,
        gender,
        behaviorPoints,
        attendancePercent: attendance
      };
      onEditStudent(updated);
      setIsEditModalOpen(false);
    }
  };

  const handleOpenBehavior = (student: Student) => {
    setSelectedStudent(student);
    setAdjustType("deduct");
    setAdjustPoints(5);
    setAdjustReason("");
    setIsBehaviorModalOpen(true);
  };

  const submitBehavior = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustReason.trim()) {
      alert("กรุณากรอกเหตุผลเพื่อบันทึกประวัติ");
      return;
    }
    if (selectedStudent) {
      const pointChange = adjustType === "add" ? adjustPoints : -adjustPoints;
      const newPoints = Math.max(0, Math.min(100, selectedStudent.behaviorPoints + pointChange));
      
      const updated: Student = {
        ...selectedStudent,
        behaviorPoints: newPoints
      };
      onEditStudent(updated);
      setIsBehaviorModalOpen(false);
    }
  };

  return (
    <div id="student-manager-root" className="space-y-6 animate-fade-in text-on-surface">
      {/* Search & Filter Header Section */}
      <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-headline-lg font-bold text-primary">รายชื่อนักเรียนทั้งหมด</h2>
            <p className="text-sm text-on-surface-variant mt-1">จัดการข้อมูลพื้นฐาน คะแนนพฤติกรรม และสถานะผู้เรียนรายบุคคล</p>
          </div>
          
          <div className="flex flex-wrap gap-3 items-center w-full lg:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:flex-initial min-w-[240px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-outline-variant bg-white focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all" 
                placeholder="ค้นหา รหัสนักเรียน หรือ ชื่อ-นามสกุล..."
              />
            </div>

            {/* Level Selector */}
            <div className="relative">
              <select 
                value={selectedLevel}
                onChange={(e) => {
                  setSelectedLevel(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-4 pr-10 py-2.5 rounded-xl border border-outline-variant bg-white focus:ring-2 focus:ring-primary text-sm transition-all appearance-none"
              >
                <option value="">ทุกระดับชั้น</option>
                <option value="ม.1/1">ม.1/1</option>
                <option value="ม.1/2">ม.1/2</option>
                <option value="ม.2/1">ม.2/1</option>
                <option value="ม.3/1">ม.3/1</option>
                <option value="ม.4/1">ม.4/1</option>
                <option value="ม.5/1">ม.5/1</option>
                <option value="ม.6/1">ม.6/1</option>
              </select>
            </div>

            {/* Add Student Button */}
            <button 
              onClick={handleOpenAdd}
              className="bg-primary text-on-primary hover:bg-primary-container px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm transition-all"
            >
              <Plus size={16} />
              <span>เพิ่มนักเรียนใหม่</span>
            </button>
          </div>
        </div>

        {/* Small Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-primary-container/10 border border-primary-container/20 rounded-xl px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-primary uppercase">นักเรียนทั้งหมดที่กรอง</p>
              <p className="text-2xl font-bold text-primary mt-1">{filteredStudents.length} คน</p>
            </div>
            <Award className="text-primary/20" size={36} />
          </div>
          <div className="bg-secondary-container/10 border border-secondary-container/20 rounded-xl px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-secondary uppercase">ความพฤติกรรมดีเยี่ยม (90+)</p>
              <p className="text-2xl font-bold text-secondary mt-1">
                {filteredStudents.filter(s => s.behaviorPoints >= 90).length} คน
              </p>
            </div>
            <Award className="text-secondary/20" size={36} />
          </div>
          <div className="bg-error-container/10 border border-error-container/20 rounded-xl px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-error uppercase">พฤติกรรมควรปรับปรุง (&lt;80)</p>
              <p className="text-2xl font-bold text-error mt-1">
                {filteredStudents.filter(s => s.behaviorPoints < 80).length} คน
              </p>
            </div>
            <AlertTriangle className="text-error/20" size={36} />
          </div>
        </div>
      </section>

      {/* Main Student List Table Area */}
      <section className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-sm flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container border-b border-outline-variant">
                <th className="px-6 py-4 text-xs font-bold text-primary uppercase tracking-wider">รหัสนักเรียน</th>
                <th className="px-6 py-4 text-xs font-bold text-primary uppercase tracking-wider">ชื่อ-นามสกุล</th>
                <th className="px-6 py-4 text-xs font-bold text-primary uppercase tracking-wider">ระดับชั้น</th>
                <th className="px-6 py-4 text-xs font-bold text-primary uppercase tracking-wider">คะแนนพฤติกรรม</th>
                <th className="px-6 py-4 text-xs font-bold text-primary uppercase tracking-wider">การเข้าเรียน</th>
                <th className="px-6 py-4 text-xs font-bold text-primary uppercase tracking-wider text-right">การจัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {currentItems.length > 0 ? (
                currentItems.map((student) => {
                  const isGoodBehavior = student.behaviorPoints >= 90;
                  const isCriticalBehavior = student.behaviorPoints < 80;

                  return (
                    <tr key={student.id} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-primary">{student.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-xs font-bold text-primary">
                            {student.firstName.substring(0, 2)}
                          </div>
                          <span className="text-sm font-semibold text-primary">
                            {student.firstName} {student.lastName}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">{student.level}</td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => handleOpenBehavior(student)}
                          className="flex items-center gap-2 group hover:opacity-80 text-left transition-opacity"
                        >
                          <span className={`text-sm font-mono font-bold px-2.5 py-1 rounded-full ${
                            isGoodBehavior ? 'bg-primary-container text-white' : 
                            isCriticalBehavior ? 'bg-error-container text-error font-bold' : 
                            'bg-secondary-container/40 text-on-secondary-container'
                          }`}>
                            {student.behaviorPoints} / 100
                          </span>
                          <span className="text-[10px] text-primary underline opacity-0 group-hover:opacity-100 transition-opacity">
                            ปรับคะแนน
                          </span>
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-outline-variant/30 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${student.attendancePercent >= 90 ? 'bg-green-500' : 'bg-yellow-500'}`}
                              style={{ width: `${student.attendancePercent}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-mono font-bold text-on-surface-variant">
                            {student.attendancePercent}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button 
                            onClick={() => handleOpenEdit(student)}
                            className="p-1.5 hover:bg-surface-container text-on-surface-variant hover:text-primary rounded-lg transition-colors"
                            title="แก้ไขข้อมูลนักเรียน"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => {
                              if (confirm(`คุณต้องการลบข้อมูลของ ${student.firstName} ${student.lastName} หรือไม่?`)) {
                                onDeleteStudent(student.id);
                              }
                            }}
                            className="p-1.5 hover:bg-error-container/20 text-on-surface-variant hover:text-error rounded-lg transition-colors"
                            title="ลบนักเรียน"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-on-surface-variant italic text-sm">
                    ไม่พบข้อมูลนักเรียนตามเงื่อนไขที่กำหนด
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="bg-surface-container-low p-4 flex items-center justify-between border-t border-outline-variant/40">
            <p className="text-xs font-semibold text-on-surface-variant">
              แสดง {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, filteredStudents.length)} จากทั้งหมด {filteredStudents.length} คน
            </p>
            <div className="flex items-center gap-1.5">
              <button 
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg hover:bg-surface-variant transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronsLeft size={16} />
              </button>
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg hover:bg-surface-variant transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronLeft size={16} />
              </button>
              
              <span className="text-xs font-bold text-primary px-3">
                หน้า {currentPage} จาก {totalPages}
              </span>

              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg hover:bg-surface-variant transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronRight size={16} />
              </button>
              <button 
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg hover:bg-surface-variant transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronsRight size={16} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Add Student Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-outline-variant/50 animate-scale-up">
            <div className="bg-primary text-on-primary px-6 py-4 flex justify-between items-center">
              <h3 className="font-bold text-lg">เพิ่มข้อมูลนักเรียนใหม่</h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-on-primary/70 hover:text-on-primary text-xl font-bold"
              >
                &times;
              </button>
            </div>
            
            <form onSubmit={submitAdd} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">รหัสนักเรียน (ID)</label>
                  <input 
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">ระดับชั้น / ห้องเรียน</label>
                  <select 
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary bg-white"
                  >
                    <option value="ม.1/1">ม.1/1</option>
                    <option value="ม.1/2">ม.1/2</option>
                    <option value="ม.2/1">ม.2/1</option>
                    <option value="ม.3/1">ม.3/1</option>
                    <option value="ม.4/1">ม.4/1</option>
                    <option value="ม.5/1">ม.5/1</option>
                    <option value="ม.6/1">ม.6/1</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">ชื่อจริง</label>
                  <input 
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                    placeholder="เช่น สมศักดิ์"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">นามสกุล</label>
                  <input 
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                    placeholder="เช่น ใจดี"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">เพศ</label>
                  <select 
                    value={gender}
                    onChange={(e) => setGender(e.target.value as "ชาย" | "หญิง")}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary bg-white"
                  >
                    <option value="ชาย">ชาย</option>
                    <option value="หญิง">หญิง</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">คะแนนพฤติกรรม</label>
                  <input 
                    type="number"
                    max={100}
                    min={0}
                    value={behaviorPoints}
                    onChange={(e) => setBehaviorPoints(Number(e.target.value))}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">เปอร์เซ็นต์เข้าเรียน</label>
                  <input 
                    type="number"
                    max={100}
                    min={0}
                    value={attendance}
                    onChange={(e) => setAttendance(Number(e.target.value))}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant/30 flex justify-end gap-2">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-surface-container border border-outline-variant rounded-lg text-xs font-bold hover:bg-surface-container-high transition-colors text-primary"
                >
                  ยกเลิก
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-container transition-colors"
                >
                  บันทึกข้อมูล
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {isEditModalOpen && selectedStudent && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-outline-variant/50 animate-scale-up">
            <div className="bg-primary text-on-primary px-6 py-4 flex justify-between items-center">
              <h3 className="font-bold text-lg">แก้ไขข้อมูลนักเรียน</h3>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-on-primary/70 hover:text-on-primary text-xl font-bold"
              >
                &times;
              </button>
            </div>
            
            <form onSubmit={submitEdit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1 font-mono">รหัสนักเรียน (แก้ไขไม่ได้)</label>
                  <input 
                    type="text"
                    value={studentId}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm bg-surface-container text-on-surface-variant font-bold cursor-not-allowed"
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">ระดับชั้น / ห้องเรียน</label>
                  <select 
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary bg-white"
                  >
                    <option value="ม.1/1">ม.1/1</option>
                    <option value="ม.1/2">ม.1/2</option>
                    <option value="ม.2/1">ม.2/1</option>
                    <option value="ม.3/1">ม.3/1</option>
                    <option value="ม.4/1">ม.4/1</option>
                    <option value="ม.5/1">ม.5/1</option>
                    <option value="ม.6/1">ม.6/1</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">ชื่อจริง</label>
                  <input 
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">นามสกุล</label>
                  <input 
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">เพศ</label>
                  <select 
                    value={gender}
                    onChange={(e) => setGender(e.target.value as "ชาย" | "หญิง")}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary bg-white"
                  >
                    <option value="ชาย">ชาย</option>
                    <option value="หญิง">หญิง</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">คะแนนพฤติกรรม</label>
                  <input 
                    type="number"
                    max={100}
                    min={0}
                    value={behaviorPoints}
                    onChange={(e) => setBehaviorPoints(Number(e.target.value))}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">เปอร์เซ็นต์เข้าเรียน</label>
                  <input 
                    type="number"
                    max={100}
                    min={0}
                    value={attendance}
                    onChange={(e) => setAttendance(Number(e.target.value))}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant/30 flex justify-end gap-2">
                <button 
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-surface-container border border-outline-variant rounded-lg text-xs font-bold hover:bg-surface-container-high transition-colors text-primary"
                >
                  ยกเลิก
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-container transition-colors"
                >
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Behavior Adjust Modal */}
      {isBehaviorModalOpen && selectedStudent && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-outline-variant/50 animate-scale-up">
            <div className="bg-primary text-on-primary px-6 py-4 flex justify-between items-center">
              <h3 className="font-bold text-lg">ปรับปรุงคะแนนพฤติกรรม</h3>
              <button 
                onClick={() => setIsBehaviorModalOpen(false)}
                className="text-on-primary/70 hover:text-on-primary text-xl font-bold"
              >
                &times;
              </button>
            </div>
            
            <form onSubmit={submitBehavior} className="p-6 space-y-4">
              <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant text-center">
                <p className="text-xs text-on-surface-variant">นักเรียน</p>
                <h4 className="font-bold text-primary mt-0.5">{selectedStudent.firstName} {selectedStudent.lastName} ({selectedStudent.level})</h4>
                <p className="text-xs text-primary mt-1">คะแนนปัจจุบัน: <span className="font-mono font-bold text-sm text-secondary">{selectedStudent.behaviorPoints}</span> / 100</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">รูปแบบการปรับปรุง</label>
                  <select 
                    value={adjustType}
                    onChange={(e) => setAdjustType(e.target.value as "add" | "deduct")}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary bg-white"
                  >
                    <option value="deduct">หักคะแนนพฤติกรรม (Deduct)</option>
                    <option value="add">เพิ่มคะแนนความดี (Add)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">จำนวนคะแนน</label>
                  <input 
                    type="number"
                    min={1}
                    max={50}
                    value={adjustPoints}
                    onChange={(e) => setAdjustPoints(Number(e.target.value))}
                    className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-primary mb-1">เหตุผลในการทำบันทึก</label>
                <textarea 
                  rows={3}
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary"
                  placeholder="เช่น ทะเลาะวิวาท, ช่วยงานกิจกรรมโรงเรียน, เข้าแถวสาย..."
                  required
                />
              </div>

              <div className="pt-4 border-t border-outline-variant/30 flex justify-end gap-2">
                <button 
                  type="button"
                  onClick={() => setIsBehaviorModalOpen(false)}
                  className="px-4 py-2 bg-surface-container border border-outline-variant rounded-lg text-xs font-bold hover:bg-surface-container-high transition-colors text-primary"
                >
                  ยกเลิก
                </button>
                <button 
                  type="submit"
                  className={`px-4 py-2 text-white rounded-lg text-xs font-bold transition-colors ${
                    adjustType === "add" ? 'bg-primary hover:bg-primary-container' : 'bg-error hover:bg-red-700'
                  }`}
                >
                  ยืนยันบันทึกพฤติกรรม
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
