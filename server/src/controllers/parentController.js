import * as parentService from "../services/parentService.js";

// Get parent's children
export async function getParentChildren(req, res, next) {
  try {
    const parentId = req.user.id;

    const children = await parentService.getParentChildren(parentId);

    res.status(200).json({
      success: true,
      data: { children },
    });
  } catch (error) {
    next(error);
  }
}

// Get selected child's homework and progress
export async function getChildHomework(req, res, next) {
  try {
    const parentId = req.user.id;
    const { studentId } = req.params;

    const homework = await parentService.getChildHomework(parentId, studentId);

    res.status(200).json({
      success: true,
      data: { homework },
    });
  } catch (error) {
    next(error);
  }
}
