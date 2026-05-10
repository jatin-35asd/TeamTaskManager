import {
  useEffect,
  useState,
} from "react";

import {
  getMembers,
} from "../api/userApi";

const useMembers = () => {
  const [members, setMembers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  const fetchMembers =
    async () => {
      try {
        setLoading(true);

        const data =
          await getMembers();

        console.log(
          "MEMBERS API:",
          data
        );

        setMembers(
          data.members || []
        );
      } catch (err) {
        console.error(err);

        setError(
          err.response?.data
            ?.message ||
            "Failed to fetch members"
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchMembers();
  }, []);

  return {
    members,
    loading,
    error,
    fetchMembers,
  };
};

export default useMembers;