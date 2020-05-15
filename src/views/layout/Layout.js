// this Layout component wraps every page with the app header on top
// check out App.js to see how it's used

import React from 'react'

import logIn from '../../actions/logIn'
import FirebaseAuth from '../misc/FirebaseAuth'
import {
  HeaderFooterWrapper,
  Footer,
} from '../../styles/layout'
import {
  HomeLink,
} from '../../styles/links'

import Button from '@material-ui/core/Button';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';

import SearchIcon from '@material-ui/icons/Search';
import AccountCircle from '@material-ui/icons/AccountCircle';

import { Link } from 'react-router-dom'

const Layout = ({children}) => (
  <HeaderFooterWrapper>

    <AppBar position="static">
      <Toolbar>
        <HomeLink to="/">
          Crewbuilder
        </HomeLink>
        <div style={{position:"absolute",right:0}}>
          <FirebaseAuth>
            { ({isLoading, error, auth}) => {
              if (isLoading) {
                return ''
              }
              if (error) {
                return 'login error'
              }
              if (auth) {
                return <Button color="inherit" to={`/account`} component={Link}><AccountCircle/></Button>
              } else {
                return <a color="inherit" onClick={logIn}><AccountCircle/></a>
              }
            }}
          </FirebaseAuth>
          <Button color="inherit" component={Link} to={"/search"}><SearchIcon /></Button>
        </div>
      </Toolbar>
    </AppBar>

    {children}

    <Footer>
      © {(new Date()).getFullYear()}
    </Footer>

  </HeaderFooterWrapper>
)

export default Layout
