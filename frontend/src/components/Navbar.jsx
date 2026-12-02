
import { Leaf, Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Leaf size={28} />
        <span>AgriSmart</span>
      </div>

      <div className="navbar-right">
        <span className="navbar-subtitle">
          Smart Agriculture Advisory
        </span>
        <Bell size={21} />
        <UserCircle size={25} />
      </div>
    </nav>
  );
}

export default Navbar;
