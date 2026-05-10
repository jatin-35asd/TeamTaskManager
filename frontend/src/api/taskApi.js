import API from "./axios";

// GET TASKS
export const getTasks = async () => {
  const response = await API.get("/tasks");

  return response.data;
};

// CREATE TASK
export const createTask = async (
  taskData
) => {
  const response = await API.post(
    "/tasks",
    taskData
  );

  return response.data;
};

// UPDATE TASK
export const updateTask = async (
  taskId,
  taskData
) => {
  const response = await API.put(
    `/tasks/${taskId}`,
    taskData
  );

  return response.data;
};

// DELETE TASK
export const deleteTask = async (
  taskId
) => {
  const response = await API.delete(
    `/tasks/${taskId}`
  );

  return response.data;
};