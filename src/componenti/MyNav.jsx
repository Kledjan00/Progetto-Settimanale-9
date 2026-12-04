import { Container, Form, Nav, Navbar } from 'react-bootstrap'
import { FaBell, FaSearch, FaUser } from 'react-icons/fa'

// per ora è solo grafica: la ricerca la faccio funzionare nel 4 commit dopo che ho mangiato (;
const MyNav = () => (
  <Navbar expand="lg" className="my-navbar">
    <Container fluid className="px-4">
      {/* href="/" ricarica la home */}
      <Navbar.Brand href="/" className="brand">
        NETFLIX
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="main-nav" />
      <Navbar.Collapse id="main-nav">
        {/* link solo grafici */}
        <Nav className="me-auto">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#" className="active">
            TV Shows
          </Nav.Link>
          <Nav.Link href="#">Movies</Nav.Link>
          <Nav.Link href="#">Recently Added</Nav.Link>
          <Nav.Link href="#">My List</Nav.Link>
        </Nav>

        <div className="nav-search">
          <FaSearch />
          <Form.Control type="search" size="sm" placeholder="Cerca e premi Invio" aria-label="Cerca un film" />
        </div>

        {/* icone finte */}
        <span className="nav-icon">KIDS</span>
        <span className="nav-icon">
          <FaBell />
        </span>
        <span className="nav-icon">
          <FaUser />
        </span>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNav
