import React from 'react';
import logIn from '../../actions/logIn'
import FirebaseAuth from '../misc/FirebaseAuth'
import {
  HomeLink,
} from '../../styles/links'
import {
  Footer,
} from '../../styles/layout'
import Button from '@material-ui/core/Button';
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types';
import AppBar from '@material-ui/core/AppBar';
import CssBaseline from '@material-ui/core/CssBaseline';
import Drawer from '@material-ui/core/Drawer';
import Hidden from '@material-ui/core/Hidden';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Toolbar from '@material-ui/core/Toolbar';
import { makeStyles, useTheme } from '@material-ui/core/styles';

import AccountCircle from '@material-ui/icons/AccountCircle';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import IconButton from '@material-ui/core/IconButton';
import MenuIcon from '@material-ui/icons/Menu';

import HomeIcon from '@material-ui/icons/Home';
import PeopleIcon from '@material-ui/icons/People';
import FolderIcon from '@material-ui/icons/Folder';
import WebIcon from '@material-ui/icons/Web';
import BusinessCenterIcon from '@material-ui/icons/BusinessCenter';
import ShareIcon from '@material-ui/icons/Share';
import ContactMailIcon from '@material-ui/icons/ContactMail';

const drawerWidth = 240;

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
  },
  drawer: {
    [theme.breakpoints.up('sm')]: {
      width: drawerWidth,
      flexShrink: 0,
    },
  },
  appBar: {
    [theme.breakpoints.up('sm')]: {
      width: `calc(100% - ${drawerWidth}px)`,
      marginLeft: drawerWidth,
    },
  },
  menuButton: {
    marginRight: theme.spacing(2),
    [theme.breakpoints.up('sm')]: {
      display: 'none',
    },
  },
  // necessary for content to be below app bar
  toolbar: theme.mixins.toolbar,
  drawerPaper: {
    width: drawerWidth,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing(3),
  },
}));

function Layout(props) {
  const { window, children } = props;
  const classes = useStyles();
  const theme = useTheme();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <div>
      <div className={classes.toolbar} />
      <List>
        <ListItem button key="Home" component={Link} to="/">
          <ListItemIcon><HomeIcon /></ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
        <FirebaseAuth>
            { ({isLoading, error, auth}) => {
              if (isLoading) {
                return ''
              }
              if (error) {
                return 'login error'
              }
              if (auth) {
                return <div>
                  <ListItem button key="Projects" component={Link} to="/projects">
                    <ListItemIcon><FolderIcon /></ListItemIcon>
                    <ListItemText primary="Projects" />
                  </ListItem>
                  <ListItem button key="Applicants" component={Link} to="/applicants">
                    <ListItemIcon><PeopleIcon /></ListItemIcon>
                    <ListItemText primary="Applicants" />
                  </ListItem>
                  <ListItem button key="Landing pages" component={Link} to="/landingpages">
                    <ListItemIcon><WebIcon /></ListItemIcon>
                    <ListItemText primary="Landing pages" />
                  </ListItem>
                  <ListItem button key="My Company" component={Link} to="/mycompany">
                    <ListItemIcon><BusinessCenterIcon /></ListItemIcon>
                    <ListItemText primary="My Company" />
                  </ListItem>
                  <ListItem button key="Open positions" component={Link} to="/openpositions">
                    <ListItemIcon><ContactMailIcon /></ListItemIcon>
                    <ListItemText primary="Open positions" />
                  </ListItem>
                  <ListItem button key="Promote listings" component={Link} to="/promote">
                    <ListItemIcon><ShareIcon /></ListItemIcon>
                    <ListItemText primary="Promote listings" />
                  </ListItem>
                </div>
              } else {
                return <ListItem button key="Login with Google" onClick={logIn}>
                <ListItemIcon><AccountCircle /></ListItemIcon>
                <ListItemText primary="Login with Google" />
              </ListItem>
              }
            }}
        </FirebaseAuth>
      </List>
    </div>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
    <div className={classes.root}>
      <CssBaseline />
      <AppBar position="fixed" className={classes.appBar}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            className={classes.menuButton}
          >
            <MenuIcon />
          </IconButton>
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
                  return <Button color="inherit" onClick={logIn}><AccountCircle/></Button>
                }
              }}
            </FirebaseAuth>
          </div>
        </Toolbar>
      </AppBar>
      <nav className={classes.drawer} aria-label="side menu">
        {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
        <Hidden smUp implementation="css">
          <Drawer
            container={container}
            variant="temporary"
            anchor={theme.direction === 'rtl' ? 'right' : 'left'}
            open={mobileOpen}
            onClose={handleDrawerToggle}
            classes={{
              paper: classes.drawerPaper,
            }}
            ModalProps={{
              keepMounted: true, // Better open performance on mobile.
            }}
          >
            {drawer}
          </Drawer>
        </Hidden>
        <Hidden xsDown implementation="css">
          <Drawer
            classes={{
              paper: classes.drawerPaper,
            }}
            variant="permanent"
            open
          >
            {drawer}
          </Drawer>
        </Hidden>
      </nav>
      <main className={classes.content}>
        <div className={classes.toolbar} />
        {children}
        <Footer>
          Copyright © Nyxone Capital Oy {(new Date()).getFullYear()}
        </Footer>
      </main>
    </div>
  );
}

Layout.propTypes = {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window: PropTypes.func,
};

export default Layout;