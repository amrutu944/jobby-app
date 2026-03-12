import {Component} from 'react'
import Cookies from 'js-cookie'
import {IoMdSearch} from 'react-icons/io'
import {MdLocationOn} from 'react-icons/md'
import {FaFilter, FaStar} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

const jwtToken = Cookies.get('jwt_token')

class JobsRoute extends Component {
  state = {
    profileData: {},
    jobsList: [],
    searchInput: '',
    selectedSalary: '',
    selectedEmployment: [],
    isLoadingProfile: true,
    isLoadingJobs: true,
    isProfileFailure: false,
    isJobsFailure: false,
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobsList()
  }

  getProfileDetails = async () => {
    this.setState({isLoadingProfile: true, isProfileFailure: false})
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updateData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({profileData: updateData, isLoadingProfile: false})
    } else {
      this.setState({isProfileFailure: true, isLoadingProfile: false})
    }
  }

  getJobsList = async () => {
    this.setState({isLoadingJobs: true, isJobsFailure: false})
    const {searchInput, selectedEmployment, selectedSalary} = this.state
    const employmentStr = selectedEmployment.join(',')
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentStr}&minimum_package=${selectedSalary}&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedJobsData = data.jobs.map(job => ({
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        id: job.id,
        jobDescription: job.job_description,
        location: job.location,
        packagePerAnnum: job.package_per_annum,
        rating: job.rating,
        title: job.title,
      }))
      this.setState({jobsList: updatedJobsData, isLoadingJobs: false})
    } else {
      this.setState({isJobsFailure: true, isLoadingJobs: false})
    }
  }

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    this.getJobsList()
  }

  onSalaryChange = event => {
    this.setState({selectedSalary: event.target.value}, this.getJobsList)
  }

  onEmploymentChange = event => {
    const {value, checked} = event.target
    this.setState(prevState => {
      let updated = [...prevState.selectedEmployment]
      if (checked) {
        updated.push(value)
      } else {
        updated = updated.filter(item => item !== value)
      }
      return {selectedEmployment: updated}
    }, this.getJobsList)
  }

  onRetryProfile = () => {
    this.getProfileDetails()
  }

  onRetryJobs = () => {
    this.getJobsList()
  }

  onClickJobItem = id => {
    const {history} = this.props
    history.replace(`/jobs/${id}`)
  }

  renderProfile = () => {
    const {isLoadingProfile, profileData, isProfileFailure} = this.state
    if (isLoadingProfile) {
      return (
        <div data-testid="loader">
          <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
        </div>
      )
    }
    if (isProfileFailure) {
      return (
        <div className="failure-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
          />
          <p>We cannot seem to find the page you are looking for</p>
          <button type="button" onClick={this.onRetryProfile}>
            Retry
          </button>
        </div>
      )
    }
    return (
      <div className="profile-container">
        <div className="profile-figure-container">
          <img
            src={profileData.profileImageUrl}
            className="profile-image"
            alt="profile"
          />
        </div>
        <h1 className="rahul-heading">{profileData.name}</h1>
        <p>{profileData.shortBio}</p>
      </div>
    )
  }

  renderJobs = () => {
    const {isLoadingJobs, jobsList, isJobsFailure} = this.state
    if (isLoadingJobs) {
      return (
        <div data-testid="loader">
          <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
        </div>
      )
    }
    if (isJobsFailure) {
      return (
        <div className="failure-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
          />
          <p>We cannot seem to find the page you are looking for</p>
          <button type="button" onClick={this.onRetryJobs}>
            Retry
          </button>
        </div>
      )
    }
    if (jobsList.length === 0) {
      return (
        <div className="no-jobs-container">
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    }
    return (
      <ul className="jobs-list">
        {jobsList.map(job => (
          <li key={job.id} className="job-item">
            <button
              type="button"
              className="job-button"
              onClick={() => this.onClickJobItem(job.id)}
            >
              <div className="card">
                <div className="app-heading-rating-container">
                  <img
                    src={job.companyLogoUrl}
                    alt="similar job company logo"
                    className="app-image"
                  />
                  <div>
                    <h1 className="card-heading">{job.title}</h1>
                    <div className="rating-container">
                      <FaStar className="star" />
                      <p className="rating">{job.rating}</p>
                    </div>
                  </div>
                </div>
                <div className="location-shop-salary-container">
                  <div className="location-shop-container">
                    <MdLocationOn className="location-icon" />
                    <p className="location">{job.location}</p>
                    <FaFilter className="location-icon" />
                    <p className="freelance">{job.employmentType}</p>
                  </div>
                  <div>
                    <p className="salary-heading">{job.packagePerAnnum}</p>
                  </div>
                </div>
                <hr className="horizontal-line" />
                <p className="description">{job.jobDescription}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {employmentTypesList, salaryRangesList} = this.props
    return (
      <div>
        <Header />
        <div className="home-container">
          <div className="left-filters">
            {this.renderProfile()}
            <hr className="horizontal-line" />
            <h1>Type of Employment</h1>
            <ul className="employment-list">
              {employmentTypesList.map(item => (
                <li key={item.employmentTypeId}>
                  <input
                    id={item.employmentTypeId}
                    type="checkbox"
                    value={item.employmentTypeId}
                    onChange={this.onEmploymentChange}
                  />
                  <label htmlFor={item.employmentTypeId}>{item.label}</label>
                </li>
              ))}
            </ul>
            <hr className="horizontal-line" />
            <h1>Salary Range</h1>
            <ul className="salary-list">
              {salaryRangesList.map(salary => (
                <li key={salary.salaryRangeId}>
                  <input
                    id={salary.salaryRangeId}
                    type="radio"
                    name="salary"
                    value={salary.salaryRangeId}
                    onChange={this.onSalaryChange}
                  />
                  <label htmlFor={salary.salaryRangeId}>{salary.label}</label>
                </li>
              ))}
            </ul>
          </div>
          <div className="right-side-container">
            <div className="jobs-input-container">
              <input
                className="search-input"
                type="search"
                placeholder="Search"
                onChange={this.onChangeSearch}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-icon-button"
                onClick={this.onClickSearch}
              >
                <IoMdSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobs()}
          </div>
        </div>
      </div>
    )
  }
}

export default JobsRoute
