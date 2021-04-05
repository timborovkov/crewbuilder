import React from "react";
import { connect } from "react-redux";
import moment from "moment";
import { Line } from "react-chartjs-2";

import { Grid, Paper } from "@material-ui/core";

const Dashboard = ({ applicants, loadingApplicants }) => {
  if (loadingApplicants) return <h1>Loading...</h1>;

  var labels = [];
  var values = [];
  Object.values(applicants).map((item, index) => {
    const date_created = moment(
      new Date(item.date_created.seconds * 1000)
    ).format("DD.MM.YYYY");
    if (!labels.includes(date_created)) {
      labels.push(date_created);
      values.push(1);
    } else {
      values[values.length - 1] = values[values.length - 1] + 1;
    }
    return true;
  });

  const data = {
    labels: labels,
    datasets: [
      {
        label: "New applications daily",
        data: values,
        borderColor: "rgb(75, 192, 192)",
      },
    ],
  };

  return (
    <Grid container>
      <Grid item xs={12}>
        <Paper style={{ textAlign: "center", padding: 10 }}>
          <p>You currently have</p>
          <h1 style={{ margin: 0 }}>
            {Object.keys(applicants).length} applicants
          </h1>
        </Paper>
      </Grid>
      <Grid item xs={12} style={{ marginTop: 20 }}>
        <Line data={data} />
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
