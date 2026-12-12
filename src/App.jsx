import React from 'react'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY    // .env.local에 적은 API 키를 가져온다
const MOVIE_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=ko-KR`

class App extends React.Component {
    state = {
        isLoading: true,
        movies: [],
    }

    getMovies = async () => {
        const movies = await axios.get(MOVIE_URL)
        console.log(movies)
    }

    componentDidMount() {
        // 영화 데이터 로딩!
        this.getMovies()
    }

    render() {
        const { isLoading } = this.state
        // We are ready 부분에 영화 데이터를 출력
        return <div>{isLoading ? 'Loading...' : 'We are ready'}</div>
    }
}

export default App