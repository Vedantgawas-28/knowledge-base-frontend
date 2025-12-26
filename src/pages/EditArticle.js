import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./CreateArticle.css"; // reuse same UI

function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  // Load article data
  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/api/articles/${id}`)
      .then(res => {
        setTitle(res.data.title);
        setBody(res.data.body);
      })
      .catch(() => alert("Failed to load article"));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/articles/${id}`,
        { title, body },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      navigate(`/article/${id}`);
    } catch {
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <header className="create-navbar">
        <h2 className="logo" onClick={() => navigate("/")}>
          Knowledge Base
        </h2>

        <button className="btn-outline" onClick={() => navigate(-1)}>
          Back
        </button>
      </header>

      <main className="create-container">
        <h1 className="create-title">Edit Article</h1>

        <form className="create-form" onSubmit={handleUpdate}>
          <div className="form-group">
            <label>Title</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea
              rows="10"
              value={body}
              onChange={e => setBody(e.target.value)}
              required
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-outline"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default EditArticle;
