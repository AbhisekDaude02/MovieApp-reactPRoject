import React, { useEffect, useState } from "react";

const API_KEY = "AIzaSyD3mH0Y4zPJqjSBn_gDREmZVyOD37-FWr0"; 

export default function MovieApp() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies("official hollywood movie trailers 2024");
  }, []);

  const fetchMovies = async (searchTerm) => {
    let allVideos = [];
    let nextPageToken = "";

    try {
      for (let i = 0; i < 2; i++) {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
            searchTerm
          )}&type=video&videoDefinition=high&order=viewCount&maxResults=50&pageToken=${nextPageToken}&key=${API_KEY}`
        );
        const data = await response.json();
        nextPageToken = data.nextPageToken || "";
        allVideos = [...allVideos, ...data.items];
      }

      const trustedChannels = [
        "Warner Bros. Pictures",
        "Universal Pictures",
        "Paramount Pictures",
        "Sony Pictures Entertainment"
      ];

      const filtered = allVideos.filter((item) =>
        trustedChannels.includes(item.snippet.channelTitle)
      );

      setMovies(filtered.length > 0 ? filtered : allVideos);
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", padding: "20px", color: "white" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>🎬 Movie App</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
        {movies.map((movie) => (
          <div
            key={movie.id.videoId}
            style={{
              background: "#1e293b",
              padding: "15px",
              borderRadius: "10px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%"
            }}
          >
            <div>
              <img
                src={movie.snippet.thumbnails.medium.url}
                alt={movie.snippet.title}
                style={{ width: "100%", borderRadius: "8px" }}
              />
              <h3 style={{ margin: "10px 0" }}>{movie.snippet.title}</h3>
              <p style={{ fontSize: "14px", color: "#cbd5e1" }}>
                Channel: {movie.snippet.channelTitle}
              </p>
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${movie.id.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: "auto" }}
            >
              <button
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#ff0000",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  marginTop: "15px"
                }}
              >
                ▶ Watch Now
              </button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}