# 📰 NewsMonkey - News Aggregator Application

A responsive news application built with React that fetches and displays real-time news articles from multiple categories using a third-party News API.

## 🚀 Features

* Browse latest news across categories:

  * Business
  * Entertainment
  * Health
  * Science
  * Sports
  * Technology
* Infinite scrolling for seamless article loading
* Responsive UI for desktop and mobile devices
* Dynamic category-based routing
* Loading indicators and error handling
* API integration with asynchronous data fetching

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router DOM
* Bootstrap
* JavaScript (ES6+)

### APIs

* News API

## 📂 Project Structure

```bash
src/
├── components/
│   ├── Navbar.js
│   ├── News.js
│   ├── NewsItem.js
│   └── Spinner.js
├── App.js
└── index.js
```

## 🔍 Key Learnings

* Working with REST APIs
* Handling asynchronous operations using Fetch API
* State and Props management in React
* Infinite scrolling implementation
* Environment variable management
* Component-based architecture

## ⚡ Performance Optimizations

* Lazy loading of news articles
* Reusable React components
* Efficient state updates
* Pagination-based data fetching

## 📸 Screenshots

Add screenshots of:

* Home Page
* Category View
* Infinite Scroll Functionality
* Mobile Responsive Design

## ⚠️ Note

This project is currently not deployed because the free tier of the News API restricts requests from production domains. To run the application locally:

1. Obtain an API key from News API.
2. Create a `.env` file.
3. Add your API key:

```env
REACT_APP_NEWS_API_KEY=your_api_key
```

4. Install dependencies:

```bash
npm install
```

5. Start the application:

```bash
npm start
```

## 🎯 Future Enhancements

* Search functionality
* Bookmark articles
* User authentication
* Personalized news feed
* Dark mode support

## 👩‍💻 Author

Priti Maurya

MERN Stack Developer passionate about building scalable web applications and exploring modern frontend technologies.
