# Click Fit – Premium Wellness & Fitness Website

Click Fit is a modern, premium fitness website featuring a sophisticated light theme with teal/purple color scheme. Built with a modular architecture for scalability and maintainability.

## ✨ Features

- 🎨 **Modern Light Theme** - Sophisticated teal and purple color palette
- 📱 **Fully Responsive** - Optimized for all devices
- 🎭 **Smooth Animations** - AOS library integration
- 🔄 **Real-time API** - Dynamic data fetching from external API
- 📸 **Image Upload** - Drag & drop functionality with preview
- 🖼️ **Gallery Modal** - View uploaded images in beautiful modal
- ⚡ **Modular Architecture** - Component-based JavaScript structure
- 🎯 **Clean Code** - Separated concerns with organized file structure

## 🎨 Design System

### Color Palette
- **Primary Teal**: `#00d4aa`
- **Primary Cyan**: `#00b8d4`
- **Accent Purple**: `#7c4dff`
- **Accent Pink**: `#ff4081`
- **Background**: `#f8f9fa`

### Typography
- **Display**: Poppins
- **Headings**: Inter
- **Body**: DM Sans

## 🏗️ Project Structure

```
Click-Fit/
├── index.html                  # Main HTML file
├── assets/
│   ├── css/
│   │   ├── variables.css      # Design tokens
│   │   ├── base.css           # Base styles
│   │   ├── components.css     # Reusable components
│   │   ├── sections.css       # Section-specific styles
│   │   └── utilities.css      # Utility classes
│   ├── js/
│   │   ├── config.js          # Configuration
│   │   ├── main.js            # Main orchestrator
│   │   └── components/
│   │       ├── navigation.js  # Navigation logic
│   │       ├── gallery.js     # Gallery functionality
│   │       ├── upload.js      # Upload handling
│   │       └── api.js         # API interactions
│   └── images/                # Image assets
├── server/
│   ├── server.js              # Main server file
│   ├── routes/
│   │   ├── upload.js          # Upload routes
│   │   └── images.js          # Image routes
│   └── middleware/
│       └── multer.js          # Multer configuration
├── uploads/                   # Uploaded images
├── package.json
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to project folder:**
   ```bash
   cd /home/dev-pc/Work/Git2/Click-Fit
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **For development (with auto-reload):**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📡 API Endpoints

### POST /api/upload
Upload image files
- **Max files**: 10
- **Max size**: 5MB per file
- **Formats**: JPG, PNG, GIF, WebP

### GET /api/images
Returns uploaded image URLs in JSON format

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- JavaScript (ES6 Modules)
- Bootstrap 5
- jQuery
- AOS (Animate On Scroll)
- Font Awesome

### Backend
- Node.js
- Express
- Multer (File uploads)
- CORS

## 🎯 Key Features Explained

### Modular CSS Architecture
CSS is split into 5 organized files:
- `variables.css` - Design tokens and CSS custom properties
- `base.css` - Reset and base element styles
- `components.css` - Reusable component styles
- `sections.css` - Section-specific styles
- `utilities.css` - Utility classes and responsive design

### Component-Based JavaScript
JavaScript is organized into modules:
- `Navigation` - Handles scroll behavior and active links
- `Gallery` - Manages gallery modal and image display
- `ImageUpload` - Handles drag-and-drop and file uploads
- `APIService` - Fetches and displays external API data

### Modular Backend
Server code is organized for maintainability:
- Separated routes for different endpoints
- Middleware extracted into separate files
- Clean error handling

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🎨 Design Highlights

- **Glassmorphism** navigation bar
- **Bento grid** layout for classes
- **Gradient borders** on feature cards
- **Soft shadows** throughout
- **Smooth transitions** on all interactions
- **Generous whitespace** for premium feel

## 🔧 Configuration

Edit `assets/js/config.js` to customize:
- API endpoints
- Animation settings
- Upload limits
- Theme colors

## 📝 Notes

- Only the main page is functional
- No database is used
- Images are stored locally in `/uploads`
- ES6 modules are used (requires modern browser)

## 🚀 Future Enhancements

- User authentication
- Database integration
- Member dashboard
- Class booking system
- Payment integration
- Mobile app

## 📄 License

ISC

## 👨‍💻 Version

**v2.0.0** - Complete redesign with light theme and modular architecture

---

*Transform your wellness journey with Click Fit - where sophistication meets fitness.*