# 🌍 Country, State & City Manager - React Application

A modern, fully-featured web application built with React and Vite for managing countries, states, and cities worldwide. 

## ✨ Overview

This application provides a comprehensive global database with **50+ countries**, **300+ states/regions**, and **1000+ cities**. Users can add, edit, and delete geographical hierarchical data with ease.

## 🎯 Key Features

- ✅ **Global Database**: 50+ countries with 300+ states and 1000+ cities
- ✅ **CRUD Operations**: Full Create, Read, Update, Delete support
- ✅ **Hierarchical Structure**: Countries → States → Cities
- ✅ **Cascade Deletion**: Deleting parent automatically removes children
- ✅ **Multi-page Navigation**: Home, Manager, About, Help, Contact
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile

## 🛠️ Tech Stack

- React 18 • Vite 5 • JavaScript ES6+ • CSS3 • Node.js

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173 in your browser.

## 🚀 Available Scripts

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

## 📁 Project Structure

```
src/
├── pages/
│   ├── Landing.jsx    # Home page
│   ├── About.jsx      # About page
│   ├── Help.jsx       # FAQ & Help
│   └── Contact.jsx    # Contact form
├── App.jsx            # Main component
├── CountryList.jsx    # Countries component
├── StateList.jsx      # States component
├── CityList.jsx       # Cities component
├── main.jsx          # Entry point
└── worldData.jsx     # Global data
```

## 🌐 Supported Regions

50+ countries across all continents: India, USA, UK, Germany, France, Japan, China, Brazil, Australia, Canada, and more!

## 💡 How to Use

1. **Navigate** to the Manager tab
2. **Add Country**: Click "+ Add Country"
3. **Add State**: Click "Add State" under a country
4. **Add City**: Click "Add City" under a state
5. **Edit/Delete**: Use Edit/Delete buttons (with confirmation)

## 🔒 Important Notes

- Data is stored in memory (clears on page reload)
- No backend or API
- No authentication required
- Cascade operations: deleting parent removes children

## 🌐 Deployment

Build and deploy the `dist/` folder to:
- Vercel
- Netlify
- GitHub Pages
- Surge.sh
- Any static host

## 📚 Learning Topics Covered

React hooks • Component composition • State management • Conditional rendering • Event handling • CSS Grid/Flexbox • Responsive design

## 📧 Support

Use the Contact page in the app or check the Help page for FAQs.

---

**Made with ❤️ using React & Vite** | Happy exploring! 🌍

