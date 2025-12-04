// Custom hook for managing authentication
import { useState, useCallback } from "react";
import { storageService } from "../utils/storageService";

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(() => {
    return storageService.getCurrentUser();
  });
  const [error, setError] = useState(null);

  const register = useCallback((username, email, password, confirmPassword) => {
    setError(null);
    try {
      if (!username || !email || !password || !confirmPassword) {
        throw new Error("All fields are required");
      }

      if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error("Invalid email format");
      }

      const user = storageService.registerUser(username, email, password);
      setCurrentUser(user);
      return user;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const login = useCallback((username, password) => {
    setError(null);
    try {
      if (!username || !password) {
        throw new Error("Username and password are required");
      }

      const user = storageService.loginUser(username, password);
      setCurrentUser(user);
      return user;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    storageService.logoutUser();
    setCurrentUser(null);
    setError(null);
  }, []);

  return {
    currentUser,
    error,
    register,
    login,
    logout,
    isAuthenticated: !!currentUser,
  };
};
