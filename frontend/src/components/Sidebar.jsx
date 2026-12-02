
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Sprout,
  Info
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        <NavLink to="/" className="sidebar-link">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/crop-recommendation"
          className="sidebar-link"
        >
          <Sprout size={20} />
          <span>Crop Recommendation</span>
        </NavLink>

        <NavLink to="/about" className="sidebar-link">
          <Info size={20} />
          <span>About</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
