import React from 'react'
import axios from 'axios'
import Movie from '../components/Movie'
import './Home.css'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const MOVIE_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=ko-KR&sort_by=vote_average.desc&vote_count.gte=1000`
const GENRE_URL = `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=ko-KR`
const IMG_URL = 'https://image.tmdb.org/t/p/w342'

class Home extends React.Component {
    state = {
        isLoading: true,
        movies: [],
        genres: [],        
    }

    getMovies = async () => {
        const {
            data: { results: movies },
        } = await axios.get(MOVIE_URL)
        const {
            data: { genres },
        } = await axios.get(GENRE_URL)        
        this.setState({ movies, genres, isLoading: false })
    }

    getGenreNames = (genreIds) => {
        const { genres } = this.state
        return genreIds.map((id) => genres.find((genre) => genre.id === id).name)
    }

    componentDidMount() {
        this.getMovies()
    }

    render() {
        const { isLoading, movies } = this.state
        return (
            <section className="container">
                {isLoading ? (
                    <div className="loader">
                        <span className="loader__text">Loading...</span>
                    </div>
                ) : (
                    <div className="movies">
                        {movies.map((movie) => {
                            return (
                                <Movie
                                    key={movie.id}
                                    year={movie.release_date.slice(0, 4)}
                                    title={movie.title}
                                    summary={movie.overview}
                                    poster={IMG_URL + movie.poster_path}
                                    genres={this.getGenreNames(movie.genre_ids)}
                                />
                            )
                        })}
                    </div>
                )}
                <footer className="footer">
                    This product uses the TMDB API but is not endorsed or certified by TMDB.
                </footer>                
            </section>
        )
    }
}

export default Home