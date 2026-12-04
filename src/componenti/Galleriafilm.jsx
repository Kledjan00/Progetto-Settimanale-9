import { Component } from 'react'
import { OMDB_KEY, OMDB_URL } from '../configurazione'
import MovieCard from './GalleriaCard'

class MovieGallery extends Component {
  state = {
    movies: [], // all'inizio non ho ancora nessun film
  }

  // parte da sola quando la galleria compare sulla pagina
  componentDidMount() {
    this.fetchMovies()
  }

  fetchMovies = async () => {
    try {
      // encodeURIComponent serve per spazi e simboli nel titolo
      const url = `${OMDB_URL}?apikey=${OMDB_KEY}&s=${encodeURIComponent(this.props.query)}`
      const response = await fetch(url)
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const data = await response.json()
      if (data.Response === 'False') throw new Error(data.Error)

      // i film sono dentro la proprietà Search
      this.setState({ movies: data.Search })
    } catch (error) {
      console.log(error.message) // nella parte 3 lo mostro sulla pagina
    }
  }

  render() {
    return (
      <section className="gallery">
        <h2>{this.props.title}</h2>
        <div>
          {this.state.movies.slice(0, this.props.limit).map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </section>
    )
  }
}

export default MovieGallery
