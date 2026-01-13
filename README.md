# Video Editor Portfolio

A modern, cinematic portfolio website built for video editors and visual storytellers. Features smooth animations, responsive design, and a dark, professional aesthetic.

## 🚀 Features

- **Hero Section** - Eye-catching landing page with animated gradient background
- **Showreel** - Embedded video player for your best work
- **Projects Gallery** - Grid layout with video cards and modal preview
- **Experience Timeline** - Professional work history display
- **Skills & Tools** - Categorized skillset showcase
- **Testimonials** - Client reviews and social proof
- **Contact Form** - Get in touch section with social links
- **Responsive Design** - Mobile-first approach, works on all devices
- **Smooth Animations** - Powered by Framer Motion
- **Dark Theme** - Professional cinematic aesthetic

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **JavaScript** - No TypeScript dependencies

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization Guide

### 1. Personal Information

Edit the following files to add your content:

**Hero Section** (`src/components/Hero.jsx`)
```jsx
<h1>Here Goes Name</h1>  // Replace with your name
<p>Video Editor & Visual Storyteller</p>  // Your title
```

**Navbar** (`src/components/Navbar.jsx`)
```jsx
<div className="text-2xl font-bold">Portfolio</div>  // Your logo/name
```

### 2. Projects

Edit `src/data/videos.js` to add your video projects:

```javascript
export const videos = [
  {
    id: 1,
    title: "Your Project Title",
    platform: "YouTube", // or "Reels", "Ads"
    description: "Project description",
    thumbnail: "https://your-image-url.com/image.jpg",
    videoUrl: "https://youtube.com/embed/YOUR_VIDEO_ID"
  }
];
```

### 3. Skills

Edit `src/data/skills.js` to customize your skills:

```javascript
export const skills = [
  {
    category: "Your Category",
    items: ["Skill 1", "Skill 2", "Skill 3"]
  }
];
```

### 4. Experience

Edit `src/components/Experience.jsx` - update the `experiences` array with your work history.

### 5. Contact Information

Edit `src/components/Contact.jsx`:
- Update email address
- Update location
- Update social media links

### 6. Colors

The theme uses custom dark colors defined in `tailwind.config.js`:

```javascript
colors: {
  dark: {
    900: '#0a0a0a',
    800: '#121212',
    700: '#1a1a1a',
  }
}
```

You can customize these values to match your brand.

## 📱 Sections Overview

1. **Navbar** - Fixed navigation with smooth scroll
2. **Hero** - Full-screen introduction with CTAs
3. **Showreel** - Main video showcase
4. **Projects** - Portfolio grid with modal viewer
5. **Experience** - Timeline of work history
6. **Skills** - Categorized skills display
7. **Testimonials** - Client reviews
8. **Contact** - Form and social links
9. **Footer** - Simple footer with links

## 🌐 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload the 'dist' folder to Netlify
```

### GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## 📝 To-Do

- [ ] Replace placeholder content with your actual information
- [ ] Update video thumbnails and URLs
- [ ] Add your social media links
- [ ] Customize color scheme if desired
- [ ] Add Google Analytics (optional)
- [ ] Configure contact form backend (optional)

## 🎬 Tips for Video Editors

1. **Host videos on YouTube/Vimeo** for better performance
2. **Use high-quality thumbnails** (1280x720 or higher)
3. **Keep video descriptions concise** (2-3 lines max)
4. **Update your showreel regularly** (at least every 6 months)
5. **Add real testimonials** from clients you've worked with
6. **Include diverse projects** to showcase versatility

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For questions or issues, please open an issue on GitHub.

---

**Built with ❤️ for video editors and visual storytellers**
