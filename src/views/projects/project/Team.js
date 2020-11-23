import React from "react";
import { connect } from "react-redux";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Button,
  IconButton
} from "@material-ui/core";

import DeleteIcon from '@material-ui/icons/Delete';

function MatchPercent(props) {
  var { project, applicant } = props;
  var match = 0;
  var skillsTotal = 0;
  var skillsMatch = 0;
  var languagesTotal = 0;
  var languagesMatch = 0;

  skillsTotal = project.skills_required.length;
  project.skills_required.forEach((skill) => {
    if (applicant.skills.includes(skill)) {
      skillsMatch++;
    }
  });

  languagesTotal = project.languages_required.length;
  project.languages_required.forEach((language) => {
    if (applicant.languages.includes(language)) {
      languagesMatch++;
    }
  });

  match =
    ((skillsMatch / skillsTotal + languagesMatch / languagesTotal) / 2) * 100;

  return match + " %";
}

const Team = (props) => {
  const {
    applicants,
    project,
    loadingApplicants,
  } = props;

  if (loadingApplicants) {
    return <h1>Loading...</h1>;
  } else {
    return (
      <div>
        <h3>Assigned team</h3>
        <TableContainer component={Paper}>
          <Table aria-label="assigned team from applicants">
            <TableBody>
              {project.applicants_assigned.map((applicant, i) => (
                <TableRow key={i}>
                  <TableCell component="th" scope="row">
                    <b>
                      {applicants[applicant]
                        ? <div>{applicants[applicant]["name"]} <br/> {applicants[applicant]["hourly_billing"] + " € / h VAT 0%"}</div>
                        : "undefined"}
                    </b>
                  </TableCell>
                  <TableCell align="right">
                    <p style={{ display: "inline", marginLeft: 10 }}>
                      Match:{" "}
                      <MatchPercent
                        applicant={applicants[applicant]}
                        project={project}
                      />
                      {" "}
                    </p>
                    <p style={{ display: "inline" }}>
                      {project.required_experience <=
                      applicants[applicant].experience_in_years
                        ? "Has enough experience."
                        : "Not enough experience."}
                    </p>
                    <Button
                      href={"/applicants/" + applicant}
                      target="_blank"
                      variant="contained"
                      style={{ marginLeft: 10 }}
                    >
                      View
                    </Button>
                    <IconButton aria-label="delete" style={{ marginLeft: 10 }}>
                        <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    );
  }
};

export default connect((state) => {
  return {
    applicants: state.applicants.applicants,
    loadingApplicants: state.applicants.loadingApplicants,
  };
})(Team);
