import React from 'react'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'

import { connect } from 'react-redux'
import { loginUser } from '../../redux/actions/userActions'

const Home = (props) => {
  const {user, loading, error, signedIn, dispatch} = props

  if (loading) {
    return <p>Loading...</p>
  }
  
  if (error) {
    return <div>
      <h1>Error occured</h1>
    </div>
  }

  if (!signedIn) {
    return <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
      <Grid item xs={12}>
        <h1>Welcome to Crewbuilder</h1>
        <hr/>
        <h2>Log in or create a new business account</h2>
        <Button onClick={()=>dispatch(loginUser())} variant="contained" color="primary">Log in with Google</Button>
      </Grid>
    </Grid>
  } else {
    return (
      <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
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