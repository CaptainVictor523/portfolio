# Blockchain & AI Developer Portfolio

A modern, responsive portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Modern Design**: Clean, bright design with blockchain and AI-inspired animations 
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- ✨ **Smooth Animations**: Powered by Framer Motion for engaging user experience
- 🚀 **Fast Performance**: Built with Vite for optimal build times and hot module replacement
- 🎯 **Component-Based**: Reusable UI components for maintainability

## Sections

1. **Home**: Dynamic animated background with network nodes and particles
2. **About Me**: Professional bio, experience, and interests
3. **Skills**: Visual proficiency charts for blockchain, frontend, backend, and AI/ML skills
4. **Projects**: Grid layout showcasing projects with individual detail pages
5. **Certifications**: Professional certifications display
6. **Contact**: Contact form for visitor inquiries

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router DOM** - Client-side routing

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProjectCard.jsx
│   └── AnimatedBackground.jsx
├── sections/         # Page sections
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Certifications.jsx
│   └── Contact.jsx
├── pages/           # Full page components
│   └── ProjectDetail.jsx
├── data/            # Data files
│   ├── projects.js
│   ├── skills.js
│   └── certifications.js
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## Customization

### Update Personal Information

1. **About Section**: Edit `src/sections/About.jsx` to update your bio and experience
2. **Skills**: Modify `src/data/skills.js` to add or update your skills
3. **Projects**: Update `src/data/projects.js` with your projects
4. **Certifications**: Edit `src/data/certifications.js` with your certifications
5. **Contact Form**: The form in `src/sections/Contact.jsx` currently logs to console. Integrate with your backend/email service.

### Styling

The project uses Tailwind CSS. Customize colors and styles in:
- `tailwind.config.js` - Theme configuration
- `src/index.css` - Global styles and custom utilities

### Animations

Framer Motion animations can be customized in individual components. Check the Framer Motion documentation for advanced animation options.

## License

MIT
