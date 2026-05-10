import API from "./axios";

// GET ALL PROJECTS
export const getProjects =
  async () => {
    const { data } =
      await API.get(
        "/projects"
      );

    return data;
  };

// CREATE PROJECT
export const createProject =
  async (projectData) => {
    const { data } =
      await API.post(
        "/projects",
        projectData
      );

    return data;
  };

// DELETE PROJECT
export const deleteProject =
  async (projectId) => {
    const { data } =
      await API.delete(
        `/projects/${projectId}`
      );

    return data;
  };

// ADD MEMBER TO PROJECT
export const addMemberToProject =
  async (
    projectId,
    userId
  ) => {
    const { data } =
      await API.post(
        `/projects/${projectId}/members`,
        {
          userId,
        }
      );

    return data;
  };

// GET SINGLE PROJECT
export const getProjectById =
  async (projectId) => {
    const { data } =
      await API.get(
        `/projects/${projectId}`
      );

    return data;
  };