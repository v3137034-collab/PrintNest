
import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Products", path: "/products" },
  { label: "Categories", path: "/categories" },
  { label: "Orders", path: "/orders" },
  { label: "Custom Requests", path: "/custom-requests" },
  { label: "Reviews", path: "/reviews" },
  { label: "Content & FAQ", path: "/content" },
  { label: "Store Settings", path: "/settings" },
  { label: "AI Assistant", path: "/ai-assistant" },
];

function Sidebar() {
  return (
    <aside className="admin-sidebar">
      <h2>PrintNest</h2>
      <p className="sidebar-label">ADMIN PANEL</p>

      <nav>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
