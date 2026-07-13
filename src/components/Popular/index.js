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

class Popular extends Component {
  state = {
    popularList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getPopularMovies()
  }

  getPopularMovies = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/movies-app/popular-movies'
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
        popularList: updatedList,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderContent = () => {
    const {apiStatus, popularList} = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return <Loader />
      case apiStatusConstants.failure:
        return <FailureView onRetry={this.getPopularMovies} />
      case apiStatusConstants.success:
        return (
          <ul className="popular-list">
            {popularList.map(movie => (
              <li key={movie.id} className="popular-item">
                <Link to={`/movies/${movie.id}`}>
                  <img
                    src={movie.posterPath}
                    alt={movie.title}
                    className="popular-image"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )
      default:
        return null
    }
  }

  render() {
    return (
      <div className="popular-container">
        <Header />
        {this.renderContent()}
        <Footer />
      </div>
    )
  }
}

export default Popular
