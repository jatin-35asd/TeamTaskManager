import API from "./axios";

// GET ALL MEMBERS
export const getMembers =
  async () => {
    const response =
      await API.get("/users");

    return response.data;
  };

// GET PROJECT MEMBERS
export const getProjectMembers =
  async (projectId) => {
    const response =
      await API.get(
        `/projects/${projectId}/members`
      );

    return response.data;
  };

// ASSIGN MEMBER
export const assignMember =
  async (
    projectId,
    userId
  ) => {
    const response =
      await API.post(
        `/projects/${projectId}/members`,
        {
          userId,
        }
      );

    return response.data;
  };

// REMOVE MEMBER
export const removeMember =
  async (
    projectId,
    memberId
  ) => {
    const response =
      await API.delete(
        `/projects/${projectId}/members/${memberId}`
      );

    return response.data;
  };