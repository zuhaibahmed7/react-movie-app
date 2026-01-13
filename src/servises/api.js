const API_KEY = "db32e831e99243add9d467efb3cc8186";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    
    // Debugging: Check what the API actually sent back
    console.log("Popular Movies Response:", data);

    // FIX: Check if the API returned an error
    if (!response.ok) {
        throw new Error(data.status_message || "Failed to fetch popular movies");
    }

    return data.results;        
};

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();

    // Debugging: Check what the API actually sent back
    console.log("Search Response:", data);

    // FIX: Check if the API returned an error
    if (!response.ok) {
        throw new Error(data.status_message || "Failed to search movies");
    }

    return data.results;
};