import { NavLink } from "react-router-dom";

export const Home = () => {
  return (
    <div
      style={{
        minHeight: "95vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        background: "linear-gradient(135deg, #1e293b, #0f172a)",
        color: "white",
        padding: "2rem",
      }}
    >
    
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "bold",
          marginBottom: "1rem",
          color: "#38bdf8",
        }}
      >
        Welcome to MovieApp 🎬
      </h1>

      <p
        style={{
          fontSize: "1.2rem",
          maxWidth: "600px",
          lineHeight: "1.6",
          marginBottom: "2rem",
          color: "#e2e8f0",
        }}
      >
        Your ultimate destination for movies, reviews, and entertainment.  
        Explore a wide collection, stay updated, and enjoy a modern experience.
      </p>

      
      <NavLink
        to="/movie"
        style={{
          textDecoration: "none",
          backgroundColor: "#38bdf8",
          color: "#0f172a",
          padding: "0.8rem 2rem",
          borderRadius: "10px",
          fontWeight: "bold",
          fontSize: "1rem",
          transition: "all 0.3s",
        }}
      >
        🎥 Explore Movies
      </NavLink>


      <img
        src="https://cdn-icons-png.flaticon.com/512/3163/3163478.png"
        alt="Cinema"
        style={{
          marginTop: "3rem",
          width: "250px",
          filter: "drop-shadow(0px 4px 12px rgba(0,0,0,0.6))",
        }}
      />
    </div>
  );
};
