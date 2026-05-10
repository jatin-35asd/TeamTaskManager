import {
  useEffect,
  useState,
} from "react";

import {
  loginUser,
  signupUser,
} from "../api/authApi";

import { AuthContext } from "./authContext";

export const AuthProvider = ({
  children,
}) => {
  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // RESTORE AUTH
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedUser =
          localStorage.getItem(
            "user"
          );

        if (storedUser) {
          setUser(
            JSON.parse(storedUser)
          );
        }
      } catch (error) {
        console.error(
          "Failed to restore auth:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // LOGIN
  const login = async (
    formData
  ) => {
    const data = await loginUser(
      formData
    );

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    setUser(data.user);

    return data.user;
  };

  // SIGNUP
  const signup = async (
    formData
  ) => {
    const data =
      await signupUser(formData);

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    setUser(data.user);

    return data.user;
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};