import axiosClient from "./axiosClient";

// Create new homework
export const createHomework = async (homeworkData) => {
  const response = await axiosClient.post("/homework", homeworkData);

  return response.data;
};

// Get homework created by the logged-in teacher
export const getTeacherHomework = async () => {
  const response = await axiosClient.get("/homework/teacher");

  return response.data;
};

// Get published homework for the logged-in student
export const getStudentHomework = async () => {
  const response = await axiosClient.get("/homework/student");

  return response.data;
};
