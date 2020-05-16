import React from 'react'

import {
  Page,
} from '../../styles/layout'

import Grid from '@material-ui/core/Grid';

import logIn from '../../actions/logIn'
import FirebaseAuth from '../misc/FirebaseAuth'

const Home = () => (
  <Page>
      <FirebaseAuth>
        { ({isLoading, error, auth}) => {
          if (isLoading) {
            return <p>loading...</p>
          }
  
          if (error) {
            return <div>
              <h1>{error}</h1>
            </div>
          }
  
          if (!auth) {
            return <div>
              <p>Log in to see your account</p>
              <button onClick={logIn}>Log in</button>
            </div>
          }
  
          return <div>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                  <h1>Welcome {auth.displayName}</h1>
              </Grid>
            </Grid>
          </div>
        }}
      </FirebaseAuth>
  </Page>
)

export default Home
