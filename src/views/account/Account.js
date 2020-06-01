import React from 'react'

import Error from '../misc/Error'
import Profile from './Profile'

import Button from '@material-ui/core/Button';

import { connect } from 'react-redux'
import { loginUser } from '../../redux/actions/userActions'

const Account = (props) => {
  const {user, loading, error, signedIn, dispatch} = props

  if (loading) {
    return <p>loading...</p>
  }

  if (error) {
    return <Error error={error} />
  }

  if (!signedIn) {
    return <div>
      <p>Log in to see your account</p>
      <Button onClick={()=>dispatch(loginUser())} variant="contained" color="primary">Log in with Google</Button>
    </div>
  }

  return <div>
    <Profile user={user} dispatch={dispatch} />
  </div>
}

export default connect((state) => {
  return {
    user: state.user.user,
    signedIn: state.user.userSignedIn,
    loading: state.user.loadingUser,
    error: state.user.error,
  }
})(Account)
