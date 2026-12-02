import axiosClient from "./axiosClient";

// Get children linked to the logged-in parent
export const getParentChildren = async () => {
  const response = await axiosClient.get("/parent/children");

  return response.data;
};

// Get homework and progress for a selected child
export const getChildHomework = async (studentId) => {
  const response = await axiosClient.get(
    `/parent/children/${studentId}/homework`,
  );

  return response.data;
};
