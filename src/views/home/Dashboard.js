import React from "react";
import { connect } from "react-redux";

import { Grid, Button, Paper } from "@material-ui/core";

const Dashboard = ({ applicants, loadingApplicants }) => {
  if (loadingApplicants) return <h1>Loading...</h1>;
  return (
    <Grid container>
      <Grid item xs={12}>
        <Paper style={{textAlign:'center', padding: 10}}>
          <p>You currently have</p>
          <h1 style={{margin:0}}>{Object.keys(applicants).length} applicants</h1>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default connect((state) => {
  return {
    applicants: state.applicants.applicants,
    loadingApplicants: state.applicants.loadingApplicants,
  };
})(Dashboard);
