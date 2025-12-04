import React from "react";
import {
  FiHeart,
  FiMessageCircle,
  FiShare2,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import "../styles/BlogCard.css";

const BlogCard = ({ blog, author, onEdit, onDelete, isOwner }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString();
  };

  return (
    <div className="blog-card">
      <div className="blog-header">
        <div className="author-info">
          <div className="author-avatar">
            {author?.username?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="author-details">
            <h4>{author?.username || "Anonymous"}</h4>
            <span className="post-date">{formatDate(blog.createdAt)}</span>
          </div>
        </div>
        {isOwner && (
          <div className="blog-actions">
            <button
              className="action-btn edit-btn"
              onClick={() => onEdit(blog)}
              title="Edit blog"
            >
              <FiEdit2 />
            </button>
            <button
              className="action-btn delete-btn"
              onClick={() => onDelete(blog.id)}
              title="Delete blog"
            >
              <FiTrash2 />
            </button>
          </div>
        )}
      </div>

      <div className="blog-content">
        <h3 className="blog-title">{blog.title}</h3>
        <p className="blog-excerpt">{blog.content}</p>
      </div>

      <div className="blog-footer">
        <div className="blog-stats">
          <button className="stat-btn">
            <FiHeart /> Like
          </button>
          <button className="stat-btn">
            <FiMessageCircle /> Comment
          </button>
          <button className="stat-btn">
            <FiShare2 /> Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
