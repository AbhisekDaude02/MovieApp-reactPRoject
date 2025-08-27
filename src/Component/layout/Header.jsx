import { NavLink } from "react-router-dom";
//! Instead of Link we can simply use the <NavLink>Home</NavLink>

export const Header = () => {
 
  const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: isActive ? "#38bdf8" : "white",
    fontSize: "1rem",
    fontWeight: isActive ? "bold" : "normal",
    borderBottom: isActive ? "2px solid #38bdf8" : "none",
    paddingBottom: "2px",
    transition: "all 0.3s",
  });

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#1e293b",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      
      <div style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#38bdf8" }}>
        MOVIEAPP
      </div>

      
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <NavLink to="/" style={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/about"  style={linkStyle}>
          About
        </NavLink>
        <NavLink to="/movie" style={linkStyle}>
          Movie
        </NavLink>
        <NavLink to="/contact" style={linkStyle}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
};
