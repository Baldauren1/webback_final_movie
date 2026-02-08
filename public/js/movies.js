function logout() {
  localStorage.removeItem("token");
  location.href = "login.html";
}

async function searchMovie() {
  const query = document.getElementById("search").value.trim();
  if (!query) return;

  const res = await fetch(`/api/movies/search?query=${encodeURIComponent(query)}`);
  const movies = await res.json();

  document.getElementById("movies").innerHTML = movies.map(m => `
    <div class="movie-card" onclick="openMovie(${m.id})">
      <img src="https://image.tmdb.org/t/p/w500${m.poster_path}" />
      <h3>${m.title}</h3>
    </div>
  `).join("");
}

function openMovie(id) {
  location.href = `movie.html?id=${id}`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleString();
}

async function loadMyReviewsHome() {
  const token = localStorage.getItem("token");
  const box = document.getElementById("myReviewsHome");

  if (!box) return;

  // unless secured
  if (!token) {
    box.innerHTML = `<div class="review-card">Login to see your reviews.</div>`;
    return;
  }

  const res = await fetch("/api/reviews", {
    headers: { Authorization: "Bearer " + token }
  });

  const reviews = await res.json();

  if (!Array.isArray(reviews) || reviews.length === 0) {
    box.innerHTML = `<div class="review-card">You have no reviews yet.</div>`;
    return;
  }

  box.innerHTML = reviews.map(r => `
    <div class="review-card" style="cursor:pointer;" onclick="openMovie(${r.movie?.tmdbId})">
      <div class="review-top">
        <div>
          <div class="review-name">${r.movie?.title || "Movie"}</div>
          <div class="review-date">${formatDate(r.createdAt)}</div>
        </div>
        <div class="review-rating">⭐ ${r.rating}/10</div>
      </div>
      <div>${r.comment || ""}</div>
    </div>
  `).join("");
}

loadMyReviewsHome();