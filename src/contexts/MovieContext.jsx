import { createContext, useState, useContext, useEffect } from "react"

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({ children }) => {
  // FIX: Initialize state DIRECTLY from localStorage to prevent overwriting
  const [favorites, setFavorites] = useState(() => {
    const storedFavs = localStorage.getItem("favorites")
    if (storedFavs) {
      try {
        return JSON.parse(storedFavs)
      } catch (error) {
        console.error("Error parsing favorites:", error)
        return []
      }
    }
    return []
  })

  // We removed the "Load" useEffect because we did it above in useState

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites))
  }, [favorites])

  const addToFavorites = (movie) => {
    setFavorites(prev => {
      // Prevents adding the same movie twice
      if (prev.some(m => m.id === movie.id)) return prev;
      return [...prev, movie]
    })
  }

  const removeFromFavorites = (movieId) => {
    setFavorites(prev => prev.filter(movie => movie.id !== movieId))
  }

  const isFavorite = (movieId) => {
    return favorites.some(movie => movie.id === movieId)
  }

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite
  }

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  )
}