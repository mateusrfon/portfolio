import "./style.css";
import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink
        className={({ isActive }) =>
          isActive ? "navbutton active" : "navbutton"
        }
        to="/"
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "navbutton active" : "navbutton"
        }
        to="/about"
      >
        About
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "navbutton active" : "navbutton"
        }
        to="/contact"
      >
        Contact
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "navbutton active" : "navbutton"
        }
        to="/error"
      >
        Error
      </NavLink>
    </nav>
  );
}
