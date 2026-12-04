import { Container } from 'react-bootstrap'
import MyNav from './components/MyNav'
import TitleBar from './components/TitleBar'
import MyFooter from './components/MyFooter'

// App è il componente principale: mette insieme tutti i pezzi
const App = () => (
  <>
    <MyNav />

    <Container fluid as="main" className="px-4">
      <TitleBar />
    </Container>

    <MyFooter />
  </>
)

export default App
