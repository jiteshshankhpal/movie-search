import { useState } from "react";
import MovieComponent from "./MovieComponent";

function SearchMovies() {
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);

    const searchMovies = async (e) => {
        e.preventDefault();

        const url = `https://api.themoviedb.org/3/search/movie?api_key=339ce6ce3f685dfefb9f6ad88a41ed68&language=en-US&query=${query}&page=1&include_adult=false`;

        try {
            const res = await fetch(url);
            const data = await res.json();
            console.log(data);
            setMovies(data.results);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <>
            <form className="form" onSubmit={searchMovies}>
                <label htmlFor="query" className="label">
                    Movie Name
                </label>
                <input
                    className="input"
                    type="text"
                    placeholder="type a movie"
                    name="query"
                    onChange={(e) => setQuery(e.target.value)}
                ></input>
                <button className="button" type="submit">
                    Search
                </button>
            </form>
            <div className="card-list">
                {movies.map((movie) => (
                    <MovieComponent key={movie.id} {...movie}/>
                ))}
            </div>
        </>
    );
}

export default SearchMovies;
