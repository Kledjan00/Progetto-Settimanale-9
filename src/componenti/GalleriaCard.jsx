import { Component } from 'react'
import { Button, Modal } from 'react-bootstrap'
import AreaRecensioni from './AreaRecensioni'
import SchedaFilm from './SchedaFilm'

// una sola locandina
class MovieCard extends Component {
  state = {
    aperta: false,
  }

  apri = () => {
    this.setState({ aperta: true })
  }

  chiudi = () => {
    this.setState({ aperta: false })
  }

  render() {
    const { movie } = this.props

    return (
      <>
        <div className="movie-box">
          <button type="button" className="movie-button" onClick={this.apri}>
            {/* alcuni film non hanno la locandina: OMDB scrive N/A */}
            {movie.Poster !== 'N/A' ? (
              <img className="movie-poster" src={movie.Poster} alt={movie.Title} />
            ) : (
              <span className="movie-poster no-poster">{movie.Title}</span>
            )}
          </button>
        </div>

        <Modal show={this.state.aperta} onHide={this.chiudi} centered scrollable>
          <Modal.Header closeButton>
            <Modal.Title className="fs-5">{movie.Title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <SchedaFilm movieId={movie.imdbID} />

            <Button
              as="a"
              variant="danger"
              className="mb-3"
              href={`https://www.youtube.com/results?search_query=${movie.Title} trailer`}
              target="_blank"
              rel="noreferrer"
            >
              Guarda il trailer
            </Button>

            <AreaRecensioni movieId={movie.imdbID} />
          </Modal.Body>
        </Modal>
      </>
    )
  }
}

export default MovieCard
