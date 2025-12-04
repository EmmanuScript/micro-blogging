# MicroBlog - Frontend Blogging Application

A modern, fully-featured micro-blogging application built with React. Create, read, update, and delete blog posts with a beautiful user interface. All data is stored locally in the browser using localStorage.

## Features

### Authentication

- User registration with email validation
- User login with session management
- Secure password management
- Demo credentials for testing
- Session persistence using localStorage

### Blog Management

- **Create**: Write and publish new blog posts
- **Read**: Browse all blogs from the community
- **Update**: Edit your own published blogs
- **Delete**: Remove your blog posts
- Real-time synchronization across the app

### User Dashboard

- View all your published blogs
- Statistics about your blog activity (total blogs, this month, this week)
- Sort blogs by newest, oldest, or title
- Quick edit and delete options
- Blog creation directly from dashboard

### Home Feed

- View all community blogs
- Search functionality
- Filter by author
- Community statistics
- Real-time blog updates
- Beautiful blog card layout

### Blog Bookmarking & Favorites

- Bookmark blog posts to save them for later
- View all bookmarked blogs in a dedicated "Saved" section
- Quick bookmark toggle from blog cards
- Visual indicator showing which blogs are bookmarked
- Bookmark count display on blog cards
- Export bookmarked blogs as a list
- Share bookmarks with other users via shareable links

### UI/UX

- Responsive design (mobile, tablet, desktop)
- Dark-friendly color scheme
- Smooth animations and transitions
- Loading states
- Error handling and validation
- Intuitive navigation

## Tech Stack

- **Frontend**: React 18.2.0
- **Routing**: React Router DOM 6.20.0
- **Icons**: React Icons 4.12.0
- **Storage**: Browser LocalStorage API
- **Styling**: Custom CSS with CSS Grid/Flexbox

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── AuthForm.js     # Login/Signup form component
│   ├── BlogCard.js     # Individual blog post card
│   ├── BlogModal.js    # Create/Edit blog modal
│   ├── Loader.js       # Loading spinner component
│   └── Navbar.js       # Navigation bar component
├── pages/              # Page components
│   ├── Home.js         # Home feed page
│   ├── Login.js        # Login page
│   ├── SignUp.js       # Sign up page
│   └── Dashboard.js    # User dashboard
├── hooks/              # Custom React hooks
│   ├── useAuth.js      # Authentication hook
│   └── useBlogs.js     # Blog management hook
├── utils/              # Utility functions
│   └── storageService.js  # LocalStorage operations
├── styles/             # CSS files
│   ├── index.css       # Global styles
│   ├── Navbar.css      # Navbar styles
│   ├── BlogCard.css    # Blog card styles
│   ├── BlogModal.css   # Modal styles
│   ├── Auth.css        # Auth form styles
│   ├── Home.css        # Home page styles
│   ├── Dashboard.css   # Dashboard styles
│   └── Loader.css      # Loader styles
├── App.js              # Main app component
└── index.js            # React root entry point
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to the project directory**

   ```bash
   cd micro-blogging
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open in browser**
   The app will automatically open at `http://localhost:3000`

## Usage

### Getting Started

1. Visit the home page to see all community blogs
2. Click "Sign Up" to create a new account or use demo credentials:
   - Username: `john_doe`
   - Password: `password123`

### Creating a Blog

1. Click "New Blog" button (appears after login)
2. Enter blog title and content
3. Click "Publish Blog"

### Managing Blogs

1. Go to "My Blogs" (Dashboard) to see all your posts
2. Use sort options to organize your blogs
3. Click the edit icon to update a blog
4. Click the delete icon to remove a blog

### Discovering Content

1. Use the search bar to find blogs by title or content
2. Filter by author to see posts from specific users
3. Check community statistics in the sidebar

## Data Storage

All data is stored in the browser's localStorage:

- `microblogs_users`: User account information
- `microblogs_blogs`: All blog posts
- `microblogs_current_user`: Currently logged-in user session

**Note**: Data persists across browser sessions but is specific to each browser/device.

## Security Notes

⚠️ **Frontend-only Application**

- This is a demonstration/frontend-only application
- Passwords are stored in plain text in localStorage (not secure)
- For production use, implement:
  - Backend server with proper authentication
  - Password hashing and salting
  - JWT tokens
  - HTTPS encryption
  - Database storage

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Features Breakdown

### Lines of Code

- **Total LOC**: ~2500+ lines
  - Components: ~800 LOC
  - Pages: ~600 LOC
  - Styles: ~900 LOC
  - Hooks & Utils: ~200 LOC

### Code Quality

- Modular component architecture
- Custom hooks for reusable logic
- Proper error handling
- Form validation
- Responsive design
- Accessibility considerations

## Future Enhancements

- Backend API integration
- User profiles with avatars
- Comments and replies
- Like/favorite functionality
- Blog categories and tags
- Dark mode toggle
- Social sharing features
- Advanced search and filtering
- Database persistence
- User notifications

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Blogging!** ✍️📝
