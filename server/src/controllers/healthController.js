// Handle backend health-check request
export function getHealth(req, res) {
  res.status(200).json({
    success: true,
    message: "Smart School Connect API is running",
    data: {
      status: "healthy",
    },
  });
}
