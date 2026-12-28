import React from "react";
import { FaBlog, FaComments, FaStar, FaChartLine } from "react-icons/fa";

export const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <div className="dashboard-container">

        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back, Admin 👋</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon"><FaBlog /></div>
            <div>
              <p className="stat-label">Total Blogs</p>
              <h2 className="stat-value">12</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><FaComments /></div>
            <div>
              <p className="stat-label">Comments</p>
              <h2 className="stat-value">48</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><FaStar /></div>
            <div>
              <p className="stat-label">Avg Rating</p>
              <h2 className="stat-value">4.5</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><FaChartLine /></div>
            <div>
              <p className="stat-label">This Month</p>
              <h2 className="stat-value">+8</h2>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="welcome-box">
          <h2>Welcome to the Admin Panel</h2>
          <p>Manage your blogs, comments, and ratings from here.</p>
        </div>

      </div>

      <style>{`
        .dashboard-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #1E6F5C 0%, #0D3B2E 100%);
          padding: 40px 28px;
          color: #fff;
        }

        .dashboard-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .dashboard-header {
          margin-bottom: 40px;
        }

        .dashboard-title {
          font-family: "Cinzel", serif;
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 700;
          color: #fff;
          margin-bottom: 8px;
        }

        .dashboard-subtitle {
          color: rgba(255, 255, 255, 0.75);
          font-size: 15px;
        }

        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(198, 161, 91, 0.3);
          border-radius: 16px;
          padding: 24px 20px;
          backdrop-filter: blur(8px);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          background: rgba(255, 255, 255, 0.14);
          border-color: #C6A15B;
          box-shadow: 0 0 25px rgba(198, 161, 91, 0.3);
          transform: translateY(-4px);
        }

        .stat-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: rgba(198, 161, 91, 0.15);
          border: 1.5px solid rgba(198, 161, 91, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          color: #F5D76E;
          flex-shrink: 0;
        }

        .stat-label {
          font-size: 12px;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.65);
          margin-bottom: 4px;
        }

        .stat-value {
          font-family: "Cinzel", serif;
          font-size: 28px;
          font-weight: 800;
          color: #F5D76E;
          text-shadow: 0 0 12px rgba(255, 215, 0, 0.4);
        }

        /* Welcome Box */
        .welcome-box {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(198, 161, 91, 0.3);
          border-radius: 16px;
          padding: 40px 30px;
          text-align: center;
          backdrop-filter: blur(8px);
        }

        .welcome-box h2 {
          font-family: "Cinzel", serif;
          font-size: clamp(22px, 3vw, 32px);
          color: #F5D76E;
          margin-bottom: 12px;
          text-shadow: 0 0 15px rgba(255, 215, 0, 0.4);
        }

        .welcome-box p {
          color: rgba(255, 255, 255, 0.75);
          font-size: 15px;
        }

        @media (max-width: 600px) {
          .dashboard-page {
            padding: 30px 18px;
          }
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;