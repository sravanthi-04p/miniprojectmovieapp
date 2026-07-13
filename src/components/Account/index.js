import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const Account = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <div className="account-container">
      <Header />
      <div className="account-content">
        <h1 className="account-heading">Account</h1>
        <div className="account-details">
          <div className="account-row">
            <p className="account-label">Member ship</p>
            <p className="account-value">username@gmail.com</p>
          </div>
          <hr className="account-divider" />
          <div className="account-row">
            <p className="account-label">Password</p>
            <p className="account-value">********</p>
          </div>
          <hr className="account-divider" />
          <div className="account-row">
            <p className="account-label">Plan details </p>
            <p className="account-value">Premium</p>
          </div>
          <p className="account-value">Ultra HD</p>
        </div>
        <button type="button" className="logout-button" onClick={onClickLogout}>
          Logout
        </button>
      </div>
      <Footer />
    </div>
  )
}

export default withRouter(Account)
