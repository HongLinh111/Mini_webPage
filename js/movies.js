// movies.js
const movies = [
  {
    title: "Infinity castle",
    year: 2025,
    rating: 8.8,
    genre: "Sci-Fi",
    description: "A thief who steals corporate secrets through dream-sharing technology.",
    poster: "https://cdn.nerdist.com/wp-content/uploads/2025/09/15110508/Demon-Slayer-Infinity-Castle.jpg",
    trailer: "https://youtu.be/wPFeBxt7VXI?si=kthKa_GyXb26ib0c"
  },
  {
    title: "Jujutsu kaisen ss3",
    year: 2025,
    rating: 8.4,
    genre: "Action",
    description: "The Avengers assemble once more to reverse Thanos' actions.",
    poster: "https://theartsshelf.com/wp-content/uploads/2025/11/JUJUTSU-KAISEN-Season-3-Culling-Game-Arc.png",
    trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
  },
  {
    title: "Tokyo Revengers",
    year: 2025,
    rating: 8.4,
    genre: "Sci-Fi",
    description: "The Avengers assemble once more to reverse Thanos' actions.",
    poster: "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/b4231d6e-dff7-4c90-a77b-b7b20cc9e2cd/compose?aspectRatio=1.78&format=webp&width=1200",
    trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
  },
  {
    title: "Gachiakuta",
    year: 2025,
    rating: 8.4,
    genre: "Action",
    description: "The Avengers assemble once more to reverse Thanos' actions.",
    poster: "https://pic8.iqiyipic.com/image/20250707/2d/cc/a_100648724_m_601_en_m3_1013_569.jpg",
    trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
  },
  {
    title: "One Piese",
    year: 2025,
    rating: 8.4,
    genre: "Comedy",
    description: "The Avengers assemble once more to reverse Thanos' actions.",
    poster: "https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=cover,format=auto,quality=85,width=1920/keyart/GRMG8ZQZR-backdrop_wide",
    trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
  }
];

// Functions for displaying movies
function getEmbedUrl(url) {
  if (url.includes("youtu.be")) {
    const videoId = url.split("/").pop().split("?")[0];
    return `https://www.youtube.com/embed/${videoId}`;
  }
  return url;
}

function displayMovies(list) {
  const moviesContainer = document.getElementById("movies");
  moviesContainer.innerHTML = "";
  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.poster}" />
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>⭐ ${movie.rating} • ${movie.year}</p>
      </div>
    `;
    card.onclick = () => openModal(movie);
    moviesContainer.appendChild(card);
  });
}

function openModal(movie) {
  const modal = document.getElementById("movieModal");
  modal.style.display = "flex";
  document.getElementById("modalTitle").innerText = movie.title;
  document.getElementById("modalDesc").innerText = movie.description;
  document.getElementById("modalTrailer").src = getEmbedUrl(movie.trailer);
}
