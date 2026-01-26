import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Common/Sidebar";
import Topbar from "../Common/Topbar";
import { useEffect } from "react";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);

  return (
    <div className="flex h-screen bg-gray-100 text-gray-900 overflow-hidden relative">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main content */}
      <div className="flex flex-col flex-1 w-full">
        {/* Topbar */}
        <Topbar setSidebarOpen={setSidebarOpen} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto px-2 py-2 sm:px-3 sm:py-3 md:px-6 md:py-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
