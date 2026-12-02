import * as homeworkService from "../services/homeworkService.js";

// Create homework
export async function createHomework(req, res, next) {
  try {
    // Get teacher ID from authenticated user
    const teacherId = req.user.id;

    const homework = await homeworkService.createHomework(req.body, teacherId);

    res.status(201).json({
      success: true,
      message: "Homework created successfully",
      data: { homework },
    });
  } catch (error) {
    next(error);
  }
}

// Get homework created by the logged-in teacher
export async function getTeacherHomework(req, res, next) {
  try {
    const teacherId = req.user.id;

    const homework = await homeworkService.getTeacherHomework(teacherId);

    res.status(200).json({
      success: true,
      data: { homework },
    });
  } catch (error) {
    next(error);
  }
}

// Get homework assigned to the logged-in student
export async function getStudentHomework(req, res, next) {
  try {
    const studentId = req.user.id;

    const homework = await homeworkService.getStudentHomework(studentId);

    res.status(200).json({
      success: true,
      data: { homework },
    });
  } catch (error) {
    next(error);
  }
}
