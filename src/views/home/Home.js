import React, { useEffect } from 'react'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'

import logIn from '../../actions/logIn'

import { connect } from 'react-redux'
import { fetchUser } from '../../redux/actions/userActions'

const Home = (props) => {
  const {user, loading, error, signedIn} = props

  useEffect(() => {
    props.dispatch(fetchUser())
  }, [])

  if (loading) {
    return <p>Loading...</p>
  }
  
  if (error) {
    return <div>
      <h1>{error}</h1>
    </div>
  }

  if (!signedIn) {
    return <div>
      <h2>Log in or create new account</h2>
      <Button onClick={logIn} variant="contained" color="primary">Log in with Google</Button>
    </div>
  }

  if (user) {
    return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
          <h1>Welcome {user.displayName}</h1>
      </Grid>
    </Grid>
    )
  }
}

export default connect((state) => {
  return {
    user: state.user.user,
    signedIn: state.user.userSignedIn,
    loading: state.user.loadingUser,
    error: state.user.error,
  }
})(Home)
