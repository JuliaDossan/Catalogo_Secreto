const API_KEY = "126a842145c83dbd35d96c41e789f95d"; 
const BASE_URL = "https://api.themoviedb.org/3";

export const categories = [
  { 
    name: "trending", 
    title: "Em Alta", 
    path: `/trending/all/week?api_key=${API_KEY}&language=pt-BR` 
  },
  { 
    name: "netflixOriginals", 
    title: "Originais", 
    path: `/discover/tv?api_key=${API_KEY}&with_networks=213&language=pt-BR` 
  },
  { 
    name: "topRated", 
    title: "Populares", 
    path: `/movie/top_rated?api_key=${API_KEY}&language=pt-BR` 
  },
  { 
    name: "comedy", 
    title: "Comédia", 
    path: `/discover/movie?api_key=${API_KEY}&with_genres=35&language=pt-BR` 
  },
  { 
    name: "romance", 
    title: "Romance", 
    path: `/discover/movie?api_key=${API_KEY}&with_genres=10749&language=pt-BR` 
  },
  { 
    name: "documentary", 
    title: "Documentários", 
    path: `/discover/movie?api_key=${API_KEY}&with_genres=99&language=pt-BR` 
  },
];


// Função  para pegar Detalhes + Elenco + Streaming
export const getMovieInfo = async (movieId, type = 'movie') => {
  try {
    // Adicionamos &append_to_response=credits,watch/providers
    let url = `${BASE_URL}/${type}/${movieId}?api_key=${API_KEY}&language=pt-BR&append_to_response=credits,watch/providers`;
    
    const response = await fetch(url);
    return await response.json();
  } catch (error) {
    console.error("Erro ao pegar detalhes do filme:", error);
  }
};

export const getMovies = async (path) => {
  try {
    let url = `${BASE_URL}${path}`;
    const response = await fetch(url);
    return await response.json();
  } catch (error) {
    console.error("Erro ao pegar filmes do TMDB:", error);
  }
};

export default categories;