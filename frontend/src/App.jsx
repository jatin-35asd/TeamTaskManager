import { Routes, Route, Navigate } from "react-router-dom";

import { Toaster } from "react-hot-toast";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

import AdminDashboard from "./pages/admin/Dashboard";
import MemberDashboard from "./pages/member/Dashboard";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import MemberRoute from "./routes/MemberRoute";

import Projects from "./pages/admin/Projects";
import ProjectDetails from "./pages/admin/ProjectDetails";
import Tasks from "./pages/admin/Tasks";
import Members from "./pages/admin/Members";

import MyProjects from "./pages/member/MyProjects";
import MyTasks from "./pages/member/MyTasks";

import useAuth from "./hooks/useAuth";

const App = () => {
  const { user } = useAuth();

  return (
    <>
      <Toaster position="top-right" />

      <Routes>
        {/* ROOT REDIRECT */}
        <Route
          path="/"
          element={
            user ? (
              user.role === "admin" ? (
                <Navigate to="/admin/dashboard" />
              ) : (
                <Navigate to="/member/dashboard" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* AUTH */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* ADMIN */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            </ProtectedRoute>
          }
        />

        {/* MEMBER */}
        <Route
          path="/member/dashboard"
          element={
            <ProtectedRoute>
              <MemberRoute>
                <MemberDashboard />
              </MemberRoute>
            </ProtectedRoute>
          }
        />

        {/* {Admin Routes} */}
        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <Projects />
              </AdminRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/tasks"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <Tasks />
              </AdminRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/members"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <Members />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
        
        {/* {MemberRoutes} */}
        <Route
          path="/member/projects"
          element={
            <ProtectedRoute>
              <MemberRoute>
                <MyProjects />
              </MemberRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/member/tasks"
          element={
            <ProtectedRoute>
              <MemberRoute>
                <MyTasks />
              </MemberRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/projects/:id"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <ProjectDetails />
              </AdminRoute>
            </ProtectedRoute>
          }
        />

        {/* FALLBACK */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />
      </Routes>
    </>
  );
};

export default App;