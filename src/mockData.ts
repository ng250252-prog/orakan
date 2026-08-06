/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student, Course, Score } from "./types";

export const initialStudents: Student[] = [
  { id: "66010001", firstName: "กฤษดา", lastName: "สมพงษ์", level: "ม.1/1", behaviorPoints: 95, attendancePercent: 98, gender: "ชาย" },
  { id: "66010002", firstName: "จีรภัทร", lastName: "ภักดี", level: "ม.1/1", behaviorPoints: 100, attendancePercent: 94, gender: "ชาย" },
  { id: "66010003", firstName: "ธนากร", lastName: "สุขใจ", level: "ม.1/1", behaviorPoints: 85, attendancePercent: 90, gender: "ชาย" },
  { id: "66010004", firstName: "นพดล", lastName: "มีทรัพย์", level: "ม.1/1", behaviorPoints: 90, attendancePercent: 92, gender: "ชาย" },
  { id: "66010005", firstName: "เบญจมาศ", lastName: "ทองดี", level: "ม.1/1", behaviorPoints: 100, attendancePercent: 100, gender: "หญิง" },
  { id: "66010006", firstName: "ปิยะพงษ์", lastName: "วงศ์สวัสดิ์", level: "ม.1/1", behaviorPoints: 92, attendancePercent: 95, gender: "ชาย" },
  { id: "66010007", firstName: "พรทิพย์", lastName: "สว่างภักดี", level: "ม.1/1", behaviorPoints: 78, attendancePercent: 88, gender: "หญิง" },
  { id: "66010008", firstName: "ยุพดี", lastName: "มีชัย", level: "ม.1/1", behaviorPoints: 95, attendancePercent: 97, gender: "หญิง" },
  { id: "66010009", firstName: "รักษ์พล", lastName: "พรหมศร", level: "ม.1/1", behaviorPoints: 100, attendancePercent: 99, gender: "ชาย" },
  { id: "66010010", firstName: "วิไลพร", lastName: "อ่อนน้อม", level: "ม.1/1", behaviorPoints: 95, attendancePercent: 96, gender: "หญิง" },
  // ม.1/2
  { id: "66010101", firstName: "กัญญารัตน์", lastName: "มณีรักษ์", level: "ม.1/2", behaviorPoints: 100, attendancePercent: 99, gender: "หญิง" },
  { id: "66010102", firstName: "ณิชากร", lastName: "วงศ์ทอง", level: "ม.1/2", behaviorPoints: 88, attendancePercent: 91, gender: "หญิง" },
  { id: "66010103", firstName: "ประจักษ์", lastName: "เลิศล้ำ", level: "ม.1/2", behaviorPoints: 95, attendancePercent: 96, gender: "ชาย" },
  { id: "66010104", firstName: "สิรินทรา", lastName: "พูนสุข", level: "ม.1/2", behaviorPoints: 92, attendancePercent: 93, gender: "หญิง" },
  // ม.2/1
  { id: "65020001", firstName: "ชลชาติ", lastName: "วิเศษศรี", level: "ม.2/1", behaviorPoints: 95, attendancePercent: 97, gender: "ชาย" },
  { id: "65020002", firstName: "พัชราภรณ์", lastName: "ใจกว้าง", level: "ม.2/1", behaviorPoints: 100, attendancePercent: 99, gender: "หญิง" },
  // ม.3/1
  { id: "64030001", firstName: "เกียรติศักดิ์", lastName: "พงษ์พานิช", level: "ม.3/1", behaviorPoints: 90, attendancePercent: 95, gender: "ชาย" },
  { id: "64030002", firstName: "นลินี", lastName: "ศรีสุวรรณ", level: "ม.3/1", behaviorPoints: 100, attendancePercent: 98, gender: "หญิง" },
  // ม.4/1
  { id: "63040001", firstName: "จักรพงษ์", lastName: "สมดี", level: "ม.4/1", behaviorPoints: 92, attendancePercent: 94, gender: "ชาย" },
  { id: "63040002", firstName: "อารียา", lastName: "แสงอรุณ", level: "ม.4/1", behaviorPoints: 98, attendancePercent: 97, gender: "หญิง" },
  // ม.5/1
  { id: "62050001", firstName: "กิตติพงษ์", lastName: "รัตนวิเชียร", level: "ม.5/1", behaviorPoints: 100, attendancePercent: 99, gender: "ชาย" },
  { id: "62050002", firstName: "ณิชานันท์", lastName: "อิทธิคุณ", level: "ม.5/1", behaviorPoints: 100, attendancePercent: 100, gender: "หญิง" },
  { id: "62050003", firstName: "ธนากร", lastName: "ประเสริฐยิ่ง", level: "ม.5/1", behaviorPoints: 95, attendancePercent: 96, gender: "ชาย" },
  { id: "62050004", firstName: "พัชรพรรณ", lastName: "มณีรัตน์", level: "ม.5/1", behaviorPoints: 90, attendancePercent: 92, gender: "หญิง" },
  { id: "62050005", firstName: "กฤติน", lastName: "ใจธรรม", level: "ม.5/1", behaviorPoints: 85, attendancePercent: 94, gender: "ชาย" },
  { id: "62050006", firstName: "จิตรา", lastName: "ดวงดี", level: "ม.5/1", behaviorPoints: 98, attendancePercent: 98, gender: "หญิง" },
  { id: "62050007", firstName: "ธีรเดช", lastName: "มีธรรม", level: "ม.5/1", behaviorPoints: 72, attendancePercent: 85, gender: "ชาย" },
  { id: "62050008", firstName: "มณีรัตน์", lastName: "พิมสาร", level: "ม.5/1", behaviorPoints: 100, attendancePercent: 99, gender: "หญิง" },
  // ม.6/1
  { id: "61060001", firstName: "อนันต์", lastName: "พงษ์สุวรรณ", level: "ม.6/1", behaviorPoints: 100, attendancePercent: 98, gender: "ชาย" },
  { id: "61060002", firstName: "วิภาดา", lastName: "ศิริทรัพย์", level: "ม.6/1", behaviorPoints: 95, attendancePercent: 96, gender: "หญิง" }
];

export const initialCourses: Course[] = [
  { id: "TH21101", name: "ภาษาไทย 1", level: "ม.1", teacherName: "ครูสุนีย์ วรรณศิลป์", credit: 1.5 },
  { id: "MA21101", name: "คณิตศาสตร์ 1", level: "ม.1", teacherName: "ครูสมเจตน์ มาเก่ง", credit: 1.5 },
  { id: "SC21101", name: "วิทยาศาสตร์ 1", level: "ม.1", teacherName: "ครูสุดาภรณ์ คันศร", credit: 1.5 },
  { id: "EN21101", name: "ภาษาอังกฤษ 1", level: "ม.1", teacherName: "ครูจอห์น สมิธ", credit: 1.5 },
  { id: "SO21101", name: "สังคมศึกษา 1", level: "ม.1", teacherName: "ครูพูลสวัสดิ์ ทองแท้", credit: 1.0 },
  { id: "SC30101", name: "วิทยาศาสตร์กายภาพ", level: "ม.5", teacherName: "อาจารย์สมชาย ใจดี", credit: 1.5 },
  { id: "MA30101", name: "คณิตศาสตร์พื้นฐาน", level: "ม.5", teacherName: "อาจารย์สมชาย ใจดี", credit: 1.5 },
];

export const calculateGrade = (total: number): string => {
  if (total >= 80) return "4";
  if (total >= 75) return "3.5";
  if (total >= 70) return "3";
  if (total >= 65) return "2.5";
  if (total >= 60) return "2";
  if (total >= 55) return "1.5";
  if (total >= 50) return "1";
  return "0";
};

// Generate some realistic initial scores
export const initialScores: Score[] = [
  // ม.1 TH21101
  { id: "s1", studentId: "66010001", courseId: "TH21101", keepScore: 32, midtermScore: 23, finalScore: 24, totalScore: 79, grade: "3.5", semester: "1/2567" },
  { id: "s2", studentId: "66010002", courseId: "TH21101", keepScore: 35, midtermScore: 26, finalScore: 25, totalScore: 86, grade: "4", semester: "1/2567" },
  { id: "s3", studentId: "66010003", courseId: "TH21101", keepScore: 28, midtermScore: 20, finalScore: 18, totalScore: 66, grade: "2.5", semester: "1/2567" },
  { id: "s4", studentId: "66010004", courseId: "TH21101", keepScore: 30, midtermScore: 22, finalScore: 20, totalScore: 72, grade: "3", semester: "1/2567" },
  { id: "s5", studentId: "66010005", courseId: "TH21101", keepScore: 38, midtermScore: 28, finalScore: 28, totalScore: 94, grade: "4", semester: "1/2567" },
  
  // ม.1 MA21101
  { id: "s6", studentId: "66010001", courseId: "MA21101", keepScore: 28, midtermScore: 18, finalScore: 19, totalScore: 65, grade: "2.5", semester: "1/2567" },
  { id: "s7", studentId: "66010002", courseId: "MA21101", keepScore: 33, midtermScore: 24, finalScore: 22, totalScore: 79, grade: "3.5", semester: "1/2567" },
  { id: "s8", studentId: "66010003", courseId: "MA21101", keepScore: 25, midtermScore: 15, finalScore: 16, totalScore: 56, grade: "1.5", semester: "1/2567" },
  
  // ม.5 SC30101
  { id: "s9", studentId: "62050001", courseId: "SC30101", keepScore: 38, midtermScore: 28, finalScore: 28, totalScore: 94, grade: "4", semester: "2/2566" },
  { id: "s10", studentId: "62050002", courseId: "SC30101", keepScore: 37, midtermScore: 27, finalScore: 28, totalScore: 92, grade: "4", semester: "2/2566" },
  { id: "s11", studentId: "62050003", courseId: "SC30101", keepScore: 35, midtermScore: 26, finalScore: 28, totalScore: 89, grade: "4", semester: "2/2566" },
  { id: "s12", studentId: "62050004", courseId: "SC30101", keepScore: 36, midtermScore: 25, finalScore: 26, totalScore: 87, grade: "4", semester: "2/2566" },
  { id: "s13", studentId: "62050005", courseId: "SC30101", keepScore: 34, midtermScore: 24, finalScore: 26, totalScore: 84, grade: "4", semester: "2/2566" },
  { id: "s14", studentId: "62050006", courseId: "SC30101", keepScore: 32, midtermScore: 22, finalScore: 21, totalScore: 75, grade: "3.5", semester: "2/2566" },
  { id: "s15", studentId: "62050007", courseId: "SC30101", keepScore: 24, midtermScore: 18, finalScore: 15, totalScore: 57, grade: "1.5", semester: "2/2566" },
  { id: "s16", studentId: "62050008", courseId: "SC30101", keepScore: 37, midtermScore: 26, finalScore: 27, totalScore: 90, grade: "4", semester: "2/2566" },
];
