import { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import MobileSidebar from "../components/layout/MobileSidebar";

const MemberLayout = ({
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div
      className="
        min-h-screen
        bg-slate-100
      "
    >
      {/* MOBILE SIDEBAR */}
      <MobileSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={
          setSidebarOpen
        }
        role="member"
      />

      <div className="flex">
        {/* DESKTOP SIDEBAR */}
        <aside
          className="
            hidden
            h-screen
            w-72
            fixed
            lg:block
          "
        >
          <Sidebar role="member" />
        </aside>

        {/* MAIN */}
        <div
          className="
            flex-1
            lg:ml-72
          "
        >
          <Navbar
            setSidebarOpen={
              setSidebarOpen
            }
          />

          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default MemberLayout;