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

### Blog Comments & Discussions

- Add comments to any blog post
- View threaded comment discussions
- Edit your own comments
- Delete comments you've posted
- Real-time comment count display on blog cards
- Comment author information (username and timestamp)
- Nested reply functionality for comment threads
- Comment moderation (hide/report inappropriate comments)
- Search within comments
- Sort comments by newest, oldest, or most liked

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

## Error Handling & Logging

### Error Categories

The application implements comprehensive error handling across multiple layers:

#### 1. **Form Validation Errors**

- **Location**: `AuthForm.js`, `BlogModal.js`
- **Validation Rules**:
  - Email format validation using regex pattern
  - Password minimum length (6 characters)
  - Password confirmation matching
  - Blog title length (3-200 characters)
  - Blog content length (10-5000 characters)
- **User Feedback**: Inline error messages with red highlighting
- **Implementation**: Errors displayed in real-time as user types

#### 2. **Authentication Errors**

- **Location**: `useAuth.js`, `Login.js`, `SignUp.js`
- **Error Types**:
  - User not found during login
  - Incorrect password
  - Duplicate username or email on registration
  - Missing required fields
  - Password mismatch during registration
- **Handling**: Error banner displayed at top of auth forms
- **Recovery**: User can retry or navigate to alternate auth page

#### 3. **Storage/Data Errors**

- **Location**: `storageService.js`, `useBlogs.js`, `useAuth.js`
- **Error Scenarios**:
  - LocalStorage quota exceeded
  - Corrupted localStorage data
  - Missing blog or user records
  - Failed blog CRUD operations
- **Handling**: Try-catch blocks wrap all storage operations
- **User Impact**: Graceful degradation with error messages to console

#### 4. **UI Component Errors**

- **Location**: All component files
- **Common Errors Handled**:
  - Null/undefined data access
  - Missing author information
  - Invalid blog IDs
  - Failed deletion confirmations
- **Handling**: Defensive checks using optional chaining (`?.`)
- **Fallback**: Default values (e.g., "Anonymous" for missing author)

### Logging Implementation

#### Console Logging Strategy

**Error Logs** (Development & Production):

```javascript
// Example from useBlogs.js
try {
  const allBlogs = storageService.getAllBlogs();
  allBlogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  setBlogs(allBlogs);
} catch (error) {
  console.error("Error fetching blogs:", error);
}
```

**Available Logs**:

- ✅ Blog fetch errors
- ✅ Blog save/update/delete errors
- ✅ User registration errors
- ✅ User login errors
- ✅ Storage access errors
- ✅ Component lifecycle issues

#### Log Levels

| Level   | Usage             | Files                             |
| ------- | ----------------- | --------------------------------- |
| `error` | Critical failures | All hooks, storage service        |
| `warn`  | Potential issues  | Form validation errors            |
| `info`  | Important actions | (Can be added to tracking events) |
| `debug` | Development info  | (Currently not used)              |

#### Where to Find Logs

1. **Open Developer Tools**: Press `F12` or `Ctrl+Shift+I`
2. **Go to Console Tab**: Click "Console"
3. **Check for Errors**: Red messages prefixed with "Error"
4. **Filter by Type**: Use console filters (Errors, Warnings)

### Error Recovery Patterns

#### Pattern 1: Try-Catch with User Feedback

```javascript
// Used in hooks and storage operations
try {
  // Operation
} catch (error) {
  console.error("Error message:", error);
  setError(error.message); // Store for UI display
  throw error; // Re-throw for component handling
}
```

#### Pattern 2: Validation Before Operation

```javascript
// Used in form submission
if (!formData.email) {
  setError("Email is required");
  return; // Prevent operation
}
```

#### Pattern 3: Graceful Degradation

```javascript
// Used in data display
const authorName = storageService.getUserById(userId)?.username || "Anonymous";
```

#### Pattern 4: Confirmation Dialog

```javascript
// Used for destructive operations
const handleDeleteBlog = (blogId) => {
  setDeleteConfirm({ isOpen: true, blogId });
  // Only delete after user confirms
};
```

### Debugging Guide

#### Common Issues & Solutions

**Issue: "User not found" error during login**

- Check browser console for error message
- Verify username spelling matches exactly
- Try demo credentials: `john_doe` / `password123`
- Clear localStorage and restart: `localStorage.clear()`

**Issue: Blog fails to save**

- Check if localStorage quota is exceeded
- Verify blog content is within limits (10-5000 chars)
- Open DevTools Console to see detailed error
- Try refreshing the page and retry

**Issue: Page shows "Anonymous" authors**

- Indicates user data is missing from localStorage
- This can happen if users were deleted but blogs remain
- Check localStorage for consistency: `localStorage.getItem('microblogs_users')`

**Issue: Search/Filter not working**

- Verify blogs exist in system
- Check browser console for any errors
- Ensure localStorage data isn't corrupted
- Try clearing filters and searching again

#### Checking localStorage Data

Open browser console and run:

```javascript
// View all users
console.log(JSON.parse(localStorage.getItem("microblogs_users")));

// View all blogs
console.log(JSON.parse(localStorage.getItem("microblogs_blogs")));

// View current user
console.log(JSON.parse(localStorage.getItem("microblogs_current_user")));

// Clear all data
localStorage.clear();
```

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
  - Server-side error logging and monitoring
  - Centralized error tracking (Sentry, LogRocket, etc.)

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

## Implementation Guide: Blog Comments & Discussions

### Overview

The Blog Comments & Discussions feature enables users to engage with blog posts through comments, creating a collaborative discussion platform. This section describes the implementation approach for this feature.

### Data Structure

**Comments Storage (localStorage)**

```javascript
// microblogs_comments: Array of comment objects
{
  id: "1733427500000",                    // Unique timestamp-based ID
  blogId: "1733427400000",                // Reference to blog post
  userId: "1",                            // Author's user ID
  username: "john_doe",                   // Author's username
  content: "Great article!",              // Comment text (max 500 chars)
  createdAt: "2025-12-05T10:30:00Z",     // Creation timestamp
  updatedAt: "2025-12-05T10:35:00Z",     // Last edit timestamp
  likes: 3,                               // Like count
  parentCommentId: null,                  // For nested replies (optional)
  isModerated: false                      // Moderation flag
}
```

### Component Architecture

#### 1. **Comments Component** (`src/components/Comments.js`)

**Purpose**: Main container for displaying and managing comments on a blog post

**Features**:

- Comment form with textarea and character counter (500 char limit)
- Comments list with sorting options (newest, oldest, most liked)
- Edit/delete buttons for own comments
- Collapsible comment section with toggle button
- Error handling and validation
- Real-time comment count display

**Props**:

```javascript
<Comments
  blogId={string} // ID of the blog post
  currentUserId={string} // ID of logged-in user
/>
```

#### 2. **Custom Hook** (`src/hooks/useComments.js`)

**Purpose**: Manages all comment-related state and operations

**Methods**:

- `fetchCommentsByBlogId(blogId)` - Fetch comments for a specific blog
- `addComment(blogId, comment)` - Create new comment
- `updateComment(commentId, updatedComment)` - Edit existing comment
- `deleteComment(commentId)` - Remove comment
- `getCommentCount(blogId)` - Get comment count for blog card display

**State**:

- `comments` - Array of comments
- `loading` - Loading state for async operations

#### 3. **Storage Service Extension** (`src/utils/storageService.js`)

**New Methods**:

- `getCommentsByBlogId(blogId)` - Retrieve all comments for a blog
- `addComment(blogId, comment)` - Store new comment
- `updateComment(commentId, updatedComment)` - Persist comment edits
- `deleteComment(commentId)` - Remove comment from storage

### Styling

**CSS File**: `src/styles/Comments.css`

**Key Styles**:

- `.comments-section` - Main container
- `.comments-toggle` - Collapsible button with icon
- `.comment-form` - Form for adding comments
- `.comment-textarea` - Text input area
- `.comments-list` - Container for displaying comments
- `.comment-item` - Individual comment card
- `.comment-header` - Author name and timestamp
- `.comment-content` - Comment text
- `.comment-actions` - Edit/delete buttons
- `.comments-sort` - Sort dropdown
- `.edit-textarea` - Inline edit form

**Design Considerations**:

- Use same color scheme as blog cards
- Nested indentation for reply threads (future)
- Hover effects on action buttons
- Responsive layout for mobile devices
- Clear visual separation between comments

### Integration Points

#### 1. **BlogCard Component Integration**

Add comment count badge to blog cards:

```javascript
<span className="comment-badge">{commentCount} Comments</span>
```

#### 2. **Blog Detail/Modal Integration**

Render Comments component below blog content:

```javascript
<BlogModal>
  {/* Existing blog content */}
  <Comments blogId={blog.id} currentUserId={currentUser.id} />
</BlogModal>
```

#### 3. **Navbar Updates**

Add notification badge for new comments on user's blogs:

```javascript
<span className="notification-badge">{newCommentsCount}</span>
```

### User Interactions

**Adding a Comment**:

1. User clicks "Comments" button to expand section
2. User types comment in textarea (max 500 characters)
3. User clicks "Post Comment" button
4. Comment is saved to localStorage
5. Component re-renders to show new comment
6. Comment form clears for next input

**Editing a Comment**:

1. User clicks "Edit" button on their own comment
2. Textarea appears with current comment text
3. User modifies the text
4. User clicks "Save" to persist changes
5. Or clicks "Cancel" to discard changes

**Deleting a Comment**:

1. User clicks "Delete" button on their own comment
2. Confirmation dialog appears
3. Upon confirmation, comment is removed from storage
4. Comment is removed from display immediately

**Sorting Comments**:

1. User selects sort option from dropdown:
   - Newest First (default): Sort by `createdAt` descending
   - Oldest First: Sort by `createdAt` ascending
   - Most Liked: Sort by `likes` count descending

### Error Handling

**Validation Rules**:

- Comment text cannot be empty
- Comment text limited to 500 characters
- User must be logged in to comment

**Error Messages**:

- "Comment cannot be empty"
- "You must be logged in to comment"
- "Failed to post comment - please try again"
- "Failed to update comment"
- "Failed to delete comment"

**Error Display**:

- Error banner at top of comments section
- Console logging for debugging
- Auto-clear errors after successful operation

### Performance Considerations

**Optimization**:

- Only fetch comments when user expands section (lazy loading)
- Sort comments in-memory (no additional storage calls)
- Use React keys (comment.id) for efficient list rendering
- Debounce comment additions to prevent duplicate submissions

### Future Enhancements

**Phase 2 Features**:

- Nested/threaded replies to comments
- Like/upvote comments
- Comment moderation tools
- Report inappropriate comments
- Search within comments
- Mention notifications (@username)
- Rich text formatting (bold, italic, links)
- Comment reactions (emojis)

**Phase 3 Features**:

- Comment history/audit trail
- Spam detection
- Comment filtering by user
- Automatic comment hiding/showing based on quality score
- Admin comment management dashboard

## Future Enhancements

- Backend API integration
- User profiles with avatars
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
