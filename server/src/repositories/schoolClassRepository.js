import SchoolClass from "../models/SchoolClass.js";

// Find one class by MongoDB ID
export function findClassById(classId) {
  return SchoolClass.findById(classId);
}

// Find all active classes assigned to a teacher
export function findClassesByTeacher(teacherId) {
  return SchoolClass.find({
    teacherId,
    isActive: true,
  }).sort({ className: 1 });
}
