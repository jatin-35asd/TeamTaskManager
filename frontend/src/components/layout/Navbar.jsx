import { FiMenu } from "react-icons/fi";

import useAuth from "../../hooks/useAuth";

const Navbar = ({
  setSidebarOpen,
}) => {
  const { user } = useAuth();

  return (
    <header
      className="
        flex
        items-center
        justify-between
        border-b
        border-slate-200
        bg-white
        px-6
        py-4
      "
    >
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <button
          onClick={() =>
            setSidebarOpen(true)
          }
          className="
            rounded-lg
            p-2
            text-slate-600
            hover:bg-slate-100
            lg:hidden
          "
        >
          <FiMenu className="text-xl" />
        </button>

        <h2
          className="
            text-lg
            font-semibold
            text-slate-800
          "
        >
          Dashboard
        </h2>
      </div>

      {/* RIGHT */}
      <div className="text-right">
        <p
          className="
            text-sm
            font-medium
            text-slate-700
          "
        >
          {user?.name}
        </p>

        <p
          className="
            text-xs
            capitalize
            text-slate-500
          "
        >
          {user?.role}
        </p>
      </div>
    </header>
  );
};

export default Navbar;