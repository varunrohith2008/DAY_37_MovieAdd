const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let movies = [
    {
        id: 1,
        title: "Theri",
        actor: "Thalapathy Vijay",
        director: "Atlee",
        language: "Tamil",
        releaseYear: 2016,
        genre: "Action/Thriller"
    }
];

app.post('/api/movies', (req, res) => { // 1. Create a Movie (POST Request)
    const { title, actor, director, language, releaseYear, genre } = req.body;

    if (!title || !actor) {
        return res.status(400).json({ error: "Title and Actor are required" });
    }

    const newMovie = {
        id: movies.length + 1,
        title,
        actor,
        director,
        language,
        releaseYear,
        genre
    };

    movies.push(newMovie);
    res.status(201).json({
        message: "Movie added successfully",
        movie: newMovie
    });
});

app.get('/api/movies', (req, res) => {
    res.status(200).json(movies);
});

app.get('/api/movies/:id', (req, res) => {
    const movieId = parseInt(req.params.id);
    const movie = movies.find(m => m.id === movieId);

    if (!movie) {
        return res.status(404).json({ error: "Movie not found" });
    }

    res.status(200).json(movie);
});

app.get('/', (req, res) => {
    res.send('Welcome to the Theri Thalapathy Vijay Movie API! Use /api/movies to get data.');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Endpoints:');
    console.log('GET  /api/movies     - Get all movies');
    console.log('GET  /api/movies/:id - Get movie by ID');
    console.log('POST /api/movies     - Add a new movie');
});
