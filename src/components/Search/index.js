import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {HiOutlineSearch} from 'react-icons/hi'

import Header from '../Header'
import Loader from '../Loader'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Search extends Component {
  state = {
    searchInput: '',
    searchValue: '',
    moviesList: [],
    apiStatus: apiStatusConstants.initial,
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    const {searchInput} = this.state
    if (searchInput.trim() !== '') {
      this.setState({searchValue: searchInput}, this.getSearchResults)
    }
  }

  getSearchResults = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/movies-app/movies?search=${searchInput}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedList = data.results.map(movie => ({
        id: movie.id,
        posterPath: movie.poster_path,
        title: movie.title,
      }))
      this.setState({
        moviesList: updatedList,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderContent = () => {
    const {apiStatus, moviesList, searchValue} = this.state

    if (apiStatus === apiStatusConstants.inProgress) {
      return <Loader />
    }

    if (apiStatus === apiStatusConstants.failure) {
      return (
        <div className="search-message-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/movies-app/alert-triangle-img.png"
            alt="failure view"
            className="search-status-image"
          />
          <h1 className="search-status-heading">
            Something went wrong. Please try again
          </h1>
          <button
            type="button"
            className="try-again-button"
            onClick={this.getSearchResults}
          >
            Try Again
          </button>
        </div>
      )
    }

    if (apiStatus === apiStatusConstants.success) {
      if (moviesList.length === 0) {
        return (
          <div className="search-message-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/movies-app/no-movies-img.png"
              alt="no movies"
              className="search-status-image"
            />
            <p className="search-status-text">
              Your search for {searchValue} did not find any matches.
            </p>
          </div>
        )
      }
      return (
        <ul className="search-results-list">
          {moviesList.map(movie => (
            <li key={movie.id} className="search-result-item">
              <Link to={`/movies/${movie.id}`}>
                <img
                  src={movie.posterPath}
                  alt={movie.title}
                  className="search-result-image"
                />
              </Link>
            </li>
          ))}
        </ul>
      )
    }

    return null
  }

  render() {
    const {searchInput} = this.state
    return (
      <div className="search-container">
        <Header />
        <div className="search-bar-container">
          <input
            type="search"
            value={searchInput}
            onChange={this.onChangeSearchInput}
            placeholder="Search"
            className="search-input"
          />
          <button
            type="button"
            data-testid="searchButton"
            className="search-icon-button"
            onClick={this.onClickSearch}
          >
            <HiOutlineSearch className="search-icon" />
          </button>
        </div>
        {this.renderContent()}
      </div>
    )
  }
}

export default Search
