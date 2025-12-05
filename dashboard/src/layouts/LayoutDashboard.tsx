import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import { useState } from "react";

const LayoutDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const handleOpenSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* header */}
      <header className="bg-gray-200 p-4">
        <Header openSidebar={handleOpenSidebar} />
      </header>
      <div className="flex flex-1">
        {/* sidebar */}
        {sidebarOpen && (
          <aside className="w-64 bg-blue-300 h-full transform transition-transform duration-300">
            <Sidebar />
          </aside>
        )}
        {/* main content */}
        <main className="bg-white flex-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default LayoutDashboard;
