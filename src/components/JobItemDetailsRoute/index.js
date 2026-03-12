import {Component} from 'react'
import Cookies from 'js-cookie'
import {MdLocationOn} from 'react-icons/md'
import {FaFilter, FaStar} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

const jwtToken = Cookies.get('jwt_token')

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    skillsList: [],
    similarJobs: [],
    isLoading: true,
    isFailure: false,
  }

  componentDidMount() {
    const {match} = this.props
    const {id} = match.params
    this.getProductItemDetails(id)
  }

  getProductItemDetails = async id => {
    this.setState({isLoading: true, isFailure: false})
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const job = data.job_details
      const updatedSkills = job.skills.map(skill => ({
        name: skill.name,
        imageUrl: skill.image_url,
      }))
      const updatedLifeAtCompany = {
        description: job.life_at_company.description,
        imageUrl: job.life_at_company.image_url,
      }
      const updatedJob = {
        companyLogoUrl: job.company_logo_url,
        companyWebsiteUrl: job.company_website_url,
        employmentType: job.employment_type,
        id: job.id,
        jobDescription: job.job_description,
        location: job.location,
        packagePerAnnum: job.package_per_annum,
        rating: job.rating,
        title: job.title,
        lifeAtCompany: updatedLifeAtCompany,
      }
      const updatedSimilar = data.similar_jobs.map(sj => ({
        id: sj.id,
        companyLogoUrl: sj.company_logo_url,
        employmentType: sj.employment_type,
        jobDescription: sj.job_description,
        location: sj.location,
        rating: sj.rating,
        title: sj.title,
      }))
      this.setState({
        jobDetails: updatedJob,
        skillsList: updatedSkills,
        similarJobs: updatedSimilar,
        isLoading: false,
      })
    } else {
      this.setState({isLoading: false, isFailure: true})
    }
  }

  onRetry = () => {
    const {match} = this.props
    const {id} = match.params
    this.getProductItemDetails(id)
  }

  renderFailureView = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.onRetry}>
        Retry
      </button>
    </div>
  )

  renderLoading = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="ThreeDots" width={50} height={50} color="#ffffff" />
    </div>
  )

  renderContent = () => {
    const {jobDetails, skillsList, similarJobs} = this.state
    return (
      <div className="job-item-details-container">
        <div className="card">
          <div className="job-heading-rating-container">
            <img
              src={jobDetails.companyLogoUrl}
              alt="job details company logo"
              className="job-image"
            />
            <div>
              <h1 className="job-heading">{jobDetails.title}</h1>
              <div className="job-rating-container">
                <FaStar className="star" />
                <p className="rating">{jobDetails.rating}</p>
              </div>
            </div>
          </div>
          <div className="job-location-shop-container">
            <MdLocationOn className="location-icon" />
            <p className="location">{jobDetails.location}</p>
            <FaFilter className="location-icon" />
            <p className="freelance">{jobDetails.employmentType}</p>
          </div>
          <h1 className="job-salary-heading">{jobDetails.packagePerAnnum}</h1>
          <hr className="horizontal-line" />
          <h1>Description</h1>
          <p className="description">{jobDetails.jobDescription}</p>
          <a
            href={jobDetails.companyWebsiteUrl}
            target="_blank"
            rel="noreferrer"
          >
            Visit
          </a>
          <hr className="horizontal-line" />
          <h1>Skills</h1>
          <ul className="skills-list">
            {skillsList.map(skill => (
              <li key={skill.name} className="skill-item">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="skill-icon"
                />
                <p>{skill.name}</p>
              </li>
            ))}
          </ul>
          <hr className="horizontal-line" />
          <h1>Life at Company</h1>
          <div className="life-container">
            <p>{jobDetails.lifeAtCompany.description}</p>
            <img
              src={jobDetails.lifeAtCompany.imageUrl}
              alt="life at company"
            />
          </div>
          <hr className="horizontal-line" />
          <h1>Similar Jobs</h1>
          <ul className="similar-jobs-list">
            {similarJobs.map(sj => (
              <li key={sj.id} className="similar-job-item">
                <img src={sj.companyLogoUrl} alt="similar job company logo" />
                <h1>{sj.title}</h1>
                <p>{sj.rating}</p>
                <p>{sj.location}</p>
                <p>{sj.employmentType}</p>
                <p>{sj.jobDescription}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    const {isLoading, isFailure} = this.state
    return (
      <div>
        <Header />
        {isLoading && this.renderLoading()}
        {!isLoading && isFailure && this.renderFailureView()}
        {!isLoading && !isFailure && this.renderContent()}
      </div>
    )
  }
}

export default JobItemDetails
