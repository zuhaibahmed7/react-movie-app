# 🎬 React Movie App

A responsive movie discovery application built with **React**, **Vite**, and the **TMDB API**. This app allows users to browse popular movies, search for specific titles, and manage a personalized list of favorite movies that persists even after refreshing the page.

## 🚀 Features

* **Home Page:** Displays a grid of currently popular movies fetched from the API.
* **Search Functionality:** Real-time search to find specific movies.
* **Favorites System:** Add or remove movies from your favorites list.
* **Local Storage:** Favorites are saved to the browser's local storage, so data isn't lost on refresh.
* **Responsive Design:** Works seamlessly on desktop and mobile devices.
* **State Management:** Uses React Context API for global state management.

## 🛠️ Tech Stack

* **Frontend:** React 19, React Router 7
* **Build Tool:** Vite
* **Styling:** CSS3 (Custom Grid & Flexbox)
* **API:** The Movie Database (TMDB)
* **State Management:** React Context API & `useState` / `useEffect` hooks

## 📸 Screenshots

*(Add a screenshot of your Home page here)*

*(Add a screenshot of your Favorites page here)*

## ⚙️ Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites

* Node.js (v18 or higher) installed.

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/zuhaibahmed7/react-movie-app.git](https://github.com/zuhaibahmed7/react-movie-app.git)
    cd react-movie-app
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run the Development Server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Click the link shown in the terminal (usually `http://localhost:5173`) to view the app.

## 🔑 API Configuration

This project uses **The Movie Database (TMDB) API**.

1.  Get a free API key from [TheMovieDB.org](https://www.themoviedb.org/).
2.  Open `src/services/api.js`.
3.  Replace the `API_KEY` variable with your own key:
    ```javascript
    const API_KEY = "YOUR_API_KEY_HERE";
    ```

## 🔮 Future Improvements

* **Movie Details:** Add a dedicated page for movie descriptions, cast, and ratings.
* **AI Recommendations:** Implement a machine learning model to suggest movies based on user favorites.
* **Pagination:** Load more movies as the user scrolls.

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repository and submit a pull request.

