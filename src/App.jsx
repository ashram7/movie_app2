import React from 'react'
import axios from 'axios'
import Movie from './Movie'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY    // .env.local에 적은 API 키를 가져온다
const MOVIE_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=ko-KR&sort_by=vote_average.desc&vote_count.gte=1000`
const IMG_URL = 'https://image.tmdb.org/t/p/w342'    // 포스터 이미지 주소의 앞부분

class App extends React.Component {
    state = {
        isLoading: true,
        movies: [],
    }

    getMovies = async () => {
        const {
            data: { results: movies },
        } = await axios.get(MOVIE_URL)        
        // const movies = await axios.get(MOVIE_URL)
        // console.log(movies.data.results)
        // console.log(movies)
        this.setState({ movies, isLoading: false })
    }

    componentDidMount() {
        // 영화 데이터 로딩!
        this.getMovies()
    }

    render() {
        const { isLoading, movies } = this.state
        return (
            <div>
                {isLoading
                    ? 'Loading...'
                    : movies.map((movie) => {
                        // console.log(movie)
                        return (
                            <Movie
                                key={movie.id}
                                id={movie.id}
                                year={movie.release_date.slice(0, 4)}
                                title={movie.title}
                                summary={movie.overview}
                                poster={IMG_URL + movie.poster_path}
                            />
                        )
                    })}
            </div>
        )
    }
}

export default App