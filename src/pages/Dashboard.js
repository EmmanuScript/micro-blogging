import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiFilter } from "react-icons/fi";
import BlogCard from "../components/BlogCard";
import BlogModal from "../components/BlogModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Loader from "../components/Loader";
import { useBlogs } from "../hooks/useBlogs";
import { storageService } from "../utils/storageService";
import "../styles/Dashboard.css";

const Dashboard = ({ currentUser }) => {
  const navigate = useNavigate();
  const { blogs, loading, fetchUserBlogs, addBlog, updateBlog, deleteBlog } =
    useBlogs();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [filterStatus, setFilterStatus] = useState("all");
  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    blogId: null,
  });

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    fetchUserBlogs(currentUser.id);
  }, [currentUser, navigate]);

  const handleCreateClick = () => {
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
      fetchUserBlogs(currentUser.id);
    } catch (error) {
      console.error("Error saving blog:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setIsModalOpen(true);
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

  const getSortedBlogs = () => {
    let sorted = [...blogs];

    if (sortBy === "newest") {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === "oldest") {
      sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === "title-asc") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    }

    return sorted;
  };

  const sortedBlogs = getSortedBlogs();

  const stats = {
    total: blogs.length,
    thisMonth: blogs.filter((blog) => {
      const blogDate = new Date(blog.createdAt);
      const now = new Date();
      return (
        blogDate.getMonth() === now.getMonth() &&
        blogDate.getFullYear() === now.getFullYear()
      );
    }).length,
    thisWeek: blogs.filter((blog) => {
      const blogDate = new Date(blog.createdAt);
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return blogDate >= weekAgo;
    }).length,
  };

  if (loading) {
    return <Loader message="Loading your blogs..." />;
  }

  if (!currentUser) {
    return null;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>My Dashboard</h1>
          <p>Manage and publish your blogs</p>
        </div>
        <button className="create-btn" onClick={handleCreateClick}>
          <FiPlus /> New Blog
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h4>Total Blogs</h4>
          <p className="stat-value">{stats.total}</p>
        </div>
        <div className="stat-card">
          <h4>This Month</h4>
          <p className="stat-value">{stats.thisMonth}</p>
        </div>
        <div className="stat-card">
          <h4>This Week</h4>
          <p className="stat-value">{stats.thisWeek}</p>
        </div>
      </div>

      <div className="dashboard-controls">
        <div className="filter-controls">
          <FiFilter className="filter-icon" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title-asc">Title (A-Z)</option>
            <option value="title-desc">Title (Z-A)</option>
          </select>
        </div>
      </div>

      {sortedBlogs.length > 0 ? (
        <div className="blogs-grid">
          {sortedBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              author={currentUser}
              onEdit={handleEditBlog}
              onDelete={handleDeleteBlog}
              isOwner={true}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="empty-icon">✍️</p>
          <h3>No blogs yet</h3>
          <p>
            Create your first blog post and start sharing your ideas with the
            world!
          </p>
          <button className="create-btn-secondary" onClick={handleCreateClick}>
            Write Your First Blog
          </button>
        </div>
      )}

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

export default Dashboard;
