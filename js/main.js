// main.js
document.addEventListener("DOMContentLoaded", () => {
  // Close modal
  document.querySelector(".close").onclick = () => {
    const modal = document.getElementById("movieModal");
    modal.style.display = "none";
    document.getElementById("modalTrailer").src = "";
  };

  // Search
  const searchInput = document.getElementById("search");
  searchInput.addEventListener("input", e => {
    const value = e.target.value.toLowerCase();
    displayMovies(movies.filter(m => m.title.toLowerCase().includes(value)));
  });

  // Genre filters
  document.querySelectorAll(".filters button").forEach(btn => {
    btn.onclick = () => {
      const genre = btn.dataset.genre;
      displayMovies(
        genre === "All" ? movies : movies.filter(m => m.genre === genre)
      );
    };
  });
});
