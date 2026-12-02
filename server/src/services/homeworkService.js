import * as homeworkRepository from "../repositories/homeworkRepository.js";
import * as schoolClassRepository from "../repositories/schoolClassRepository.js";
import * as userRepository from "../repositories/userRepository.js";

import AppError from "../utils/AppError.js";

// Create homework for a teacher's assigned class
export async function createHomework(homeworkData, teacherId) {
  // 1. Find the selected class
  const schoolClass = await schoolClassRepository.findClassById(
    homeworkData.classId,
  );

  if (!schoolClass) {
    throw new AppError("Class not found", 404);
  }

  // 2. Check whether the class is active
  if (!schoolClass.isActive) {
    throw new AppError("This class is inactive", 400);
  }

  // 3. Check whether this teacher is assigned to the class
  if (schoolClass.teacherId.toString() !== teacherId.toString()) {
    throw new AppError("You are not assigned to this class", 403);
  }

  // 4. Save homework in MongoDB
  return homeworkRepository.createHomework({
    ...homeworkData,
    createdBy: teacherId,
  });
}

// Get homework created by a particular teacher
export async function getTeacherHomework(teacherId) {
  return homeworkRepository.findHomeworkByTeacher(teacherId);
}

// Get published homework for a student's class
export async function getStudentHomework(studentId) {
  // 1. Find the student
  const student = await userRepository.findById(studentId);

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  // 2. Check whether the student belongs to a class
  if (!student.classId) {
    return [];
  }

  // 3. Return only published homework for that class
  return homeworkRepository.findPublishedHomeworkByClass(student.classId);
}
