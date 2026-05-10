import API from "./axios";

export const loginUser = async (formData) => {
  const response = await API.post("/auth/login", formData);
  return response.data;
};

export const signupUser = async (formData) => {
  const response = await API.post("/auth/signup", formData);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await API.get("/auth/me");
  return response.data;
};