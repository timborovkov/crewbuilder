import React from "react";

import {
  Grid,
  Button
} from "@material-ui/core";

import { connect } from "react-redux";
import { loginUser } from "../../redux/actions/userActions";

import Dashboard from './Dashboard';

const Home = (props) => {
  const { user, loading, error, signedIn, dispatch } = props;

  if (loading) return <h1>Loading...</h1>;

  if (error) return (
    <div>
      <h1>Error occured</h1>
    </div>
  );

  if (!signedIn) {
    return (
      <Grid
        container
        spacing={3}
        style={{
          maxWidth: 800,
          paddingBottom: 100,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <Grid item xs={12}>
          <h1>Welcome to Crewbuilder</h1>
          <hr />
          <h2>Log in or create a new business account</h2>
          <Button
            onClick={() => dispatch(loginUser())}
            variant="contained"
            color="primary"
          >
            Log in with Google
          </Button>
        </Grid>
      </Grid>
    );
  } else {
    return (
      <Grid
        container
        spacing={3}
        style={{
          maxWidth: 800,
          paddingBottom: 100,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <Grid item xs={12}>
          <h1>Welcome {user.displayName}</h1>
          <Dashboard />
        </Grid>
      </Grid>
    );
  }
};

export default connect((state) => {
  return {
    user: state.user.user,
    signedIn: state.user.userSignedIn,
    loading: state.user.loadingUser,
    error: state.user.error,
  };
})(Home);
