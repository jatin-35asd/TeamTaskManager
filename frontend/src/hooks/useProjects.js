import { useEffect, useState } from "react";

import {
  getProjects,
  createProject,
  deleteProject,
} from "../api/projectApi";

import toast from "react-hot-toast";

const useProjects = () => {
  const [projects, setProjects] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  // FETCH PROJECTS
  const fetchProjects = async () => {
  try {
    setLoading(true);

    const data =
      await getProjects();

    console.log(
      "Projects API Response:",
      data
    );

    setProjects(
      data.projects || []
    );
  } catch (err) {
    setError(
      err.response?.data
        ?.message ||
        "Failed to fetch projects"
    );
  } finally {
    setLoading(false);
  }
};
  // CREATE PROJECT
  const handleCreateProject =
    async (projectData) => {
      try {
        await createProject(projectData);

        // REFETCH PROJECTS
        await fetchProjects();

        toast.success(
          "Project created"
        );

        return true;
      } catch (err) {
        toast.error(
          err.response?.data
            ?.message ||
            "Failed to create project"
        );

        return false;
      }
    };

  // DELETE PROJECT
  const handleDeleteProject =
    async (projectId) => {
      try {
        await deleteProject(
          projectId
        );

        await fetchProjects();

        toast.success(
          "Project deleted"
        );
      } catch (err) {
        console.error(err);

        toast.error(
          err.response?.data
            ?.message ||
            "Delete failed"
        );
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return {
    projects,
    loading,
    error,
    fetchProjects,
    handleCreateProject,
    handleDeleteProject,
  };
};

export default useProjects;