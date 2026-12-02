import axiosClient from "./axiosClient";

// Fetch classes assigned to the logged-in teacher
export const getTeacherClasses = async () => {
  const response = await axiosClient.get("/classes/teacher");

  return response.data;
};
