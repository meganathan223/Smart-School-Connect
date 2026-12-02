import * as submissionRepository from "../repositories/submissionRepository.js";
import * as homeworkRepository from "../repositories/homeworkRepository.js";
import * as userRepository from "../repositories/userRepository.js";

import AppError from "../utils/AppError.js";

// Student submits an answer to published homework
export async function createSubmission(submissionData, studentId) {
  // Find the selected homework
  const homework = await homeworkRepository.findHomeworkById(
    submissionData.homeworkId,
  );

  if (!homework) {
    throw new AppError("Homework not found", 404);
  }

  // Students can submit only published homework
  if (homework.status !== "published") {
    throw new AppError("This homework is not published", 400);
  }

  // Find the logged-in student
  const student = await userRepository.findById(studentId);

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  // Check whether homework belongs to student's class
  if (
    !student.classId ||
    student.classId.toString() !== homework.classId.toString()
  ) {
    throw new AppError("You cannot submit this homework", 403);
  }

  // Check whether student has already submitted
  const existingSubmission =
    await submissionRepository.findSubmissionByStudentAndHomework(
      studentId,
      homework._id,
    );

  if (existingSubmission) {
    throw new AppError("You have already submitted this homework", 409);
  }

  // Save submission
  return submissionRepository.createSubmission({
    homeworkId: homework._id,
    studentId,
    answerText: submissionData.answerText,
    status: "submitted",
    submittedAt: new Date(),
  });
}

// Get submissions belonging to the logged-in student
export async function getStudentSubmissions(studentId) {
  return submissionRepository.findSubmissionsByStudent(studentId);
}

// Get submissions for homework created by the logged-in teacher
export async function getTeacherSubmissions(teacherId) {
  // Find homework created by this teacher
  const teacherHomework =
    await homeworkRepository.findHomeworkByTeacher(teacherId);

  // Get homework IDs
  const homeworkIds = teacherHomework.map((item) => item._id);

  // No homework means no submissions
  if (homeworkIds.length === 0) {
    return [];
  }

  // Find submissions belonging to those homework records
  return submissionRepository.findSubmissionsByHomeworkIds(homeworkIds);
}

// Teacher reviews a student's submission
export async function reviewSubmission(submissionId, feedback, teacherId) {
  // Find submission
  const submission =
    await submissionRepository.findSubmissionById(submissionId);

  if (!submission) {
    throw new AppError("Submission not found", 404);
  }

  // Find its homework
  const homework = await homeworkRepository.findHomeworkById(
    submission.homeworkId,
  );

  if (!homework) {
    throw new AppError("Homework not found", 404);
  }

  // Ensure homework belongs to this teacher
  if (homework.createdBy.toString() !== teacherId.toString()) {
    throw new AppError("You cannot review this submission", 403);
  }

  // Prevent reviewing an already reviewed submission
  if (submission.status === "reviewed") {
    throw new AppError("This submission has already been reviewed", 400);
  }

  // Save feedback
  return submissionRepository.updateSubmission(submissionId, {
    feedback,
    status: "reviewed",
    reviewedBy: teacherId,
    reviewedAt: new Date(),
  });
}
