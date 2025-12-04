// Custom hook for managing blogs
import { useState, useEffect, useCallback } from "react";
import { storageService } from "../utils/storageService";

export const useBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllBlogs = useCallback(() => {
    setLoading(true);
    try {
      const allBlogs = storageService.getAllBlogs();
      // Sort by newest first
      allBlogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setBlogs(allBlogs);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUserBlogs = useCallback((userId) => {
    setLoading(true);
    try {
      const userBlogs = storageService.getBlogsByUserId(userId);
      userBlogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setBlogs(userBlogs);
    } catch (error) {
      console.error("Error fetching user blogs:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const addBlog = useCallback((blog) => {
    try {
      const newBlog = storageService.addBlog(blog);
      setBlogs((prevBlogs) => [newBlog, ...prevBlogs]);
      return newBlog;
    } catch (error) {
      console.error("Error adding blog:", error);
      throw error;
    }
  }, []);

  const updateBlog = useCallback((id, updatedBlog) => {
    try {
      const updated = storageService.updateBlog(id, updatedBlog);
      setBlogs((prevBlogs) =>
        prevBlogs.map((blog) => (blog.id === id ? updated : blog))
      );
      return updated;
    } catch (error) {
      console.error("Error updating blog:", error);
      throw error;
    }
  }, []);

  const deleteBlog = useCallback((id) => {
    try {
      storageService.deleteBlog(id);
      setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== id));
    } catch (error) {
      console.error("Error deleting blog:", error);
      throw error;
    }
  }, []);

  useEffect(() => {
    fetchAllBlogs();
  }, [fetchAllBlogs]);

  return {
    blogs,
    loading,
    fetchAllBlogs,
    fetchUserBlogs,
    addBlog,
    updateBlog,
    deleteBlog,
  };
};
