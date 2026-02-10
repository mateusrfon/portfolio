import styles from "./styles.module.css";
import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <NavLink
        className={({ isActive }) =>
          isActive ? `${styles.navbutton} ${styles.active}` : styles.navbutton
        }
        to="/"
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? `${styles.navbutton} ${styles.active}` : styles.navbutton
        }
        to="/about"
      >
        About
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? `${styles.navbutton} ${styles.active}` : styles.navbutton
        }
        to="/contact"
      >
        Contact
      </NavLink>
    </nav>
  );
}
