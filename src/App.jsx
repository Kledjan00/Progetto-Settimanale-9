import { Container } from 'react-bootstrap'
import MyNav from './componenti/MyNav'
import TitleBar from './componenti/TitleBar'
import MovieGallery from './componenti/Galleriafilm'
import MyFooter from './componenti/MyFooter'

const App = () => (
  <>
    <MyNav />

    <Container fluid as="main" className="px-4">
      <TitleBar />
      <MovieGallery title="Harry Potter" query="harry potter" limit={6} />
      <MovieGallery title="Avengers" query="avengers" limit={6} />
      <MovieGallery title="Star Wars" query="star wars" limit={6} />
    </Container>

    <MyFooter />
  </>
)

export default App
