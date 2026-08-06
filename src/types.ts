/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string; // Student ID (e.g. "66010001")
  firstName: string;
  lastName: string;
  level: string; // e.g. "ม.1/1", "ม.2/2", "ม.5/1" etc.
  behaviorPoints: number; // starts at 100
  attendancePercent: number; // e.g. 95
  gender: "ชาย" | "หญิง";
}

export interface Course {
  id: string; // Course ID (e.g. "TH21101", "MA21101")
  name: string; // Course Name (e.g. "ภาษาไทย 1", "คณิตศาสตร์ 1")
  level: string; // e.g. "ม.1", "ม.5"
  teacherName: string;
  credit: number; // e.g. 1.5
}

export interface Score {
  id: string; // unique ID
  studentId: string;
  courseId: string;
  keepScore: number; // Max 40
  midtermScore: number; // Max 30
  finalScore: number; // Max 30
  totalScore: number; // calculated automatically (keep + midterm + final)
  grade: string; // calculated automatically ("4", "3.5", "3", "2.5", "2", "1.5", "1", "0")
  semester: string; // e.g. "1/2567"
}

export interface BehaviorLog {
  id: string;
  studentId: string;
  date: string;
  type: "deduct" | "add";
  points: number;
  description: string;
  reportedBy: string;
}
