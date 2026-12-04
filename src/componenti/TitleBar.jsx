import { Form } from 'react-bootstrap'
import { FaTh, FaThLarge } from 'react-icons/fa'

// tutta questa riga è solo grafica
const TitleBar = () => (
  <div className="title-bar">
    <h1>TV Shows</h1>
    <Form.Select size="sm" className="genres" aria-label="Genres">
      <option>Genres</option>
    </Form.Select>
    <div className="view-icons">
      <FaThLarge />
      <FaTh />
    </div>
  </div>
)

export default TitleBar
