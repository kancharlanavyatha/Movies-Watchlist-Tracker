let movies = JSON.parse(localStorage.getItem('movies')) || [];

function renderMovies(filter = 'all', filteredMovies = null) {
    const movieList = document.getElementById('movie-list');
    movieList.innerHTML = '';

    let listToRender = filteredMovies || movies;
    if (filter === 'watched') {
        listToRender = listToRender.filter(movie => movie.watched);
    } else if (filter === 'unwatched') {
        listToRender = listToRender.filter(movie => !movie.watched);
    }

    listToRender.forEach((movie, index) => {
        const li = document.createElement('li');
        li.classList.add('movie-item');
        if (movie.watched) {
            li.classList.add('watched');
        }

        li.innerHTML = `
            <span>${movie.name}</span>
            <div>
                <button onclick="toggleWatched(${index})">${movie.watched ? 'Unwatch' : 'Watch'}</button>
                <button onclick="deleteMovie(${index})">Delete</button>
            </div>
        `;
        movieList.appendChild(li);
    });
}

function addMovie() {
    const movieInput = document.getElementById('movie-input');
    const movieName = movieInput.value.trim();
    
    if (movieName) {
        const newMovie = {
            name: movieName,
            watched: false
        };
        movies.push(newMovie);
        localStorage.setItem('movies', JSON.stringify(movies));
        movieInput.value = '';
        renderMovies();
    }
}

function toggleWatched(index) {
    movies[index].watched = !movies[index].watched;
    localStorage.setItem('movies', JSON.stringify(movies));
    renderMovies();
}

function deleteMovie(index) {
    movies.splice(index, 1);
    localStorage.setItem('movies', JSON.stringify(movies));
    renderMovies();
}

function showAll() {
    renderMovies('all');
}

function showWatched() {
    renderMovies('watched');
}

function showUnwatched() {
    renderMovies('unwatched');
}

// Filtering and Sorting
function filterMovies() {
    const searchInput = document.getElementById('search-input').value.toLowerCase();
    const filteredMovies = movies.filter(movie => movie.name.toLowerCase().includes(searchInput));
    renderMovies('all', filteredMovies); // Pass the filtered list
}

function sortMovies() {
    const sortBy = document.getElementById('sort-select').value;
    if (sortBy === 'name') {
        movies.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'watched') {
        movies.sort((a, b) => a.watched - b.watched);
    }
    renderMovies();
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
}

// Initial render
renderMovies();
