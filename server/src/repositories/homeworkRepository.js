import Homework from "../models/Homework.js";

// Create new homework
export function createHomework(homeworkData) {
  return Homework.create(homeworkData);
}

// Find homework using its ID
export function findHomeworkById(homeworkId) {
  return Homework.findById(homeworkId);
}

// Get all homework assigned to a particular class
export function findHomeworkByClass(classId) {
  return Homework.find({ classId }).sort({ createdAt: -1 });
}

// Get homework created by a particular teacher
export function findHomeworkByTeacher(teacherId) {
  return Homework.find({ createdBy: teacherId }).sort({ createdAt: -1 });
}

// Update homework
export function updateHomework(homeworkId, updateData) {
  return Homework.findByIdAndUpdate(homeworkId, updateData, {
    returnDocument: "after",
    runValidators: true,
  });
}

// Get only published homework for a particular class
export function findPublishedHomeworkByClass(classId) {
  return Homework.find({
    classId,
    status: "published",
  }).sort({ dueDate: 1 });
}

// Delete homework
export function deleteHomework(homeworkId) {
  return Homework.findByIdAndDelete(homeworkId);
}
