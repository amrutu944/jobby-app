import {Component} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

class Home extends Component {
  render() {
    return (
      <div>
        <Header />
        <div className="home-container">
          <div className="home-description-container">
            <div className="jobs-description-container">
              <h1>Find The Job That Fits Your Life</h1>
              <p>
                Millions of people are searching for jobs, salary information
                company reviews. Find the job that fits your abilities and
                potential
              </p>
              <Link to="/jobs">
                <button className="button-1" type="button">
                  Find Jobs
                </button>
              </Link>
            </div>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/home-sm-bg.png"
                className="home-image"
                alt="home"
              />
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Home
