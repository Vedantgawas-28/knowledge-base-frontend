import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Articles.css";

function Articles() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("");
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  // Fetch articles
  useEffect(() => {
    axios
      .get("process.env.REACT_APP_API_URL")
      .then(res => setArticles(res.data))
      .catch(() => alert("Failed to load articles"));
  }, []);

  // Search articles
  const handleSearch = async (q) => {
    setQuery(q);

    if (!q.trim()) {
      const res = await axios.get("process.env.REACT_APP_API_URL/api/articles");
      setArticles(res.data);
    } else {
      const res = await axios.get(
        `process.env.REACT_APP_API_URL/api/articles/search/query?q=${q}`
      );
      setArticles(res.data);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="dashboard">

      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <span className="navbar-title">Knowledge Base</span>
          </div>

          <div className="navbar-search">
            <input
              className="search-input"
              placeholder="Search articles..."
              value={query}
              onChange={e => handleSearch(e.target.value)}
            />
          </div>

          <div className="navbar-right">
            <span className={`badge ${role === "ADMIN" ? "badge-admin" : "badge-reader"}`}>
              {role}
            </span>
            <button className="btn btn-nav" onClick={logout}>Logout</button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="main">
        <div className="page-header">
          <div>
            <h1 className="page-title">All Articles</h1>
            <p className="page-subtitle">
              Browse and search internal documentation
            </p>
          </div>

          {role === "ADMIN" && (
            <button
              className="btn btn-primary"
              onClick={() => navigate("/create")}
            >
              + Create Article
            </button>
          )}
        </div>

        {/* Article Grid */}
        {articles.length === 0 ? (
          <div className="empty-state">
            <h3>No articles found</h3>
          </div>
        ) : (
          <div className="article-grid">
            {articles.map(a => (
              <article
                key={a.id}
                className="article-card"
                onClick={() => navigate(`/article/${a.id}`)}
              >
                <h3 className="article-title">{a.title}</h3>
                <p className="article-description">
                  Click to read article
                </p>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Articles;
