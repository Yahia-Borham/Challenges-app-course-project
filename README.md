# Challenges App

## Project Labeling & Tech Stack
**Career Path:** Frontend  
**Frameworks & Technologies:** React + Vite + Framer Motion

## Installation Guide

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Steps to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/Yahia_borham/Challenges-app-course-project.git
   cd Challenges-app-course-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

### Dependencies
- **React** (19.2.5): UI framework
- **Vite** (4.4.5): Build tool and dev server
- **React Router DOM** (6.15.0): Client-side routing
- **Framer Motion** (12.38.0): Animation library
- **gh-pages** (6.3.0): GitHub Pages deployment

## Project Status
✅ Active - A fully functional challenge management application with smooth animations and responsive UI.

## Project Description
The Challenges App is an interactive web application that allows users to create, manage, and track personal challenges. Users can add new challenges, organize them by status, and monitor their progress through an intuitive interface. The app features smooth animations and a welcoming landing page that introduces users to the platform before directing them to the challenges management section.

## Main Functionality & Structure

### Pages
- **Welcome Page** (`/`): Landing page with scroll animations and call-to-action button to get started
- **Challenges Page** (`/challenges`): Main application where users manage their challenges

### Core Components
- **Header**: Navigation and title component
- **Challenges**: Main challenge list container
- **ChallengeTabs**: Filter challenges by status (Active, Completed, Failed)
- **ChallengeItem**: Individual challenge card with actions
- **NewChallenge**: Modal form to create new challenges
- **Badge**: Status badge component
- **Modal**: Reusable modal component for dialogs

### State Management
- **Context API** (`challenges-context.jsx`): Global state for managing challenges, including add, update, and delete operations

## Technologies, Languages & Key Skills

### Languages
- **JavaScript (ES6+)**: Core language
- **JSX**: React component syntax
- **CSS**: Styling

### Frameworks & Libraries
- **React 19**: Component-based UI framework
- **Vite**: Fast build tool and dev server with HMR
- **React Router**: Client-side routing
- **Framer Motion**: Advanced animation library

### Key Concepts & Skills
- React Hooks (useState, useContext)
- Context API for state management
- Component composition and reusability
- Scroll animations and scroll-driven transforms
- Responsive design
- Modern JavaScript (arrow functions, destructuring, spread operator)
- Client-side routing
- npm package management
