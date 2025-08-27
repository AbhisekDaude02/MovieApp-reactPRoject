import { useRouteError,  useNavigate } from "react-router-dom";

export const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();
  console.error(error);

  // ✅ Determine error message based on status
  let title = "Unexpected Error";
  let message = "Sorry, something went wrong.";
  let image = "https://cdn-icons-png.flaticon.com/512/564/564619.png"; // default error icon

  if (error?.status === 404) {
    title = "Page Not Found (404)";
    message = "Oops! The page you are looking for does not exist.";
    image = "https://cdn-icons-png.flaticon.com/512/2748/2748558.png"; // 404 icon
  } else if (error?.status === 500) {
    title = "Server Error (500)";
    message = "Something broke on our side. Please try again later.";
    image = "https://cdn-icons-png.flaticon.com/512/5038/5038590.png"; // 500 icon
  } else if (error?.status === 401) {
    title = "Unauthorized (401)";
    message = "You are not authorized to view this page.";
    image = "https://cdn-icons-png.flaticon.com/512/2889/2889676.png"; // lock icon
  }

  const handlegoback =()=>{
    navigate(-1);
  }
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "2rem",
      }}
    >
  
      <img
        src={image}
        alt="error"
        style={{ width: "150px", marginBottom: "1.5rem" }}
      />

   
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#38bdf8" }}>
        {title}
      </h1>

      {/* Message */}
      <p style={{ fontSize: "1rem", marginBottom: "2rem", maxWidth: "500px" }}>
        {message}
      </p>

      {/* Back Home Button */}
      {/* <Link
        to="/"
        style={{
          textDecoration: "none",
          backgroundColor: "#38bdf8",
          color: "#0f172a",
          padding: "0.7rem 1.5rem",
          borderRadius: "8px",
          fontWeight: "bold",
          transition: "all 0.3s",
        }}
      >
        ⬅ Back to Home
      </Link> */}
      <button
        style={{
          textDecoration: "none",
          backgroundColor: "#38bdf8",
          color: "#0f172a",
          padding: "0.7rem 1.5rem",
          borderRadius: "8px",
          fontWeight: "bold",
          transition: "all 0.3s",
        }}
        onClick={handlegoback}
      >
        ⬅ Go Back
      </button>
    </div>
  );
};
