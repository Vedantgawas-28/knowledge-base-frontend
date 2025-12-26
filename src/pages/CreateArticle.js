import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CreateArticle.css";

function CreateArticle() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch categories
  useEffect(() => {
    axios
      .get("process.env.REACT_APP_API_URL/api/categories")
      .then((res) => setCategories(res.data))
      .catch(() => alert("Failed to load categories"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "process.env.REACT_APP_API_URL/api/articles",
        {
          title,
          body,
          category_id: categoryId,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      navigate("/");
    } catch {
      alert("Failed to create article");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="create-page">
        {/* Top Bar */}
        <header className="create-navbar">
          <h2 className="logo" onClick={() => navigate("/")}>
            Knowledge Base
          </h2>

          <button className="btn-outline" onClick={() => navigate("/")}>
            Back
          </button>
        </header>

        {/* Form Card */}
        <main className="create-container">
          <h1 className="create-title">Create New Article</h1>
          <p className="create-subtitle">
            Add a new article to the knowledge base
          </p>

          <form className="create-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                placeholder="Enter article title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Article Content</label>
              <textarea
                rows="10"
                placeholder="Write your article content here..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => navigate("/")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn-primary"
                disabled={loading}
              >
                {loading ? "Publishing..." : "Publish Article"}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default CreateArticle;
