import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { Fab, Grid, AppBar, Tabs, Tab } from "@material-ui/core";
import { Add } from "@material-ui/icons";
import { Link, withRouter } from "react-router-dom";
import ApplicantBoard from "./Board";
import ApplicantList from "./List";
import ApplicantFilters from "./ApplicantFilters";
import ExportCSV from './export/exportButton';

const Applicants = (props) => {
  var {
    applicants,
    skills,
    languages,
    hasCompany,
    loadingApplicants,
    loadingCompany,
    loadingUser,
    dispatch,
  } = props;

  const [filteredApplicants, setFilteredApplicants] = useState({});

  useEffect(() => {
    setFilteredApplicants(applicants);
  }, [applicants]);

  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  if (loadingApplicants || loadingUser || loadingCompany) return <h1>Loading...</h1>;
  if (hasCompany) {
    return (
      <div>
        <Grid
          container
          spacing={3}
          style={{
            maxWidth: 1100,
            paddingBottom: 100,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <Grid item xs={7}>
            <h1>Team</h1>
          </Grid>
          <Grid item xs={3}>
            <div style={{ float: "right", marginTop: 20 }}>
              <ExportCSV csvData={applicants} />
            </div>
          </Grid>
          <Grid item xs={2}>
            <Fab
              color="primary"
              aria-label="add"
              style={{ float: "right", marginTop: 10 }}
              to="/applicants/new"
              component={Link}
            >
              <Add />
            </Fab>
          </Grid>
          <Grid item xs={12}>
            <ApplicantFilters
              applicants={applicants}
              setFilteredApplicants={setFilteredApplicants}
              skills={skills}
              languages={languages}
            />
          </Grid>
          <Grid item xs={12}>
            <AppBar position="static">
              <Tabs value={tabValue} onChange={handleTabChange}>
                <Tab label="Board view" id="board" aria-controls="board" />
                <Tab label="List view" id="list" aria-controls="list" />
              </Tabs>
            </AppBar>
          </Grid>
          <Grid item xs={12} hidden={tabValue !== 0}>
            <ApplicantBoard
              applicants={filteredApplicants}
              dispatch={dispatch}
            />
          </Grid>
          <Grid item xs={12} hidden={tabValue !== 1}>
              <ApplicantList applicants={filteredApplicants} />
          </Grid>
        </Grid>
      </div>
    );
  } else {
    return (
      <h1>You need to create or join company before viewing applicants</h1>
    );
  }
};

export default withRouter(
  connect((state) => {
    return {
      applicants: state.applicants.applicants,
      skills: state.project.skills,
      languages: state.project.languages,
      loadingApplicants: state.applicants.loadingApplicants,
      loadingUser: state.user.loadingUser,
      loadingCompany: state.company.loadingCompany,
      hasCompany: state.company.userHasCompany,
    };
  })(Applicants)
);
