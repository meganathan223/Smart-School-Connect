import * as submissionService from "../services/submissionService.js";

// Student submits homework
export async function createSubmission(req, res, next) {
  try {
    // Get logged-in student ID
    const studentId = req.user.id;

    // Call service to create submission
    const submission = await submissionService.createSubmission(
      req.body,
      studentId,
    );

    res.status(201).json({
      success: true,
      message: "Homework submitted successfully",
      data: { submission },
    });
  } catch (error) {
    next(error);
  }
}

// Student views their submissions
export async function getStudentSubmissions(req, res, next) {
  try {
    const studentId = req.user.id;

    const submissions =
      await submissionService.getStudentSubmissions(studentId);

    res.status(200).json({
      success: true,
      data: { submissions },
    });
  } catch (error) {
    next(error);
  }
}

// Teacher views submissions for their homework
export async function getTeacherSubmissions(req, res, next) {
  try {
    const teacherId = req.user.id;

    const submissions =
      await submissionService.getTeacherSubmissions(teacherId);

    res.status(200).json({
      success: true,
      data: { submissions },
    });
  } catch (error) {
    next(error);
  }
}

// Teacher reviews a student submission
export async function reviewSubmission(req, res, next) {
  try {
    const teacherId = req.user.id;
    const { id } = req.params;
    const { feedback } = req.body;

    const submission = await submissionService.reviewSubmission(
      id,
      feedback,
      teacherId,
    );

    res.status(200).json({
      success: true,
      message: "Submission reviewed successfully",
      data: { submission },
    });
  } catch (error) {
    next(error);
  }
}
