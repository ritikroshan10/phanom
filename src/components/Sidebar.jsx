import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { FiMessageSquare, FiBox, FiCreditCard, FiHelpCircle } from "react-icons/fi";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="overview">Overviews</div>
      
      <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
        <MdDashboard  className="sidebar-icons"/> Dashboard
      </NavLink>

      <NavLink to="/profile" className={({ isActive }) => (isActive ? "active" : "")}>
        <FaUser className="sidebar-icons"/> Profile
      </NavLink>

      <NavLink to="/message" className={({ isActive }) => (isActive ? "active" : "")}>
        <FiMessageSquare className="sidebar-icons"/> Message
      </NavLink>

      <NavLink to="/orders" className={({ isActive }) => (isActive ? "active" : "")}>
        <FiBox className="sidebar-icons"/> Orders
      </NavLink>

      <NavLink to="/spending" className={({ isActive }) => (isActive ? "active" : "")}>
        <FiCreditCard className="sidebar-icons"/> Spending
      </NavLink>

      <NavLink to="/payment-settings" className={({ isActive }) => (isActive ? "active" : "")}>
        <FiBox className="sidebar-icons"/> Payment Settings
      </NavLink>

      <NavLink to="/supports" className={({ isActive }) => (isActive ? "active" : "")}>
        <FiHelpCircle className="sidebar-icons"/> Supports
      </NavLink>
    </aside>
  );
};

export default Sidebar;
