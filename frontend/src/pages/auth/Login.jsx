import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import InputField from "../../components/forms/InputField";

import SubmitButton from "../../components/forms/SubmitButton";

import useAuth from "../../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const loggedInUser =
        await login(formData);

      toast.success(
        "Login successful"
      );

      if (
        loggedInUser.role ===
        "admin"
      ) {
        navigate(
          "/admin/dashboard"
        );
      } else {
        navigate(
          "/member/dashboard"
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data
          ?.message ||
          "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        flex
        min-h-screen
        items-center
        justify-center
        bg-slate-100
        px-4
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-8
          shadow-sm
        "
      >
        {/* HEADER */}
        <div className="mb-8 text-center">
          <h1
            className="
              text-3xl
              font-bold
              text-slate-800
            "
          >
            Team Task Manager
          </h1>

          <p
            className="
              mt-2
              text-sm
              text-slate-500
            "
          >
            Login to continue
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={
              handleChange
            }
            placeholder="Enter your email"
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={
              handleChange
            }
            placeholder="Enter your password"
          />

          <SubmitButton
            text="Login"
            loading={loading}
          />
        </form>

        {/* FOOTER */}
        <p
          className="
            mt-6
            text-center
            text-sm
            text-slate-600
          "
        >
          Don&apos;t have an
          account?{" "}
          <Link
            to="/signup"
            className="
              font-medium
              text-blue-600
              hover:text-blue-700
            "
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;