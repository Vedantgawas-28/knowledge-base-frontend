import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ArticleView.css";

function ArticleView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [versions, setVersions] = useState([]);
  const [showVersions, setShowVersions] = useState(false);

  const role = localStorage.getItem("role");

  // Fetch article
  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/api/articles/${id}`)
      .then(res => setArticle(res.data))
      .catch(() => alert("Failed to load article"));
  }, [id]);

  // Fetch version history (admin only)
  useEffect(() => {
    if (role === "ADMIN") {
      axios
        .get(`${process.env.REACT_APP_API_URL}/api/articles/${id}/versions`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => setVersions(res.data))
        .catch(() => {});
    }
  }, [id, role]);

  // DELETE HANDLER
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/api/articles/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      navigate("/");
    } catch {
      alert("Failed to delete article");
    }
  };

  if (!article) {
    return <p className="article-loading">Loading...</p>;
  }

  return (
    <div className="article-page">
      {/* Top bar */}
      <header className="article-navbar">
        <h2 className="logo" onClick={() => navigate("/")}>
          Knowledge Base
        </h2>

        <div className="nav-actions">
          {role === "ADMIN" && (
            <>
              <button
                className="btn-outline"
                onClick={() => navigate(`/article/${id}/edit`)}
              >
                Edit
              </button>

              <button
                className="btn-danger"
                onClick={handleDelete}
              >
                Delete
              </button>

              <button
                className="btn-outline"
                onClick={() => setShowVersions(!showVersions)}
              >
                {showVersions ? "Hide History" : "View History"}
              </button>
            </>
          )}

          <button
            className="btn-outline"
            onClick={() => navigate("/")}
          >
            Back
          </button>
        </div>
      </header>

      {/* Article content */}
      <main className="article-container">
        <h1 className="article-title">{article.title}</h1>

        <p className="article-meta">
          Published on{" "}
          {new Date(article.created_at).toLocaleDateString()}
        </p>

        <div className="article-body">
          {article.body}
        </div>

        {/* VERSION HISTORY */}
        {showVersions && (
          <div className="version-history">
            <h3>Version History</h3>

            {versions.length === 0 ? (
              <p className="muted">No previous versions available.</p>
            ) : (
              versions.map(version => (
                <div key={version.id} className="version-card">
                  <p className="version-date">
                    {new Date(version.created_at).toLocaleString()}
                  </p>
                  <p className="version-body">
                    {version.body.substring(0, 200)}...
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default ArticleView;
