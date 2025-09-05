const input = document.getElementById("searchInput");
const suggestionsBox = document.getElementById("suggestions");
const movies = document.querySelectorAll(".movie");

// collect titles properly
const movieTitles = Array.from(movies).map(m => m.querySelector("h3").textContent);

function searchMovie() {
    let query = input.value.toLowerCase();
    let found = false;

    movies.forEach(movie => {
        let title = movie.querySelector("h3").textContent.toLowerCase();
        if (title.includes(query)) {
            movie.style.display = "block";
            found = true;
        } else {
            movie.style.display = "none";
        }
    });

    if (!found && query) {
        let youtubeSearch = "https://www.youtube.com/results?search_query=" + encodeURIComponent(query + " trailer");
        window.open(youtubeSearch, "_blank");
    }

    suggestionsBox.style.display = "none";
}

function resetMovies() {
    movies.forEach(movie => {
        movie.style.display = "block";
    });
}

function clearSearch() {
    input.value = "";
    resetMovies();
    suggestionsBox.style.display = "none";
}

// Auto-suggest
input.addEventListener("input", function () {
    let query = this.value.toLowerCase();
    if (!query) {
        suggestionsBox.style.display = "none";
        resetMovies();
        return;
    }

    let matches = movieTitles.filter(title => title.toLowerCase().includes(query));

    if (matches.length === 0) {
        suggestionsBox.innerHTML = `<div>No match, search on YouTube</div>`;
        suggestionsBox.style.display = "block";
        suggestionsBox.firstChild.onclick = () => {
            let youtubeSearch = "https://www.youtube.com/results?search_query=" + encodeURIComponent(query + " movies");
            window.open(youtubeSearch, "_blank");
        };
    } else {
        suggestionsBox.innerHTML = matches.map(title => `<div>${title}</div>`).join("");
        suggestionsBox.style.display = "block";

        Array.from(suggestionsBox.children).forEach((child, index) => {
            child.onclick = () => {
                input.value = matches[index];
                searchMovie();
            };
        });
    }
});

// Enter key triggers search
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchMovie();
    }
});
