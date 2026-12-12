/**
 * @param {{ id: number, year: string, title: string, summary: string, poster: string }} props
 */

function Movie({ id, title, year, summary, poster }) {
    return <h4>{title}</h4>
}

export default Movie