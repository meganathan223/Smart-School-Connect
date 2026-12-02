import * as schoolClassRepository from "../repositories/schoolClassRepository.js";

// Get all active classes assigned to a teacher
export async function getTeacherClasses(teacherId) {
  const classes = await schoolClassRepository.findClassesByTeacher(teacherId);

  return classes;
}
