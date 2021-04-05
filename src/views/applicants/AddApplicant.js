import React from "react";

import {
  Grid,
  Button,
  IconButton,
  Switch,
  FormControlLabel,
} from "@material-ui/core";
import ArrowBack from "@material-ui/icons/ArrowBack";

import { connect } from "react-redux";
import { Link, withRouter } from "react-router-dom";
import { createNewApplicant } from "../../redux/actions/applicantsActions";

import BasicInfo from "./applicant_form/BasicInfo";
import PositionAppliedTo from "./applicant_form/PositionAppliedTo";
import UploadCV from "./applicant_form/UploadCV";
import PickSkills from "./applicant_form/PickSkills";
import PickLanguages from "./applicant_form/PickLanguages";
import Experience from "./applicant_form/Experience";
import Education from "./applicant_form/Education";
import Portfolio from "./applicant_form/Portfolio";

const AddApplicant = (props) => {
  var {
    user,
    new_applicant,
    new_portfolio,
    new_experience,
    new_education,
    positions,
    skills,
    languages,
    uploadingCV,
    uploadingCVStatus,
    loadingUser,
    loadingCompany,
    hasCompany,
    dispatch,
  } = props;

  if (loadingUser || loadingCompany) {
    return <h1>Loading...</h1>;
  } else {
    if (hasCompany) {
      return (
        <div>
          <Grid container>
            <Grid item xs={12}>
              <IconButton aria-label="back" to="/applicants" component={Link}>
                <ArrowBack fontSize="large" />
              </IconButton>
            </Grid>
          </Grid>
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
            <Grid item xs={12} style={{ paddingTop: 20 }}>
              <h1>Create applicant</h1>
            </Grid>

            <Grid item xs={12}>
              <BasicInfo dispatch={dispatch} new_applicant={new_applicant} />
            </Grid>
            <Grid item xs={12}>
              <PositionAppliedTo
                dispatch={dispatch}
                new_applicant={new_applicant}
                positions={positions}
              />
            </Grid>
            <Grid item xs={12}>
              <UploadCV
                dispatch={dispatch}
                new_applicant={new_applicant}
                uploadingCV={uploadingCV}
                uploadingCVStatus={uploadingCVStatus}
              />
            </Grid>
            <Grid item xs={12}>
              <PickSkills
                dispatch={dispatch}
                new_applicant={new_applicant}
                skills={skills}
              />
            </Grid>
            <Grid item xs={12}>
              <PickLanguages
                dispatch={dispatch}
                new_applicant={new_applicant}
                languages={languages}
              />
            </Grid>
            <Grid item xs={12}>
              <Experience
                dispatch={dispatch}
                new_applicant={new_applicant}
                new_experience={new_experience}
              />
            </Grid>
            <Grid item xs={12}>
              <Education
                dispatch={dispatch}
                new_applicant={new_applicant}
                new_education={new_education}
              />
            </Grid>
            <Grid item xs={12}>
              <Portfolio
                dispatch={dispatch}
                new_applicant={new_applicant}
                new_portfolio={new_portfolio}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={new_applicant.createdManually}
                    onChange={(e) =>
                      dispatch({
                        type: "NEW_APPLICANT_CHANGE",
                        payload: { createdManually: e.target.checked },
                      })
                    }
                    color="primary"
                  />
                }
                label="Don't send notification email"
              />
            </Grid>
            <Grid item xs={12} style={{ paddingTop: 20, paddingBottom: 20 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => {
                  dispatch(createNewApplicant(new_applicant, user));
                  alert("New applicant created");
                }}
              >
                Create applicant
              </Button>
            </Grid>
          </Grid>
        </div>
      );
    } else {
      return (
        <h1>
          You need to create or join company before creating new applicants
        </h1>
      );
    }
  }
};

export default withRouter(
  connect((state) => {
    return {
      user: state.user.user,
      new_applicant: state.applicants.new_applicant,
      new_experience: state.applicants.new_experience,
      new_education: state.applicants.new_education,
      new_portfolio: state.applicants.new_portfolio,
      positions: state.openpositions.positions,
      loadingUser: state.user.loadingUser,
      loadingCompany: state.user.loadingCompany,
      hasCompany: state.company.userHasCompany,
      uploadingCV: state.applicants.uploadingCV,
      uploadingCVStatus: state.applicants.uploadingCVStatus,
      skills: state.project.skills,
      languages: state.project.languages,
    };
  })(AddApplicant)
);
