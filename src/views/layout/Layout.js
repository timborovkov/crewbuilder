// this Layout component wraps every page with the app header on top
// check out App.js to see how it's used

import React from 'react'

import logIn from '../../actions/logIn'
import FirebaseAuth from '../misc/FirebaseAuth'
import {
  HeaderFooterWrapper,
  Footer,
} from '../../styles/layout'

import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';

import { Link } from 'react-router-dom'

const Layout = ({children}) => (
  <HeaderFooterWrapper>

    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6">
          <Link to="/">Crewbuilder</Link>
        </Typography>
        <FirebaseAuth>
          { ({isLoading, error, auth}) => {
            if (isLoading) {
              return '...'
            }
            if (error) {
              return '⚠️ login error'
            }
            if (auth) {
              return <Link to={`/account`}>
                <span role="img" aria-label="account">👤</span>
              </Link>
            } else {
              return <a color="inherit" onClick={logIn}>Login</a>
            }
          }}
        </FirebaseAuth>
        <Link color="inherit" to="/search"><span role="img" aria-label="search">🔎</span></Link>
      </Toolbar>
    </AppBar>

    {children}

    <Footer>
      © {(new Date()).getFullYear()}
    </Footer>

  </HeaderFooterWrapper>
)

export default Layout
