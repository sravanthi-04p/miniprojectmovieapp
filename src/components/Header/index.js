import {Link, useHistory} from 'react-router-dom'
import {FaGoogle} from 'react-icons/fa'
import {HiOutlineSearch} from 'react-icons/hi'

import './index.css'

const Header = () => {
  const history = useHistory()

  const onClickSearch = () => {
    history.push('/search')
  }

  return (
    <nav className="header">
      <Link to="/">
        <img
          className="website-logo"
          src="https://assets.ccbp.in/frontend/react-js/movies-app/website-logo-img.png"
          alt="website logo"
        />
      </Link>
      <ul className="nav-list">
        <li className="nav-item">
          <Link className="nav-link" to="/">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/popular">
            Popular
          </Link>
        </li>
      </ul>
      <div className="header-icons">
        <button
          type="button"
          data-testid="searchButton"
          className="icon-button"
          onClick={onClickSearch}
        >
          <HiOutlineSearch className="header-icon" />
        </button>
        <FaGoogle className="header-icon" />
        <Link to="/account">
          <img
            className="profile-image"
            src="https://assets.ccbp.in/frontend/react-js/movies-app/profile-img.png"
            alt="profile"
          />
        </Link>
      </div>
    </nav>
  )
}

export default Header
