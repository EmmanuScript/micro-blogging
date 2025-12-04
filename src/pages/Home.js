import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import BlogCard from "../components/BlogCard";
import BlogModal from "../components/BlogModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Loader from "../components/Loader";
import { useBlogs } from "../hooks/useBlogs";
import { storageService } from "../utils/storageService";
import "../styles/Home.css";

const Home = ({ currentUser }) => {
  const navigate = useNavigate();
  const { blogs, loading, fetchAllBlogs, addBlog, updateBlog, deleteBlog } =
    useBlogs();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [filterAuthor, setFilterAuthor] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    blogId: null,
  });

  useEffect(() => {
    fetchAllBlogs();
  }, []);

  const handleCreateClick = () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    setEditingBlog(null);
    setIsModalOpen(true);
  };

  const handleSaveBlog = async (formData) => {
    setIsSaving(true);
    try {
      if (editingBlog) {
        updateBlog(editingBlog.id, {
          title: formData.title,
          content: formData.content,
        });
      } else {
        addBlog({
          userId: currentUser.id,
          title: formData.title,
          content: formData.content,
        });
      }
      setIsModalOpen(false);
      setEditingBlog(null);
    } catch (error) {
      console.error("Error saving blog:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditBlog = (blog) => {
    if (blog.userId === currentUser?.id) {
      setEditingBlog(blog);
      setIsModalOpen(true);
    }
  };

  const handleDeleteBlog = (blogId) => {
    setDeleteConfirm({ isOpen: true, blogId });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm.blogId) {
      deleteBlog(deleteConfirm.blogId);
      setDeleteConfirm({ isOpen: false, blogId: null });
    }
  };

  const getFilteredBlogs = () => {
    let filtered = blogs;

    if (filterAuthor !== "all") {
      filtered = filtered.filter((blog) => blog.userId === filterAuthor);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (blog) =>
          blog.title.toLowerCase().includes(term) ||
          blog.content.toLowerCase().includes(term)
      );
    }

    return filtered;
  };

  const filteredBlogs = getFilteredBlogs();

  const getAuthorName = (userId) => {
    const user = storageService.getUserById(userId);
    return user?.username || "Anonymous";
  };

  const getAuthorInfo = (userId) => {
    return storageService.getUserById(userId);
  };

  const uniqueAuthors = [
    ...new Map(blogs.map((blog) => [blog.userId, blog.userId])).values(),
  ];

  if (loading) {
    return <Loader message="Loading blogs..." />;
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <div className="header-content">
          <h1>Welcome to MicroBlog</h1>
          <p>Discover amazing stories and share your thoughts</p>
        </div>
        {currentUser && (
          <button className="create-btn" onClick={handleCreateClick}>
            <FiPlus /> New Blog
          </button>
        )}
      </div>

      <div className="home-content">
        <aside className="sidebar">
          <div className="filter-section">
            <h3>Filters</h3>

            <div className="filter-group">
              <label>Search</label>
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
              <label>Filter by Author</label>
              <select
                value={filterAuthor}
                onChange={(e) => setFilterAuthor(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Authors</option>
                {uniqueAuthors.map((authorId) => (
                  <option key={authorId} value={authorId}>
                    {getAuthorName(authorId)}
                  </option>
                ))}
              </select>
            </div>

            <div className="stats">
              <div className="stat-item">
                <span className="stat-number">{blogs.length}</span>
                <span className="stat-label">Total Blogs</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{uniqueAuthors.length}</span>
                <span className="stat-label">Authors</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="blogs-feed">
          {!currentUser && (
            <div className="welcome-banner">
              <h2>Ready to share your thoughts?</h2>
              <p>Sign in or create an account to start blogging</p>
            </div>
          )}

          {filteredBlogs.length > 0 ? (
            <div className="blogs-list">
              {filteredBlogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  author={getAuthorInfo(blog.userId)}
                  onEdit={handleEditBlog}
                  onDelete={handleDeleteBlog}
                  isOwner={currentUser?.id === blog.userId}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="empty-icon">📭</p>
              <h3>No blogs found</h3>
              <p>
                {searchTerm
                  ? `No blogs matching "${searchTerm}"`
                  : "Start by creating your first blog!"}
              </p>
              {currentUser && !searchTerm && (
                <button
                  className="create-btn-secondary"
                  onClick={handleCreateClick}
                >
                  Create First Blog
                </button>
              )}
            </div>
          )}
        </main>
      </div>

      <BlogModal
        isOpen={isModalOpen}
        blog={editingBlog}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBlog(null);
        }}
        onSave={handleSaveBlog}
        isLoading={isSaving}
      />

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Blog Post"
        message="Are you sure you want to delete this blog post? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, blogId: null })}
        isDangerous={true}
      />
    </div>
  );
};

export default Home;
