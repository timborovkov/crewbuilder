import React from "react";
import { connect } from "react-redux";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
} from "@material-ui/core";
import moment from "moment";

const Overview = (props) => {
  const { project, skills, languages, applicants, loadingApplicants } = props;

  var skills_required = [];
  for (const key in project.skills_required) {
    if (project.skills_required.hasOwnProperty(key)) {
      skills_required.push(
        <li key={key}>{skills[project.skills_required[key]].title}</li>
      );
    }
  }

  var languages_required = [];
  for (const key in project.languages_required) {
    if (project.languages_required.hasOwnProperty(key)) {
      languages_required.push(
        <li key={key}>{languages[project.languages_required[key]].title}</li>
      );
    }
  }

  if (loadingApplicants) {
    return <h1>Loading...</h1>;
  } else {
    var averageCostPerHour = 0;
    const amountOfApplicants = project.applicants_assigned.length;
    project.applicants_assigned.map((applicant, i) => {
      averageCostPerHour =
        averageCostPerHour + parseInt(applicants[applicant].hourly_billing);
      return true;
    });
    averageCostPerHour = Math.round(averageCostPerHour / amountOfApplicants);
    return (
      <div>
        <TableContainer component={Paper}>
          <Table aria-label="simple table">
            <TableBody>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Project name</b>
                </TableCell>
                <TableCell align="right">{project.name}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Hours per month</b>
                </TableCell>
                <TableCell align="right">{project.hours_per_month} h</TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Hourly billing</b>
                </TableCell>
                <TableCell align="right">
                  {project.hourly_billing} € VAT 0%
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Average hourly profit</b>
                </TableCell>
                <TableCell align="right">
                  {project.hourly_billing - averageCostPerHour} € VAT 0%
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Estimated monthly billing</b>
                </TableCell>
                <TableCell align="right">
                  {project.hourly_billing * project.hours_per_month} € VAT 0%
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Estimated monthly profit</b>
                </TableCell>
                <TableCell align="right">
                  {project.hourly_billing * project.hours_per_month -
                    averageCostPerHour * project.hours_per_month}{" "}
                  € VAT 0%
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Timeline</b>
                </TableCell>
                <TableCell align="right">
                  {moment(project.start_date).format("DD.MM.YYYY")}-
                  {!project.no_end_date
                    ? moment(project.end_date).format("DD.MM.YYYY")
                    : "no end date"}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Required skills</b>
                </TableCell>
                <TableCell align="right">
                  <ul style={{ listStyle: "none" }}>{skills_required}</ul>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Required languages</b>
                </TableCell>
                <TableCell align="right">
                  <ul style={{ listStyle: "none" }}>{languages_required}</ul>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell component="th" scope="row">
                  <b>Required experience</b>
                </TableCell>
                <TableCell align="right">
                  {project.required_experience} years
                </TableCell>
              </TableRow>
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
})(Overview);
