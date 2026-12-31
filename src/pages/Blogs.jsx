import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaPlus, FaStar, FaYoutube, FaInstagram, FaFacebook, FaGlobe } from "react-icons/fa";

const Blogs = () => {
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const [blogs, setBlogs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    type: "comment",
    comment_en: "",
    comment_ta: "",
    rating: 5,
    platform: "youtube",
    link: "",
    link_title: "",
    link_title_ta: "",
  });

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(`${API}/blogs`);
      if (res.data.success) setBlogs(res.data.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      type: "comment",
      comment_en: "",
      comment_ta: "",
      rating: 5,
      platform: "youtube",
      link: "",
      link_title: "",
      link_title_ta: "",
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API}/blogs/${editingId}`, form);
      } else {
        await axios.post(`${API}/blogs`, form);
      }
      resetForm();
      fetchBlogs();
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  const handleEdit = (blog) => {
    setForm({
      type: blog.type || "comment",
      comment_en: blog.comment_en || "",
      comment_ta: blog.comment_ta || "",
      rating: blog.rating || 5,
      platform: blog.platform || "youtube",
      link: blog.link || "",
      link_title: blog.link_title || "",
      link_title_ta: blog.link_title_ta || "",
    });
    setEditingId(blog._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this?")) return;
    try {
      await axios.delete(`${API}/blogs/${id}`);
      fetchBlogs();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const platformIcon = (p) => {
    if (p === "youtube") return <FaYoutube style={{ color: "#FF0000" }} />;
    if (p === "instagram") return <FaInstagram style={{ color: "#E1306C" }} />;
    if (p === "facebook") return <FaFacebook style={{ color: "#1877F2" }} />;
    return <FaGlobe style={{ color: "#1E6F5C" }} />;
  };

  return (
    <div className="admin-blogs">
      <div className="admin-blogs-container">
        <div className="admin-blogs-header">
          <h1>Manage Comments & Links</h1>
        </div>

        <form className="admin-blog-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit" : "Add New"}</h2>

          <div className="type-toggle">
            <button
              type="button"
              className={form.type === "comment" ? "active" : ""}
              onClick={() => setForm({ ...form, type: "comment" })}
            >
              Comment
            </button>
            <button
              type="button"
              className={form.type === "link" ? "active" : ""}
              onClick={() => setForm({ ...form, type: "link" })}
            >
              Social Link
            </button>
          </div>

          {form.type === "comment" ? (
            <>
              <div className="form-group">
                <label>Comment (English)</label>
                <textarea name="comment_en" value={form.comment_en} onChange={handleChange} required rows="3" />
              </div>
              <div className="form-group">
                <label>Comment (Tamil)</label>
                <textarea name="comment_ta" value={form.comment_ta} onChange={handleChange} required rows="3" />
              </div>
              <div className="form-group">
                <label>Rating (1-5)</label>
                <input type="number" name="rating" value={form.rating} onChange={handleChange} min="1" max="5" />
              </div>
            </>
          ) : (
            <>
              <div className="form-group">
                <label>Platform</label>
                <select name="platform" value={form.platform} onChange={handleChange}>
                  <option value="youtube">YouTube</option>
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="website">Website</option>
                </select>
              </div>
              <div className="form-group">
                <label>Link URL</label>
                <input name="link" value={form.link} onChange={handleChange} required placeholder="https://..." />
              </div>
              <div className="form-group">
                <label>Title (English)</label>
                <input name="link_title" value={form.link_title} onChange={handleChange} placeholder="Title in English" />
              </div>
              <div className="form-group">
                <label>Title (Tamil)</label>
                <input name="link_title_ta" value={form.link_title_ta} onChange={handleChange} placeholder="தலைப்பு (தமிழ்)" />
              </div>
            </>
          )}

          <div className="form-actions">
            <button type="submit" className="btn-submit">
              <FaPlus /> {editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button type="button" className="btn-cancel" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="admin-blog-list">
          <h2>All Items ({blogs.length})</h2>
          {blogs.length === 0 ? (
            <p className="no-blogs">No items yet.</p>
          ) : (
            <div className="admin-blog-list-scroll">
              {blogs.map((blog) => (
                <div key={blog._id} className="admin-blog-item">
                  <div className="admin-blog-item-content">
                    {blog.type === "link" ? (
                      <>
                        <div className="admin-blog-item-platform">
                          {platformIcon(blog.platform)} {blog.platform}
                        </div>
                        <p className="admin-blog-item-en">{blog.link_title || blog.link}</p>
                        <p className="admin-blog-item-ta">{blog.link_title_ta}</p>
                      </>
                    ) : (
                      <>
                        <p className="admin-blog-item-en">{blog.comment_en}</p>
                        <p className="admin-blog-item-ta">{blog.comment_ta}</p>
                        <div className="admin-blog-item-meta">
                          <span className="admin-blog-rating">
                            {[...Array(blog.rating || 5)].map((_, i) => (
                              <FaStar key={i} />
                            ))}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="admin-blog-item-actions">
                    <button className="btn-edit" onClick={() => handleEdit(blog)}>
                      <FaEdit />
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(blog._id)}>
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .admin-blogs {
          min-height: 100vh;
          background: linear-gradient(135deg, #B5663F 0%, #9A5232 100%);
          padding: 40px 28px;
        }
        .admin-blogs-container { max-width: 1500px; margin: 0 auto; }
        .admin-blogs-header { margin-bottom: 40px; }
        .admin-blogs-header h1 {
          font-family: "Cinzel", serif;
          font-size: clamp(28px, 4vw, 42px);
          color: #fff;
          margin-bottom: 8px;
          text-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }

        .admin-blog-form {
          background: #fff;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 4px 20px rgba(22,36,30,0.08);
          margin-bottom: 40px;
        }
        .admin-blog-form h2 {
          font-family: "Cinzel", serif;
          font-size: 22px;
          color: #16241E;
          margin-bottom: 20px;
        }

        .type-toggle {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
        }
        .type-toggle button {
          padding: 10px 20px;
          border-radius: 10px;
          border: 1px solid #E2DCCF;
          background: #F6F8F2;
          color: #6B7A6E;
          font-family: "Cinzel", serif;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .type-toggle button.active {
          background: linear-gradient(135deg, #B5663F 0%, #9A5232 100%);
          color: #fff;
          border-color: #fff;
        }

        .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
        .form-group label {
          font-family: "Cinzel", serif;
          font-size: 12px;
          font-weight: 600;
          color: #6B7A6E;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .form-group input, .form-group textarea, .form-group select {
          padding: 10px 14px;
          border: 1px solid #E2DCCF;
          border-radius: 10px;
          font-size: 14px;
          background: #F6F8F2;
          color: #16241E;
          font-family: "Inter", sans-serif;
        }
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
          outline: none;
          border-color: #9A5232;
        }
        .form-actions { display: flex; gap: 12px; margin-top: 20px; }
        .btn-submit {
          display: flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #B5663F 0%, #9A5232 100%);
          color: #fff;
          padding: 12px 28px;
          border-radius: 999px;
          font-family: "Cinzel", serif;
          font-weight: 600;
          cursor: pointer;
          border: 1.5px solid #fff;
          transition: all 0.3s ease;
        }
        .btn-submit:hover { background: linear-gradient(135deg, #9A5232 0%, #6B2737 100%); transform: translateY(-2px); }
        .btn-cancel {
          background: transparent;
          color: #6B7A6E;
          border: 1px solid #E2DCCF;
          padding: 12px 28px;
          border-radius: 999px;
          cursor: pointer;
        }

        .admin-blog-list {
          background: #fff;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 4px 20px rgba(22,36,30,0.08);
        }
        .admin-blog-list h2 {
          font-family: "Cinzel", serif;
          font-size: 22px;
          color: #16241E;
          margin-bottom: 20px;
        }
        .no-blogs { text-align: center; color: #6B7A6E; padding: 20px; }

        .admin-blog-list-scroll {
          max-height: 420px;
          overflow-y: auto;
          padding-right: 8px;
        }
        .admin-blog-list-scroll::-webkit-scrollbar { width: 8px; }
        .admin-blog-list-scroll::-webkit-scrollbar-track { background: #F6F8F2; border-radius: 4px; }
        .admin-blog-list-scroll::-webkit-scrollbar-thumb { background: #C9A227; border-radius: 4px; }
        .admin-blog-list-scroll::-webkit-scrollbar-thumb:hover { background: #B5663F; }

        .admin-blog-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          border-bottom: 1px solid #E2DCCF;
          gap: 16px;
        }
        .admin-blog-item:last-child { border-bottom: none; }
        .admin-blog-item-content { flex: 1; }
        .admin-blog-item-platform {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: "Cinzel", serif;
          font-size: 12px;
          text-transform: uppercase;
          color: #6B7A6E;
          margin-bottom: 6px;
        }
        .admin-blog-item-en {
          font-family: "Cinzel", serif;
          font-size: 15px;
          color: #16241E;
          margin-bottom: 4px;
        }
        .admin-blog-item-ta {
          font-size: 14px;
          color: #6B7A6E;
          margin-bottom: 8px;
        }
        .admin-blog-item-meta { display: flex; align-items: center; gap: 12px; }
        .admin-blog-rating { color: #F5D76E; font-size: 13px; display: flex; gap: 2px; }
        .admin-blog-item-actions { display: flex; gap: 8px; }
        .btn-edit, .btn-delete {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          transition: all 0.3s ease;
        }
        .btn-edit { background: #FDF0E8; color: #B5663F; }
        .btn-edit:hover { background: linear-gradient(135deg, #B5663F 0%, #9A5232 100%); color: #fff; }
        .btn-delete { background: #FEF2F2; color: #dc2626; }
        .btn-delete:hover { background: #dc2626; color: #fff; }

        @media (max-width: 600px) {
          .admin-blogs { padding: 20px 14px; }
          .admin-blog-form, .admin-blog-list { padding: 20px; }
          .admin-blog-item { flex-direction: column; align-items: flex-start; }
          .admin-blog-list-scroll { max-height: 360px; }
        }
      `}</style>
    </div>
  );
};

export default Blogs; 