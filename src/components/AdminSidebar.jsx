import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaBlog,
  FaSignOutAlt,
  FaUserCircle,
  FaChevronRight,
  FaChevronLeft,
} from "react-icons/fa";

const AdminSidebar = ({ open, setOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  const menuItems = [
    { icon: <FaChartPie />, label: "Dashboard", path: "/admin", color: "emerald" },
    { icon: <FaBlog />, label: "Blogs", path: "/admin/blogs", color: "orange" },
  ];

  // 👇 Active Page-ன் Color
  const isBlogActive = location.pathname === "/admin/blogs";
  const activeColor = isBlogActive ? "#B5663F" : "#1E6F5C";   // Terracotta / Emerald

  const getActiveColor = (color) => {
    if (color === "emerald") {
      return { background: "#1E6F5C", color: "#fff", boxShadow: "0 10px 30px rgba(30,111,92,0.3)" };
    }
    if (color === "orange") {
      return { background: "#B5663F", color: "#fff", boxShadow: "0 10px 30px rgba(181,102,63,0.3)" };
    }
    return { background: "#1E6F5C", color: "#fff" };
  };

  return (
    <>
      <style>{`
        .admin-sidebar {
          position: fixed;
          top: 80px;
          left: 0;
          height: calc(100vh - 80px);
          width: 280px;
          background: #ffffff;
          color: #16241E;
          box-shadow: 0 25px 50px rgba(22, 36, 30, 0.15);
          transition: transform 0.5s ease;
          z-index: 40;
          border-right: 1px solid #E2DCCF;
          overflow-y: auto;
        }
        .admin-sidebar.closed {
          transform: translateX(-100%);
        }

        .sidebar-profile {
          padding: 32px 24px 24px;
          border-bottom: 1px solid #E2DCCF;
        }
        .sidebar-profile-row {
          display: flex;
          align-items: center;
          gap: 16px;
        }
.sidebar-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #C9A227, #F5D76E);  /* 👈 Gold Gradient */
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(201, 162, 39, 0.3);  /* 👈 Gold Shadow */
}
        .sidebar-avatar svg {
          color: #fff;
          font-size: 24px;
        }
        .sidebar-user-name {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 16px;
          color: #16241E;
          margin: 0;
        }
        .sidebar-user-role {
          font-size: 12px;
          color: #6B7A6E;
          margin: 4px 0 0;
        }
        .sidebar-logout {
          margin-top: 16px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 10px;
          background: #FEF2F2;
          color: #dc2626;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: background 0.3s ease;
        }
        .sidebar-logout:hover {
          background: #FEE2E2;
        }

        .sidebar-menu {
          padding: 24px 16px;
        }
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 16px;
          border-radius: 14px;
          text-decoration: none;
          color: #16241Ecc;
          font-weight: 500;
          transition: all 0.3s ease;
          margin-bottom: 8px;
        }
        .sidebar-link:hover {
          background: #16241E0d;
          color: #16241E;
        }
        .sidebar-link svg {
          font-size: 20px;
        }
        .sidebar-link .dot {
          margin-left: auto;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #fff;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .sidebar-footer {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 16px;
          border-top: 1px solid #E2DCCF;
          text-align: center;
        }
        .sidebar-footer p {
          font-size: 11px;
          color: #6B7A6E;
          margin: 0;
        }

        /* Arrow Button — Default: White Bg + Dynamic Color */
        .sidebar-toggle {
          position: fixed;
          top: 50%;
          transform: translateY(-50%);
          z-index: 50;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #ffffff;
          color: var(--toggle-color, #1E6F5C);
          border: 2px solid #E2DCCF;
          box-shadow: 0 10px 30px rgba(22, 36, 30, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
.sidebar-toggle:hover {
  transform: translateY(-50%) scale(1.1);
  background: var(--toggle-color, #1E6F5C);
  color: #fff;
  border-color: var(--toggle-color, #1E6F5C);
  box-shadow:
    0 0 0 4px rgba(255, 255, 255, 0.7),      /* 👈 White Ring */
    0 10px 30px rgba(22, 36, 30, 0.2);
}
        .sidebar-toggle.open {
          left: 288px;
        }
        .sidebar-toggle.closed {
          left: 16px;
        }
        .sidebar-toggle svg {
          font-size: 18px;
        }
      `}</style>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${open ? "" : "closed"}`}>
        {/* User Profile */}
        <div className="sidebar-profile">
          <div className="sidebar-profile-row">
            <div className="sidebar-avatar">
              <FaUserCircle />
            </div>
            <div>
              <h3 className="sidebar-user-name">Admin</h3>
              <p className="sidebar-user-role">Administrator</p>
            </div>
          </div>
          <button className="sidebar-logout" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>

        {/* Menu */}
        <div className="sidebar-menu">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            const activeStyle = isActive ? getActiveColor(item.color) : {};

            return (
              <Link
                key={index}
                to={item.path}
                className="sidebar-link"
                style={activeStyle}
                onClick={() => {
                  if (window.innerWidth < 768) setOpen(false);
                }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
                {isActive && <span className="dot"></span>}
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="sidebar-footer">
          <p>© {new Date().getFullYear()} Nesavaalargalin Tholan</p>
        </div>
      </aside>

      {/* Toggle Arrow — Dynamic Color */}
      <button
        onClick={() => setOpen(!open)}
        className={`sidebar-toggle ${open ? "open" : "closed"}`}
        style={{ "--toggle-color": activeColor }}
      >
        {open ? <FaChevronLeft /> : <FaChevronRight />}
      </button>
    </>
  );
};

export default AdminSidebar;