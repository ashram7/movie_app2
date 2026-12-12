import { Link } from 'react-router'
import './Movie.css'

/**
 * @param {{ year: string, title: string, summary: string, poster: string, genres: string[] }} props
 */

function Movie({ title, year, summary, poster, genres }) {
    return (
        <div className="movie">
            <Link
                to="/movie-detail"
                state={{ year, title, summary, poster, genres }}
            >      
                <img src={poster} alt={title} title={title} />
                <div className="movie__data">
                    <h3 className="movie__title">{title}</h3>
                    <h5 className="movie__year">{year}</h5>
                    <ul className="movie__genres">
                        {genres.map((genre, index) => {
                            return <li key={index} className="movie__genre">{genre}</li>
                        })}
                    </ul>                
                    <p className="movie__summary">{summary.slice(0, 180)}...</p>
                </div>
            </Link>    // 여기에서 Link 컴포넌트를 닫아야 한다.            
        </div>
    )
}

export default Movie