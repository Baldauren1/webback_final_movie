const params = new URLSearchParams(location.search);
const tmdbId = params.get("id");

function logout() {
  localStorage.removeItem("token");
  location.href = "login.html";
}

function requireAuth() {
  const token = localStorage.getItem("token");
  if (!token) location.href = "login.html";
  return token;
}

async function loadMovie() {
  const movieRes = await fetch(`/api/movies/${tmdbId}`);
  const movie = await movieRes.json();

  document.getElementById("movieInfo").innerHTML = `
    <h2>${movie.title}</h2>
    <p>${movie.overview || ""}</p>
    <img style="max-width:220px;border-radius:10px" src="https://image.tmdb.org/t/p/w500${movie.poster_path}" />
  `;

  const videosRes = await fetch(`/api/movies/${tmdbId}/videos`);
  const videos = await videosRes.json();
  const yt = videos.find(v => v.site === "YouTube" && v.type === "Trailer");
  if (yt) document.getElementById("trailer").src = `https://www.youtube.com/embed/${yt.key}`;

  await loadMyReviews();
  await loadAllReviews();
}

async function saveReview() {
  const token = requireAuth();
  const rating = Number(document.getElementById("rating").value);
  const comment = document.getElementById("comment").value;

  const movieRes = await fetch(`/api/movies/${tmdbId}`);
  const movie = await movieRes.json();

  const res = await fetch("/api/reviews", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({
      tmdbId: movie.id,
      title: movie.title,
      poster: movie.poster_path,
      releaseDate: movie.release_date,
      rating,
      comment
    })
  });

  const data = await res.json();
  if (!res.ok) return alert(data.message || "Failed to save review");

  document.getElementById("rating").value = "";
  document.getElementById("comment").value = "";

  await loadMyReviews();
  await loadAllReviews();
}

function formatDate(iso) {
  return new Date(iso).toLocaleString();
}

async function loadMyReviews() {
  const token = requireAuth();

  const res = await fetch(`/api/reviews/my/movie/${tmdbId}`, {
    headers: { Authorization: "Bearer " + token }
  });

  const reviews = await res.json();
  const box = document.getElementById("myReviews");

  if (!Array.isArray(reviews) || reviews.length === 0) {
    box.innerHTML = `<div class="review-card">You have no review for this movie yet.</div>`;
    return;
  }

  box.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-top">
        <div>
          <div class="review-name">You</div>
          <div class="review-date">${formatDate(r.createdAt)}</div>
        </div>
        <div class="review-rating">⭐ ${r.rating}/10</div>
      </div>
      <div>${r.comment || ""}</div>
      <div class="review-actions">
        <button class="btn-danger" onclick="deleteReview('${r._id}')">Delete</button>
      </div>
    </div>
  `).join("");
}


async function deleteReview(id) {
  const token = requireAuth();
  await fetch(`/api/reviews/${id}`, { method: "DELETE", headers: { Authorization: "Bearer " + token } });
  await loadMyReviews();
  await loadAllReviews();
}

async function loadAllReviews() {
  const res = await fetch(`/api/reviews/movie/${tmdbId}`);
  const data = await res.json();

  const summary = document.getElementById("ratingSummary");
  const list = document.getElementById("allReviews");

  if (!data || !data.count) {
    summary.textContent = "No reviews yet.";
    list.innerHTML = "";
    return;
  }

  summary.textContent = `Average ⭐ ${data.averageRating}/10 • ${data.count} review(s)`;

  list.innerHTML = data.reviews.map(r => `
    <div class="review-card">
      <div class="review-top">
        <div>
          <div class="review-name">${r.user?.username || "User"}</div>
          <div class="review-date">${formatDate(r.createdAt)}</div>
        </div>
        <div class="review-rating">⭐ ${r.rating}/10</div>
      </div>
      <div>${r.comment || ""}</div>
    </div>
  `).join("");
}

loadMovie();
