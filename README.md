# 🎨 Professional Portfolio Website

A modern, creative, and fully responsive portfolio website designed for LinkedIn and resume showcasing.

## ✨ Features

- **Modern Design**: Clean, minimalist UI with gradient accents and smooth animations
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- **Smooth Animations**: Scroll-triggered fade-ins, typing effect, floating blobs
- **Interactive Elements**: Hover effects, active nav links, hamburger menu
- **Easy Customization**: All placeholder content clearly marked for replacement

## 📂 Structure

```
portfolio/
├── index.html      # Main HTML structure
├── style.css       # All styling and animations
├── script.js       # Interactive functionality
└── README.md       # This file
```

## 🚀 Quick Start

1. **Open `index.html` in a browser** to preview the site
2. **Replace placeholder content** with your real information (see guide below)
3. **Add your photo** or update the placeholder image section
4. **Test responsiveness** by resizing the browser window
5. **Deploy** to GitHub Pages, Netlify, Vercel, or any hosting service

## ✏️ Customization Guide

### 1. Personal Information (Hero Section)
In `index.html`, find and replace:
- `Your Name` → Your actual name
- `City, Country` → Your location
- Update social links (LinkedIn, GitHub, Twitter, Email)

### 2. Professional Titles (Typed Text)
In `script.js`, edit the `roles` array:
```javascript
const roles = [
  'Your Title 1',
  'Your Title 2',
  'Your Title 3',
];
```

### 3. About Section
- Replace the bio paragraphs
- Update statistics (years, projects, clients)
- Add your photo (replace the placeholder div with `<img src="your-photo.jpg">`)
- Link your resume in the download button

### 4. Skills
Update skill tags in each category (Frontend, Backend, Database, Tools)

### 5. Experience
For each job:
- Update job title, company, dates
- Replace achievement bullet points
- Update tech stack tags

### 6. Projects
For each project:
- Add project title and description
- Update tech stack
- Add live demo and GitHub links
- Replace placeholder images with actual screenshots

### 7. Education & Certifications
- Update degree, institution, graduation year
- Add or remove certification cards

### 8. Contact Information
- Update email, LinkedIn, GitHub, location
- Configure form submission (see Form Setup below)

## 📧 Form Setup (Optional)

The contact form currently shows a success animation on submit. To make it functional:

**Option 1: FormSubmit.co (Easiest)**
```html
<form action="https://formsubmit.co/your@email.com" method="POST">
```

**Option 2: Netlify Forms**
Add `netlify` attribute:
```html
<form name="contact" netlify>
```

**Option 3: Backend API**
Update the form submit handler in `script.js` to send data to your API.

## 🎨 Customizing Colors

In `style.css`, modify the CSS variables:
```css
:root {
  --primary: #6c63ff;        /* Main brand color */
  --secondary: #ff6584;      /* Accent color */
  --accent: #43e97b;         /* Success/highlight */
  --bg: #0d0d0d;            /* Background */
}
```

## 🌐 Deployment

### GitHub Pages
1. Push to GitHub
2. Go to Settings → Pages
3. Select main branch → Save

### Netlify
1. Drag and drop folder to netlify.com
2. Done!

### Vercel
```bash
npm i -g vercel
vercel
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Tech Stack

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Inter, Space Grotesk)

## 📄 License

Free to use for personal and commercial projects.

---

**Built with ❤️ for showcasing your best work**
