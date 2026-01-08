const movies = [
    {
        id: 1,
        title: "Праздники",
        image: "/movies/movie1.png",
        genres: ["комедия"],
        showtimes: [
            { time: "15:35", type: "2D", price: "1233 ₸", hall: "Зал 3" },
            { time: "17:40", type: "2D", price: "3080 ₸", hall: "Зал 6 VIP" },
            { time: "19:15", type: "2D", price: "1700 ₸", hall: "Зал 4" },
            { time: "21:05", type: "2D", price: "1700 ₸", hall: "Зал 3" },
            { time: "21:40", type: "2D", price: "4030 ₸", hall: "Зал 6 VIP" },
            { time: "22:45", type: "2D", price: "1700 ₸", hall: "Зал 3" }
        ]
    },
    {
        id: 2,
        title: "Мег 2: Бездна",
        image: "/movies/movie2.png",
        genres: ["экшен", "триллер"],
        showtimes: [
            { time: "15:35", type: "2D", price: "4030 ₸", hall: "Зал 6 VIP" },
            { time: "17:40", type: "2D", price: "3080 ₸", hall: "Зал 2 Auro" },
            { time: "19:15", type: "2D", price: "1700 ₸", hall: "Зал 4" }
        ]
    },
    {
        id: 3,
        title: "Заложники",
        image: "/movies/movie3.png",
        genres: ["экшен", "триллер"],
        showtimes: [
            { time: "16:10", type: "2D", price: "4030 ₸", hall: "Зал 1" },
            { time: "21:30", type: "2D", price: "3080 ₸", hall: "Зал 1" }
        ]
    },
    {
        id: 4,
        title: "Леди Баг и Супер-Кот: Пробуждение силы",
        image: "/movies/movie4.png",
        genres: ["фентези", "боевик", "мелодрама", "мультфильм", "комедия"],
        showtimes: [
            { time: "16:10", type: "2D", price: "4030 ₸", hall: "Зал 1" },
            { time: "21:30", type: "2D", price: "3080 ₸", hall: "Зал 1" }
        ]
    },
    {
        id: 5,
        title: "Когда не загрузилась афиша",
        image: "",
        genres: ["комедия"],
        showtimes: [
            { time: "15:35", type: "2D", price: "1233 ₸", hall: "Зал 3" },
            { time: "17:40", type: "2D", price: "3080 ₸", hall: "Зал 6 VIP" }
        ]
    },
    {
        id: 6,
        title: "Руслан и Людмила. Больше, чем сказка",
        image: "/movies/movie5.png",
        genres: ["анимационое приключение"],
        showtimes: [
            { text: "Сеансы на Завтра" }
        ]
    }
];

function renderMovie(movies) {
    const movieWrapper = document.querySelector('.movie-wrapper');
    movieWrapper.innerHTML = '';

    movies.forEach(m => {
        const movieCard = createMovieCard(m);
        movieWrapper.appendChild(movieCard);
    });
}

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie'

    const img = document.createElement('img');
    if (movie.image) {
        img.src = movie.image;
        img.alt = movie.title;
    }

    img.className = 'movie-image';
    card.appendChild(img);

    const title = document.createElement('p');
    title.className = 'title';
    title.textContent = movie.title;
    card.appendChild(title);

    const genres = document.createElement('div');
    genres.className = 'genre';
    movie.genres.forEach(g => {
        const tag = document.createElement('p');
        tag.className = 'movie-genre';
        tag.textContent = g;
        genres.appendChild(tag);
    })
    card.appendChild(genres);

    const times = document.createElement('div');
    times.className = 'movie-times-group';

    movie.showtimes.forEach(s => {
        const time = createShowtime(s);
        times.appendChild(time);
    });

    card.appendChild(times);

    return card;
}

function createShowtime(showtime) {
    const time = document.createElement('div');
    time.className = 'time';

    if (showtime.text) {
        const text = document.createElement('div');
        text.className = 'movie-text';
        text.textContent = showtime.text;
        time.appendChild(text);
    } else {
        const movieTime = document.createElement('div');
        movieTime.className = 'movie-time';
        movieTime.textContent = showtime.time;
        time.appendChild(movieTime);

        const movieInfo = document.createElement('div');
        movieInfo.className = 'movie-info';

        const movieType = document.createElement('span');
        movieType.className = 'movie-type';
        movieType.textContent = showtime.type;
        movieInfo.appendChild(movieType);

        const moviePrice = document.createElement('span');
        moviePrice.className = 'movie-price';
        moviePrice.textContent = showtime.price;
        movieInfo.appendChild(moviePrice);

        time.appendChild(movieInfo);

        const movieHall = document.createElement('div');
        movieHall.className = 'movie-hall';
        movieHall.textContent = showtime.hall;
        time.appendChild(movieHall);

        time.addEventListener('click', () => {
            alert(`Выбран сеанс: ${showtime.time}\nЗал: ${showtime.hall}`);
        });
    }

    return time;
}

function siteFilters() {
    const filters = document.querySelectorAll('.filter, .filter-active');

    filters.forEach(filter => {
        filter.addEventListener('click', function() {
            filters.forEach(f => {
                f.classList.remove('filter-active');
                f.classList.add('filter');
            });

            this.classList.remove('filter');
            this.classList.add('filter-active');
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    renderMovie(movies);
    siteFilters();
})
