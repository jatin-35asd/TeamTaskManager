import { FiX } from "react-icons/fi";

import Sidebar from "./Sidebar";

const MobileSidebar = ({
  sidebarOpen,
  setSidebarOpen,
  role,
}) => {
  return (
    <>
      {/* BACKDROP */}
      {sidebarOpen && (
        <div
          onClick={() =>
            setSidebarOpen(false)
          }
          className="
            fixed
            inset-0
            z-40
            bg-black/40
            lg:hidden
          "
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed
          left-0
          top-0
          z-50
          h-full
          w-72
          transform
          bg-white
          transition-transform
          duration-300
          lg:hidden
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* CLOSE BUTTON */}
        <div
          className="
            flex
            justify-end
            p-4
          "
        >
          <button
            onClick={() =>
              setSidebarOpen(false)
            }
            className="
              rounded-lg
              p-2
              hover:bg-slate-100
            "
          >
            <FiX className="text-xl" />
          </button>
        </div>

        <Sidebar role={role} />
      </div>
    </>
  );
};

export default MobileSidebar;