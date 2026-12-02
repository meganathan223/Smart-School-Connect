import * as schoolClassService from "../services/schoolClassService.js";

// Get classes assigned to the logged-in teacher
export async function getTeacherClasses(req, res, next) {
  try {
    // Get teacher ID from the authenticated user
    const teacherId = req.user.id;

    // Call service to fetch teacher's classes
    const classes = await schoolClassService.getTeacherClasses(teacherId);

    // Send response
    res.status(200).json({
      success: true,
      data: {
        classes,
      },
    });
  } catch (error) {
    next(error);
  }
}
