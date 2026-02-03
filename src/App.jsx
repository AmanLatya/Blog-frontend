import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/posts");
        setPosts(res.data);
      } catch (err) {
        console.error("Error fetching posts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div style={styles.center}>
        <h2>Loading blogs...</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}># Blog Platform #</h1>

      {posts.length === 0 && (
        <p style={styles.noPost}>No blogs found</p>
      )}

      {posts.map((post) => (
        <div key={post.id} style={styles.card}>
          <h2 style={styles.title}>~{post.title}</h2>
          <p style={styles.content}>//{post.content}</p>
          <div style={styles.footer}>
            <span>-{post.author}</span>
          </div>
        </div>
      ))}

      <p style={styles.footerText}>Frontend is running</p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "0 20px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    backgroundColor: "#fff",
  },
  title: {
    marginBottom: "10px",
    color: "#333",
  },
  content: {
    color: "#555",
    lineHeight: "1.6",
  },
  footer: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#777",
  },
  noPost: {
    textAlign: "center",
    color: "#777",
  },
  footerText: {
    textAlign: "center",
    marginTop: "40px",
    color: "#888",
  },
  center: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

export default App;
