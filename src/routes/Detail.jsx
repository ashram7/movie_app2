import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router'

function Detail() {
    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {             // 화면이 그려지면
        if (!location.state) {    // location.state가 없는 경우
            navigate('/')         // Home으로 이동시키겠다
        }
    }, [location, navigate])

    if (location.state) {
        return <span>{location.state.title}</span>
    } else {
        return null
    }
}

export default Detail