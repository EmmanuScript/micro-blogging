// Storage utility for managing blogs and user data
const BLOGS_KEY = "microblogs_blogs";
const USERS_KEY = "microblogs_users";
const CURRENT_USER_KEY = "microblogs_current_user";

export const storageService = {
  // Blog operations
  getAllBlogs: () => {
    try {
      const blogs = localStorage.getItem(BLOGS_KEY);
      return blogs ? JSON.parse(blogs) : [];
    } catch (error) {
      console.error("Error fetching blogs:", error);
      return [];
    }
  },

  getBlogById: (id) => {
    const blogs = storageService.getAllBlogs();
    return blogs.find((blog) => blog.id === id);
  },

  getBlogsByUserId: (userId) => {
    const blogs = storageService.getAllBlogs();
    return blogs.filter((blog) => blog.userId === userId);
  },

  addBlog: (blog) => {
    const blogs = storageService.getAllBlogs();
    const newBlog = {
      ...blog,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    blogs.push(newBlog);
    localStorage.setItem(BLOGS_KEY, JSON.stringify(blogs));
    return newBlog;
  },

  updateBlog: (id, updatedBlog) => {
    const blogs = storageService.getAllBlogs();
    const index = blogs.findIndex((blog) => blog.id === id);
    if (index !== -1) {
      blogs[index] = {
        ...blogs[index],
        ...updatedBlog,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(BLOGS_KEY, JSON.stringify(blogs));
      return blogs[index];
    }
    return null;
  },

  deleteBlog: (id) => {
    const blogs = storageService.getAllBlogs();
    const filteredBlogs = blogs.filter((blog) => blog.id !== id);
    localStorage.setItem(BLOGS_KEY, JSON.stringify(filteredBlogs));
    return true;
  },

  // User operations
  getAllUsers: () => {
    try {
      const users = localStorage.getItem(USERS_KEY);
      return users ? JSON.parse(users) : [];
    } catch (error) {
      console.error("Error fetching users:", error);
      return [];
    }
  },

  getUserByUsername: (username) => {
    const users = storageService.getAllUsers();
    return users.find((user) => user.username === username);
  },

  getUserById: (userId) => {
    const users = storageService.getAllUsers();
    return users.find((user) => user.id === userId);
  },

  registerUser: (username, email, password) => {
    const users = storageService.getAllUsers();

    // Check if user already exists
    if (
      users.some((user) => user.username === username || user.email === email)
    ) {
      throw new Error("User already exists");
    }

    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password, // In a real app, this would be hashed
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return newUser;
  },

  loginUser: (username, password) => {
    const user = storageService.getUserByUsername(username);

    if (!user) {
      throw new Error("User not found");
    }

    if (user.password !== password) {
      throw new Error("Invalid password");
    }

    const userWithoutPassword = { ...user };
    delete userWithoutPassword.password;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
    return userWithoutPassword;
  },

  logoutUser: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: () => {
    try {
      const user = localStorage.getItem(CURRENT_USER_KEY);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error("Error fetching current user:", error);
      return null;
    }
  },

  // Demo data
  initializeDemoData: () => {
    const existingBlogs = localStorage.getItem(BLOGS_KEY);
    if (!existingBlogs) {
      const demoUsers = [
        {
          id: "1",
          username: "john_doe",
          email: "john@example.com",
          password: "password123",
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          username: "jane_smith",
          email: "jane@example.com",
          password: "password123",
          createdAt: new Date().toISOString(),
        },
      ];

      const demoBlogs = [
        {
          id: "101",
          userId: "1",
          title: "Getting Started with React",
          content:
            "React is a powerful JavaScript library for building user interfaces. In this post, I will share my experience learning React and some best practices I have discovered along the way. React makes it easy to create interactive UIs with its component-based architecture.",
          excerpt:
            "React is a powerful JavaScript library for building user interfaces...",
          createdAt: new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000
          ).toISOString(),
          updatedAt: new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000
          ).toISOString(),
        },
        {
          id: "102",
          userId: "2",
          title: "JavaScript Tips and Tricks",
          content:
            "JavaScript is a versatile language with many hidden features. Here are some tips and tricks I have learned over the years that can help improve your code quality and productivity. From destructuring to async/await, these techniques are game-changers.",
          excerpt:
            "JavaScript is a versatile language with many hidden features...",
          createdAt: new Date(
            Date.now() - 1 * 24 * 60 * 60 * 1000
          ).toISOString(),
          updatedAt: new Date(
            Date.now() - 1 * 24 * 60 * 60 * 1000
          ).toISOString(),
        },
        {
          id: "103",
          userId: "1",
          title: "Web Development Best Practices",
          content:
            "Building scalable web applications requires following best practices. This includes writing clean code, using proper naming conventions, implementing security measures, and optimizing performance. Let me share some of my insights on these topics.",
          excerpt:
            "Building scalable web applications requires following best practices...",
          createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          updatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: "104",
          userId: "2",
          title: "CSS Grid vs Flexbox",
          content:
            "Both CSS Grid and Flexbox are powerful layout tools, but they serve different purposes. In this article, I will compare these two technologies and explain when to use each one. Understanding the differences will make you a better CSS developer.",
          excerpt: "Both CSS Grid and Flexbox are powerful layout tools...",
          createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        },
      ];

      localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));
      localStorage.setItem(BLOGS_KEY, JSON.stringify(demoBlogs));
    }
  },
};
