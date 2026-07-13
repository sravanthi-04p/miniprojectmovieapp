import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Loader from '../Loader'

import Header from '../Header'
import Footer from '../Footer'

import FailureView from '../FailureView'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const sliderSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 4,
}

const convertMovie = movie => ({
  id: movie.id,
  backdropPath: movie.backdrop_path,
  posterPath: movie.poster_path,
  name: movie.title,
  overview: movie.overview,
})

class Home extends Component {
  state = {
    trendingList: [],
    trendingStatus: apiStatusConstants.initial,
    originalsList: [],
    originalsStatus: apiStatusConstants.initial,
    bannerMovie: null,
  }

  componentDidMount() {
    this.getTrendingMovies()
    this.getOriginals()
  }

  getTrendingMovies = async () => {
    this.setState({trendingStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/movies-app/trending-movies'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedList = data.results.map(convertMovie)
      this.setState({
        trendingList: updatedList,
        trendingStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({trendingStatus: apiStatusConstants.failure})
    }
  }

  getOriginals = async () => {
    this.setState({originalsStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/movies-app/originals'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedList = data.results.map(convertMovie)
      const randomIndex = Math.floor(Math.random() * updatedList.length)
      this.setState({
        originalsList: updatedList,
        originalsStatus: apiStatusConstants.success,
        bannerMovie: updatedList[randomIndex],
      })
    } else {
      this.setState({originalsStatus: apiStatusConstants.failure})
    }
  }

  renderBanner = () => {
    const {bannerMovie} = this.state
    if (bannerMovie === null) {
      return null
    }
    return (
      <div
        className="banner-container"
        style={{
          backgroundImage: `url(${bannerMovie.backdropPath})`,
        }}
      >
        <Header />
        <div className="banner-content">
          <h1 className="banner-title">{bannerMovie.name}</h1>
          <p className="banner-description">{bannerMovie.overview}</p>
          <button type="button" className="play-button">
            Play
          </button>
        </div>
      </div>
    )
  }

  renderTrendingSection = () => {
    const {trendingStatus, trendingList} = this.state
    switch (trendingStatus) {
      case apiStatusConstants.failure:
        return <FailureView onRetry={this.getTrendingMovies} />
      case apiStatusConstants.success:
        return (
          <div className="slider-section">
            <h1 className="section-heading">Trending Now</h1>
            <Slider {...sliderSettings}>
              {trendingList.map(movie => (
                <Link to={`/movies/${movie.id}`} key={movie.id}>
                  <img
                    className="slider-image"
                    src={movie.posterPath}
                    alt={movie.name}
                  />
                </Link>
              ))}
            </Slider>
          </div>
        )
      default:
        return null
    }
  }

  renderOriginalsSection = () => {
    const {originalsStatus, originalsList} = this.state
    switch (originalsStatus) {
      case apiStatusConstants.failure:
        return <FailureView onRetry={this.getOriginals} />
      case apiStatusConstants.success:
        return (
          <div className="slider-section">
            <h1 className="section-heading">Originals</h1>
            <Slider {...sliderSettings}>
              {originalsList.map(movie => (
                <Link to={`/movies/${movie.id}`} key={movie.id}>
                  <img
                    className="slider-image"
                    src={movie.posterPath}
                    alt={movie.name}
                  />
                </Link>
              ))}
            </Slider>
          </div>
        )
      default:
        return null
    }
  }

  render() {
    const {trendingStatus, originalsStatus} = this.state
    const isLoading =
      trendingStatus === apiStatusConstants.inProgress ||
      originalsStatus === apiStatusConstants.inProgress

    if (isLoading) {
      return (
        <div className="home-container">
          <Header />
          <Loader />
        </div>
      )
    }

    return (
      <div className="home-container">
        {this.renderBanner()}
        {this.renderTrendingSection()}
        {this.renderOriginalsSection()}
        <Footer />
      </div>
    )
  }
}

export default withRouter(Home)
