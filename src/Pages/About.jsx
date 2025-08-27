export const About = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "white",
        padding: "3rem 2rem",
        textAlign: "center",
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
        About Us 💡
      </h1>

      <p
        style={{
          maxWidth: "700px",
          fontSize: "1.1rem",
          lineHeight: "1.6",
          color: "#e2e8f0",
          marginBottom: "3rem",
        }}
      >
        At <span style={{ color: "#38bdf8", fontWeight: "bold" }}>MovieApp</span>,
        we are passionate about movies and entertainment.  
        Our mission is to create a platform where movie lovers can discover,
        explore, and enjoy content in a modern and interactive way.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem",
          maxWidth: "1000px",
          width: "100%",
        }}
      >
      
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.4)",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Mission"
            style={{ width: "60px", marginBottom: "1rem" }}
          />
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", color: "#38bdf8" }}>
            Our Mission
          </h2>
          <p style={{ fontSize: "0.95rem", color: "#cbd5e1", lineHeight: "1.5" }}>
            To bring the best of cinema and entertainment at your fingertips,
            making it easier for everyone to explore and connect with stories.
          </p>
        </div>

      
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.4)",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/1040/1040230.png"
            alt="Vision"
            style={{ width: "60px", marginBottom: "1rem" }}
          />
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", color: "#38bdf8" }}>
            Our Vision
          </h2>
          <p style={{ fontSize: "0.95rem", color: "#cbd5e1", lineHeight: "1.5" }}>
            To become the go-to hub for movie lovers worldwide, where passion
            for cinema meets innovation and technology.
          </p>
        </div>

      
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.4)",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
            alt="Team"
            style={{ width: "60px", marginBottom: "1rem" }}
          />
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", color: "#38bdf8" }}>
            Our Team
          </h2>
          <p style={{ fontSize: "0.95rem", color: "#cbd5e1", lineHeight: "1.5" }}>
            A passionate group of developers, designers, and storytellers who
            believe in the power of movies to inspire and connect people.
          </p>
        </div>
      </div>
    </div>
  );
};
