import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router'
import './Detail.css'

function Detail() {
    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {             // 화면이 그려지면
        if (!location.state) {    // location.state가 없는 경우
            navigate('/')         // Home으로 이동시키겠다
        }
    }, [location, navigate])

    if (location.state) {
        return (
            <div className="detail">
                <img src={location.state.poster} alt={location.state.title} title={location.state.title} />
                <div className="movie__data">
                    <h3 className="movie__title">{location.state.title}</h3>
                    <h5 className="movie__year">{location.state.year}</h5>
                    <ul className="movie__genres">
                        {location.state.genres.map((genre, index) => {
                            return (
                                <li key={index} className="movie__genre">{genre}</li>
                            )
                        })}
                    </ul>
                    <p className="movie__summary">{location.state.summary}</p>
                </div>
            </div>
        )
    } else {
        return null
    }
}

export default Detail