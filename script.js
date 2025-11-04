const apiKey = "a2255af549ebf57b343bd6ecb997921f";
const movieContainer = document.getElementById("movies");
const movieTitle = document.querySelector(".container h2");
const popup = document.getElementById("videoPopup");
const trailerFrame = document.getElementById("movieTrailer");

// Fetch movies
async function fetchMovies(url) {
  const res = await fetch(url);
  const data = await res.json();
  return data.results;
}

// Bollywood movies (2020–2025) — now random every refresh
async function loadBollywood() {
  movieTitle.textContent = "Bollywood Movies (2020–2025)";

  // 🔥 Random page so movies change on each refresh
  const randomPage = Math.floor(Math.random() * 10) + 1;

  const url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_original_language=hi&primary_release_date.gte=2020-01-01&primary_release_date.lte=2025-12-31&sort_by=popularity.desc&page=${randomPage}`;
  
  showMovies(await fetchMovies(url));
}

// Hollywood movies
async function loadHollywood() {
  movieTitle.textContent = "Hollywood Movies (2020–2025)";
  const url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_original_language=en&primary_release_date.gte=2020-01-01&primary_release_date.lte=2025-12-31&sort_by=popularity.desc`;
  showMovies(await fetchMovies(url));
}

// Trending
async function loadTrending() {
  movieTitle.textContent = "🔥 Trending Movies";
  const url = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`;
  showMovies(await fetchMovies(url));
}

// Search movie
async function searchMovie() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return alert("Please enter a movie name!");

  movieTitle.textContent = `Search Results for "${query}"`;
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}`;
  showMovies(await fetchMovies(url));
}

// Display movies
function showMovies(movies) {
  movieContainer.innerHTML = "";

  if (!movies || movies.length === 0) {
    movieContainer.innerHTML = "<p>No movies found!</p>";
    return;
  }

  movies.forEach(movie => {
    const img = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "https://via.placeholder.com/300x450?text=No+Image";

    const div = document.createElement("div");
    div.classList.add("movie-card");
    div.innerHTML = `
      <img src="${img}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <button onclick="watchTrailer(${movie.id}, '${movie.title.replace(/'/g, "\\'")}')">🎬 Watch</button>
    `;
    movieContainer.appendChild(div);
  });
}

// Watch trailer inside website
async function watchTrailer(id, title) {
  try {
    const url = `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    let trailer = data.results.find(v => v.site === "YouTube" && v.type === "Trailer");

    if (trailer) {
      trailerFrame.src = `https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`;
    } else {
      trailerFrame.src = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(title + " official trailer")}&autoplay=1`;
    }

    popup.style.display = "flex";
  } catch (error) {
    alert("Trailer not available right now.");
    console.error(error);
  }
}

// Close trailer popup
function closePopup() {
  popup.style.display = "none";
  trailerFrame.src = "";
}

// ✅ Default load Bollywood — random every refresh
loadBollywood();
