import * as userRepository from "../repositories/userRepository.js";
import * as homeworkRepository from "../repositories/homeworkRepository.js";
import * as submissionRepository from "../repositories/submissionRepository.js";

import AppError from "../utils/AppError.js";

// Get all active children linked to the parent
export async function getParentChildren(parentId) {
  const children = await userRepository.findChildrenByParent(parentId);

  return children;
}

// Get published homework and submission status for a child
export async function getChildHomework(parentId, studentId) {
  // Validate MongoDB ObjectId format
  if (!/^[0-9a-fA-F]{24}$/.test(studentId)) {
    throw new AppError("Invalid student ID", 400);
  }

  // Find the selected student
  const student = await userRepository.findById(studentId);

  if (!student || student.role !== "student" || !student.isActive) {
    throw new AppError("Student not found", 404);
  }

  // Check whether this student belongs to the logged-in parent
  const isLinkedParent = student.parentIds.some(
    (id) => id.toString() === parentId.toString(),
  );

  if (!isLinkedParent) {
    throw new AppError("You are not authorized to view this student", 403);
  }

  // Return an empty list if the student has no assigned class
  if (!student.classId) {
    return [];
  }

  // Find published homework assigned to the student's class
  const homework = await homeworkRepository.findPublishedHomeworkByClass(
    student.classId,
  );

  // Find all submissions made by this student
  const submissions =
    await submissionRepository.findSubmissionsByStudent(studentId);

  // Match submissions with their homework IDs
  const submissionMap = new Map(
    submissions.map((submission) => [
      submission.homeworkId._id.toString(),
      submission,
    ]),
  );

  // Combine homework and submission information
  return homework.map((item) => ({
    homework: item,
    submission: submissionMap.get(item._id.toString()) || null,
  }));
}
