import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaPlus, FaStar } from "react-icons/fa";

const Blogs = () => {
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const [blogs, setBlogs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    comment_en: "",
    comment_ta: "",
    rating: 5,
  });

  // ===== Fetch =====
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

  // ===== Change =====
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ===== Submit =====
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API}/blogs/${editingId}`, form);
      } else {
        await axios.post(`${API}/blogs`, form);
      }
      setForm({ comment_en: "", comment_ta: "", rating: 5 });
      setEditingId(null);
      fetchBlogs();
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  // ===== Edit =====
  const handleEdit = (blog) => {
    setForm({
      comment_en: blog.comment_en,
      comment_ta: blog.comment_ta,
      rating: blog.rating,
    });
    setEditingId(blog._id);
  };

  // ===== Delete =====
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await axios.delete(`${API}/blogs/${id}`);
      fetchBlogs();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="admin-blogs">
      <div className="admin-blogs-container">

        {/* Header */}
        <div className="admin-blogs-header">
          <h1>Manage Comments</h1>
          <p>Add, edit, or delete comments (English + Tamil).</p>
        </div>

        {/* Form */}
        <form className="admin-blog-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Comment" : "Add New Comment"}</h2>

          <div className="form-group">
            <label>Comment (English)</label>
            <textarea
              name="comment_en"
              value={form.comment_en}
              onChange={handleChange}
              required
              rows="3"
              placeholder="Comment in English"
            />
          </div>

          <div className="form-group">
            <label>Comment (Tamil)</label>
            <textarea
              name="comment_ta"
              value={form.comment_ta}
              onChange={handleChange}
              required
              rows="3"
              placeholder="கருத்து (தமிழ்)"
            />
          </div>

          <div className="form-group">
            <label>Rating (1-5)</label>
            <input
              type="number"
              name="rating"
              value={form.rating}
              onChange={handleChange}
              min="1"
              max="5"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit">
              <FaPlus /> {editingId ? "Update Comment" : "Add Comment"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn-cancel"
                onClick={() => {
                  setEditingId(null);
                  setForm({ comment_en: "", comment_ta: "", rating: 5 });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* List */}
        <div className="admin-blog-list">
          <h2>All Comments ({blogs.length})</h2>
          {blogs.length === 0 ? (
            <p className="no-blogs">No comments yet. Add your first comment!</p>
          ) : (
            blogs.map((blog) => (
              <div key={blog._id} className="admin-blog-item">
                <div className="admin-blog-item-content">
                  <p className="admin-blog-item-en">{blog.comment_en}</p>
                  <p className="admin-blog-item-ta">{blog.comment_ta}</p>
                  <div className="admin-blog-item-meta">
                    <span className="admin-blog-rating">
                      {[...Array(blog.rating || 5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </span>
                  </div>
                </div>
                <div className="admin-blog-item-actions">
                  <button className="btn-edit" onClick={() => handleEdit(blog)}>
                    <FaEdit />
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(blog._id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>

      <style>{`
        .admin-blogs {
          min-height: 100vh;
          background: linear-gradient(135deg, #B5663F 0%, #9A5232 100%);
          padding: 40px 28px;
        }
        .admin-blogs-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .admin-blogs-header {
          margin-bottom: 40px;
        }
        .admin-blogs-header h1 {
          font-family: "Cinzel", serif;
          font-size: clamp(28px, 4vw, 42px);
          color: #ffffff;
          margin-bottom: 8px;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        .admin-blogs-header p {
          color: rgba(255, 255, 255, 0.85);
          font-size: 15px;
        }

        .admin-blog-form {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 4px 20px rgba(22, 36, 30, 0.08);
          margin-bottom: 40px;
        }
        .admin-blog-form h2 {
          font-family: "Cinzel", serif;
          font-size: 22px;
          color: #16241E;
          margin-bottom: 20px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 16px;
        }
        .form-group label {
          font-family: "Cinzel", serif;
          font-size: 12px;
          font-weight: 600;
          color: #6B7A6E;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .form-group input,
        .form-group textarea {
          padding: 10px 14px;
          border: 1px solid #E2DCCF;
          border-radius: 10px;
          font-size: 14px;
          background: #F6F8F2;
          color: #16241E;
          font-family: "Inter", sans-serif;
          transition: border-color 0.3s ease;
        }
        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #1E6F5C;
        }
        .form-actions {
          display: flex;
          gap: 12px;
          margin-top: 20px;
        }
        .btn-submit {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #1E6F5C;
          color: #fff;
          padding: 12px 28px;
          border-radius: 999px;
          font-family: "Cinzel", serif;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: all 0.3s ease;
        }
        .btn-submit:hover {
          background: #14503F;
          transform: translateY(-2px);
        }
        .btn-cancel {
          background: transparent;
          color: #6B7A6E;
          border: 1px solid #E2DCCF;
          padding: 12px 28px;
          border-radius: 999px;
          cursor: pointer;
        }

        .admin-blog-list {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 4px 20px rgba(22, 36, 30, 0.08);
        }
        .admin-blog-list h2 {
          font-family: "Cinzel", serif;
          font-size: 22px;
          color: #16241E;
          margin-bottom: 20px;
        }
        .no-blogs {
          text-align: center;
          color: #6B7A6E;
          padding: 20px;
        }
        .admin-blog-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          border-bottom: 1px solid #E2DCCF;
          gap: 16px;
        }
        .admin-blog-item:last-child {
          border-bottom: none;
        }
        .admin-blog-item-content {
          flex: 1;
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
        .admin-blog-item-meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .admin-blog-rating {
          color: #F5D76E;
          font-size: 13px;
          display: flex;
          gap: 2px;
        }
        .admin-blog-item-actions {
          display: flex;
          gap: 8px;
        }
        .btn-edit,
        .btn-delete {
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
        .btn-edit {
          background: #E8F0EC;
          color: #1E6F5C;
        }
        .btn-edit:hover {
          background: #1E6F5C;
          color: #fff;
        }
        .btn-delete {
          background: #FEF2F2;
          color: #dc2626;
        }
        .btn-delete:hover {
          background: #dc2626;
          color: #fff;
        }

        @media (max-width: 600px) {
          .admin-blogs {
            padding: 20px 14px;
          }
          .admin-blog-form,
          .admin-blog-list {
            padding: 20px;
          }
          .admin-blog-item {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default Blogs;