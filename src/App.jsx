import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminSidebar from "./components/AdminSidebar";
import Dashboard from "./pages/Dashboard";
import Blogs from "./pages/Blogs";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <BrowserRouter>
      <Navbar />
      <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Content Area — Sidebar-க்கு வலது பக்கம் */}
      <div
        className={`transition-all duration-500 ${
          sidebarOpen ? "ml-72" : "ml-0"
        }`}
        style={{ paddingTop: "70px" }}
      >
        <Routes>
          {/* Default — Dashboard */}
          <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/blogs" element={<Blogs />} />


        </Routes>
      </div>
    </BrowserRouter>
  );
}