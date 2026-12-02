// Reusable middleware for validating request data
function validateBody(schema) {
  return function (req, res, next) {
    // Check request body against the given schema
    const result = schema.safeParse(req.body);

    // If validation fails, stop the request
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid request data",

        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    // Use the validated and cleaned data
    req.body = result.data;

    // Continue to the next middleware or controller
    next();
  };
}

export default validateBody;
