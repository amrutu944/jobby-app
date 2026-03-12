import {Component} from 'react'
import {Link} from 'react-router-dom'
import './index.css'

class NotFound extends Component {
  render() {
    return (
      <div className="not-found-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
          alt="not found"
          className="not-found-image"
        />
        <h1 className="not-found-heading">Page Not Found</h1>
        <p className="not-found-desc">
          We are sorry, the page you requested could not be found
        </p>
        <Link to="/">
          <button className="not-found-btn" type="button">
            Go Home
          </button>
        </Link>
      </div>
    )
  }
}

export default NotFound
