import { NavLink } from "react-router-dom";

export const Contact = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "white",
        padding: "3rem 2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
    
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "bold",
          marginBottom: "1rem",
          color: "#38bdf8",
        }}
      >
        Contact Us 📩
      </h1>

      <p
        style={{
          maxWidth: "700px",
          fontSize: "1.1rem",
          lineHeight: "1.6",
          color: "#e2e8f0",
          marginBottom: "3rem",
          textAlign: "center",
        }}
      >
        Got questions, feedback, or just want to say hello?  
        We’d love to hear from you! Fill out the form below or reach us directly.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2rem",
          width: "100%",
          maxWidth: "1000px",
        }}
      >
        
        <form
          style={{
            backgroundColor: "#1e293b",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.4)",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Your Email"
            style={inputStyle}
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            style={{ ...inputStyle, resize: "none" }}
          ></textarea>
          <button
            type="submit"
            style={{
              backgroundColor: "#38bdf8",
              color: "#0f172a",
              padding: "0.8rem",
              borderRadius: "8px",
              fontWeight: "bold",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
          >
            Send Message 
          </button>
        </form>

      
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.4)",
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              marginBottom: "1rem",
              color: "#38bdf8",
            }}
          >
            Get in Touch
          </h2>
          <p style={infoStyle}>📍 Address: Mahendranagar, Nepal</p>
          <p style={infoStyle}>📞 Phone: +977 9742410954</p>
          <p style={infoStyle}>✉️ Email: abhisekdaude@gmail.com</p>

         
          <div style={{ marginTop: "1.5rem" }}>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem", color: "#38bdf8" }}>
              Follow Us:
            </h3>
            <p style={{ display: "flex", gap: "1rem", justifyContent: "flex-start", flexWrap: "wrap" }}>
              <NavLink
                to="https://www.facebook.com/share/19SyGD8boJ/"
                target="_blank"
                style={socialLinkStyle}
                onMouseOver={e => e.target.style.color = "#0ea5e9"}
                onMouseOut={e => e.target.style.color = "#38bdf8"}
              >
                Facebook
              </NavLink>
              |
              <NavLink
                to="https://www.linkedin.com/in/abhisek-daude-2a83a0331"
                target="_blank"
                style={socialLinkStyle}
                onMouseOver={e => e.target.style.color = "#0ea5e9"}
                onMouseOut={e => e.target.style.color = "#38bdf8"}
              >
                LinkedIn
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


const inputStyle = {
  padding: "0.8rem",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  fontSize: "1rem",
};


const infoStyle = {
  fontSize: "1rem",
  marginBottom: "0.8rem",
  color: "#cbd5e1",
};


const socialLinkStyle = {
  color: "#38bdf8",
  textDecoration: "none",
  fontWeight: "bold",
  transition: "color 0.3s",
};
