import axiosClient from "./axiosClient";

// Submit a student's homework answer
export const createSubmission = async (submissionData) => {
  const response = await axiosClient.post("/submissions", submissionData);

  return response.data;
};

// Fetch submissions belonging to the logged-in student
export const getStudentSubmissions = async () => {
  const response = await axiosClient.get("/submissions/student");

  return response.data;
};

// Fetch submissions for the logged-in teacher
export const getTeacherSubmissions = async () => {
  const response = await axiosClient.get("/submissions/teacher");
  return response.data;
};

// Submit teacher feedback for a student's submission
export const reviewSubmission = async (submissionId, feedback) => {
  const response = await axiosClient.patch(
    `/submissions/${submissionId}/review`,
    { feedback },
  );

  return response.data;
};
