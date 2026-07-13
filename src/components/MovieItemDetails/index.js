import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import Header from '../Header'
import Footer from '../Footer'
import Loader from '../Loader'
import FailureView from '../FailureView'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const convertRuntime = minutes => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}

const getYear = dateString => new Date(dateString).getFullYear()

class MovieItemDetails extends Component {
  state = {
    movieDetails: null,
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getMovieDetails()
  }

  getMovieDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/movies-app/movies/${id}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const movie = data.movie_details
      const updatedMovie = {
        id: movie.id,
        backdropPath: movie.backdrop_path,
        posterPath: movie.poster_path,
        title: movie.title,
        overview: movie.overview,
        adult: movie.adult,
        runtime: movie.runtime,
        releaseDate: movie.release_date,
        budget: movie.budget,
        voteAverage: movie.vote_average,
        voteCount: movie.vote_count,
        genres: movie.genres,
        spokenLanguages: movie.spoken_languages,
        similarMovies: movie.similar_movies.map(similar => ({
          id: similar.id,
          posterPath: similar.poster_path,
          title: similar.title,
        })),
      }
      this.setState({
        movieDetails: updatedMovie,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {movieDetails} = this.state
    const {
      title,
      overview,
      adult,
      runtime,
      releaseDate,
      budget,
      voteAverage,
      voteCount,
      genres,
      spokenLanguages,
      similarMovies,
      backdropPath,
    } = movieDetails

    return (
      <div className="movie-details-container">
        <div
          className="details-banner"
          style={{backgroundImage: `url(${backdropPath})`}}
        >
          <Header />
          <div className="details-banner-content">
            <h1 className="movie-title">{title}</h1>
            <div className="movie-meta">
              <p className="movie-meta-text">{adult ? 'A' : 'U/A'}</p>
              <p className="movie-meta-text">{convertRuntime(runtime)}</p>
              <p className="movie-meta-text">{getYear(releaseDate)}</p>
            </div>
            <p className="movie-overview">{overview}</p>
            <button type="button" className="play-button">
              Play
            </button>
          </div>
        </div>

        <div className="details-section">
          <div className="details-column">
            <h1 className="details-heading">genres</h1>
            <ul className="details-list">
              {genres.map(genre => (
                <li key={genre.id} className="details-list-item">
                  <p>{genre.name}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="details-column">
            <h1 className="details-heading">Audio Available</h1>
            <ul className="details-list">
              {spokenLanguages.map(language => (
                <li key={language.id} className="details-list-item">
                  <p>{language.english_name}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="details-column">
            <h1 className="details-heading">Rating Count</h1>
            <p>{voteCount}</p>
            <h1 className="details-heading">Rating Average</h1>
            <p>{voteAverage}</p>
          </div>

          <div className="details-column">
            <h1 className="details-heading">Budget</h1>
            <p>{budget}</p>
            <h1 className="details-heading">Release Date</h1>
            <p>{releaseDate}</p>
          </div>
        </div>

        <div className="similar-movies-section">
          <h1 className="details-heading">More like this</h1>
          <ul className="similar-movies-list">
            {similarMovies.map(movie => (
              <li key={movie.id} className="similar-movie-item">
                <Link to={`/movies/${movie.id}`}>
                  <img
                    src={movie.posterPath}
                    alt={movie.title}
                    className="similar-movie-image"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Footer />
      </div>
    )
  }

  render() {
    const {apiStatus} = this.state
    return (
      <div className="movie-item-details-route">
        {apiStatus === apiStatusConstants.inProgress && (
          <>
            <Header />
            <Loader />
          </>
        )}
        {apiStatus === apiStatusConstants.failure && (
          <>
            <Header />
            <FailureView onRetry={this.getMovieDetails} />
          </>
        )}
        {apiStatus === apiStatusConstants.success && this.renderSuccessView()}
      </div>
    )
  }
}

export default MovieItemDetails
