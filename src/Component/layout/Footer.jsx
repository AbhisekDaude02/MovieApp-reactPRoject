import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        padding: "3rem 2rem",
      
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
        }}
      >
       
        <div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem", color: "#38bdf8" }}>
            MovieApp
          </h2>
          <p style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>
            MovieApp is your trusted platform for movies, reviews, and entertainment. 
            We bring you the best content with a modern experience.
          </p>
        </div>

        
        <div>
          <h3 style={{ marginBottom: "1rem", fontSize: "1.2rem" }}>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><Link to="/" style={linkStyle}>Home</Link></li>
            <li><Link to="/about" style={linkStyle}>About</Link></li>
            <li><Link to="/movie" style={linkStyle}>Movies</Link></li>
            <li><Link to="/contact" style={linkStyle}>Contact</Link></li>
          </ul>
        </div>

       
        <div>
          <h3 style={{ marginBottom: "1rem", fontSize: "1.2rem" }}>Services</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><a href="#" style={linkStyle}>Streaming</a></li>
            <li><a href="#" style={linkStyle}>Subscriptions</a></li>
            <li><a href="#" style={linkStyle}>Reviews</a></li>
            <li><a href="#" style={linkStyle}>Support</a></li>
          </ul>
        </div>

        
        <div>
          <h3 style={{ marginBottom: "1rem", fontSize: "1.2rem" }}>Follow Us</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><a href="#" style={linkStyle}>Facebook</a></li>
            <li><a href="#" style={linkStyle}>Twitter</a></li>
            <li><a href="#" style={linkStyle}>Instagram</a></li>
            <li><a href="#" style={linkStyle}>LinkedIn</a></li>
          </ul>
        </div>
      </div>

     
      <div
        style={{
          textAlign: "center",
          marginTop: "2rem",
          borderTop: "1px solid #334155",
          paddingTop: "1rem",
          fontSize: "0.9rem",
        }}
      >
        © {new Date().getFullYear()} MovieApp. All rights reserved.
      </div>
    </footer>
  );
};

const linkStyle = {
  textDecoration: "none",
  color: "white",
  fontSize: "0.95rem",
  display: "block",
  marginBottom: "0.5rem",
  transition: "color 0.3s",
};
