import { Component } from 'react'
import { Container } from 'react-bootstrap'
import MyNav from './componenti/MyNav'
import TitleBar from './componenti/TitleBar'
import MovieGallery from './componenti/Galleriafilm'
import MyFooter from './componenti/MyFooter'
import Carosello from './componenti/Carosello'

class App extends Component {
  state = {
    ricerca: '',
  }

  cerca = (testo) => {
    this.setState({ ricerca: testo })
  }

  render() {
    return (
      <>
        <MyNav onCerca={this.cerca} />

        <Container fluid as="main" className="px-4">
          <TitleBar />

          {this.state.ricerca ? (
            <MovieGallery title={`Risultati per: ${this.state.ricerca}`} query={this.state.ricerca} limit={10} />
          ) : (
            <>
              <Carosello />
              <MovieGallery title="Harry Potter" query="harry potter" limit={6} />
              <MovieGallery title="Avengers" query="avengers" limit={6} />
              <MovieGallery title="Star Wars" query="star wars" limit={6} />
            </>
          )}
        </Container>

        <MyFooter />
      </>
    )
  }
}

export default App
