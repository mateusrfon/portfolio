import "./style.css";
import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="navbutton" to="/">
        Home
      </NavLink>
      <NavLink className="navbutton" to="/about">
        About
      </NavLink>
      <NavLink className="navbutton" to="/contact">
        Contact
      </NavLink>
      <NavLink className="navbutton" to="/error">
        Error
      </NavLink>
    </nav>
  );
}
