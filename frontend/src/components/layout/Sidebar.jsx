import {
  FiFolder,
  FiHome,
  FiLogOut,
  FiUsers,
  FiCheckSquare,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";

import SidebarLink from "./SidebarLink";

import useAuth from "../../hooks/useAuth";

const Sidebar = ({
  role,
  closeSidebar,
}) => {
  const navigate = useNavigate();

  const { logout } = useAuth();

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <div
      className="
        flex
        h-full
        flex-col
        border-r
        border-slate-200
        bg-white
      "
    >
      {/* LOGO */}
      <div
        className="
          border-b
          border-slate-200
          px-6
          py-5
        "
      >
        <h1
          className="
            text-xl
            font-bold
            text-slate-800
          "
        >
          Team Manager
        </h1>
      </div>

      {/* LINKS */}
      <div
        className="
          flex-1
          space-y-2
          p-4
        "
      >
        {/* DASHBOARD */}
        <SidebarLink
          to={
            role === "admin"
              ? "/admin/dashboard"
              : "/member/dashboard"
          }
          icon={<FiHome />}
          label="Dashboard"
        />

        {/* ADMIN LINKS */}
        {role === "admin" && (
          <>
            <SidebarLink
              to="/admin/projects"
              icon={<FiFolder />}
              label="Projects"
            />

            <SidebarLink
              to="/admin/tasks"
              icon={<FiCheckSquare />}
              label="Tasks"
            />

            <SidebarLink
              to="/admin/members"
              icon={<FiUsers />}
              label="Members"
            />
          </>
        )}

        {/* MEMBER LINKS */}
        {role === "member" && (
          <>
            <SidebarLink
              to="/member/projects"
              icon={<FiFolder />}
              label="My Projects"
            />

            <SidebarLink
              to="/member/tasks"
              icon={<FiCheckSquare />}
              label="My Tasks"
            />
          </>
        )}
      </div>

      {/* LOGOUT */}
      <div
        className="
          border-t
          border-slate-200
          p-4
        "
      >
        <button
          onClick={handleLogout}
          className="
            flex
            w-full
            items-center
            gap-3
            rounded-xl
            px-4
            py-3
            text-sm
            font-medium
            text-red-600
            transition
            hover:bg-red-50
          "
        >
          <FiLogOut className="text-lg" />

          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;