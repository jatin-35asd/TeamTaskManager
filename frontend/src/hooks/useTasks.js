import {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../api/taskApi";

const useTasks = () => {
  const [tasks, setTasks] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const data =
        await getTasks();

      setTasks(data.tasks || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to fetch tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  // CREATE TASK
  const handleCreateTask =
    async (taskData) => {
      try {
        await createTask(taskData);

        await fetchTasks();

        toast.success(
          "Task created"
        );

        return true;
      } catch (err) {
        toast.error(
          err.response?.data
            ?.message ||
            "Failed to create task"
        );

        return false;
      }
    };

  // UPDATE TASK
  const handleUpdateTask =
    async (taskId, updates) => {
      try {
        const updatedTask =
          await updateTask(
            taskId,
            updates
          );

        setTasks((prev) =>
          prev.map((task) =>
            task.id === taskId
              ? updatedTask
              : task
          )
        );

        toast.success(
          "Task updated"
        );
      } catch (err) {
        toast.error(
          err.response?.data
            ?.message ||
            "Update failed"
        );
      }
    };

  // DELETE TASK
  const handleDeleteTask =
    async (taskId) => {
      try {
        await deleteTask(taskId);

        setTasks((prev) =>
          prev.filter(
            (task) =>
              task.id !== taskId
          )
        );

        toast.success(
          "Task deleted"
        );
      } catch (err) {
        toast.error(
          err.response?.data
            ?.message ||
            "Delete failed"
        );
      }
    };

  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    loading,
    error,
    handleCreateTask,
    handleUpdateTask,
    handleDeleteTask,
  };
};

export default useTasks;