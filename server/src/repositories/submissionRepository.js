import Submission from "../models/Submission.js";

// Create a new student submission
export function createSubmission(submissionData) {
  return Submission.create(submissionData);
}

// Find a student's submissions
export function findSubmissionsByStudent(studentId) {
  return Submission.find({ studentId })
    .populate("homeworkId", "title description dueDate")
    .sort({ submittedAt: -1 });
}

// Find submissions for a teacher's homework
export function findSubmissionsByHomeworkIds(homeworkIds) {
  return Submission.find({
    homeworkId: { $in: homeworkIds },
  })
    .populate("homeworkId", "title")
    .populate("studentId", "name email")
    .sort({ submittedAt: -1 });
}

// Check whether a student already submitted this homework
export function findSubmissionByStudentAndHomework(studentId, homeworkId) {
  return Submission.findOne({
    studentId,
    homeworkId,
  });
}

// Find a submission by ID
export function findSubmissionById(submissionId) {
  return Submission.findById(submissionId);
}

// Update submission feedback and status
export function updateSubmission(submissionId, updateData) {
  return Submission.findByIdAndUpdate(submissionId, updateData, {
    returnDocument: "after",
    runValidators: true,
  });
}
