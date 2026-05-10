import { NavLink } from "react-router-dom";

const SidebarLink = ({
  to,
  icon,
  label,
}) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
          flex
          items-center
          gap-3
          rounded-xl
          px-4
          py-3
          text-sm
          font-medium
          transition
          ${
            isActive
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }
        `
      }
    >
      <span className="text-lg">
        {icon}
      </span>

      <span>{label}</span>
    </NavLink>
  );
};

export default SidebarLink;