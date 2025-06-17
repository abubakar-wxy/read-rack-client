# 📚 Read Rac

**Live Site:** [https://read-rac.web.app/](https://read-rac.web.app/)

## 🚀 Project Purpose

**Read Rac** is a full-featured virtual bookshelf web application that allows users to catalog, review, upvote, and track their reading journey. Built with modern web technologies, it provides a smooth user experience and secure authentication, enabling readers to engage with books and share their thoughts in an interactive environment.

---

## ✨ Key Features

- 📘 **Book Listing & Details**
  - View book information (title, author, cover, overview, etc.)
  - Filtered categories and popular books carousel
  - Book detail page with upvotes and user reviews

- 📝 **User Authentication**
  - Secure sign up/login using Firebase Authentication
  - Protected routes using custom `PrivateRoute`

- 👍 **Upvote System**
  - Authenticated users can upvote books (except their own)
  - Real-time upvote updates

- 💬 **Review System**
  - Authenticated users can post, edit, and delete reviews
  - One review per user per book enforced

- 📚 **Personal Bookshelf**
  - Track personal reading status (e.g., Reading, Completed)
  - View and manage "My Books"

- 📈 **Dashboard Analytics**
  - Visual charts using Recharts to track reading trends

---

## 🧩 Technologies & Packages Used

### 🔧 Frontend

- **React 19** – Core frontend library
- **React Router v7** – Client-side routing
- **Axios** – For API requests
- **Tailwind CSS v4** – Utility-first styling
- **DaisyUI** – Component library for Tailwind
- **Framer Motion** – Animation and transitions
- **Recharts** – Charting and data visualization
- **React Slick + Slick Carousel** – Book sliders
- **SweetAlert2** – Alert and confirmation modals
- **React Icons** – Icon support

### 🔒 Authentication

- **Firebase Auth** – For user login, registration, and protection

### 🔨 Dev & Build Tools

- **Vite** – Lightning-fast dev server and bundler
- **ESLint** – Code quality and linting
- **React Refresh & Hooks Plugins** – React-specific linting

---

## 📁 Folder Structure Highlights

