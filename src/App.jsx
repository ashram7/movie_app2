import React from 'react'
import axios from 'axios'
import Movie from './Movie'
import './App.css'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const MOVIE_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=ko-KR&sort_by=vote_average.desc&vote_count.gte=1000`
const IMG_URL = 'https://image.tmdb.org/t/p/w342'

class App extends React.Component {
    state = {
        isLoading: true,
        movies: [],
    }

    getMovies = async () => {
        const {
            data: { results: movies },
        } = await axios.get(MOVIE_URL)
        this.setState({ movies, isLoading: false })
    }

    componentDidMount() {
        this.getMovies()
    }

    render() {
        const { isLoading, movies } = this.state
        return (
            <section class="container">
                {isLoading ? (
                    <div class="loader">
                        <span class="loader__text">Loading...</span>
                    </div>
                ) : (
                    <div class="movies">
                        {movies.map((movie) => {
                            return (
                                <Movie
                                    key={movie.id}
                                    year={movie.release_date.slice(0, 4)}
                                    title={movie.title}
                                    summary={movie.overview}
                                    poster={IMG_URL + movie.poster_path}
                                />
                            )
                        })}
                    </div>
                )}
            </section>
        )
    }
}

export default App