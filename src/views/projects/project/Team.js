import React from "react";
import { connect } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Button
} from "@material-ui/core";

const Team = (props) => {
  var {applicants, project, dispatch} = props

  return (
    <div>
      <h3>Assigned team</h3>
      <TableContainer component={Paper}>
        <Table aria-label="assigned team from applicants">
          <TableBody>
            {project.applicants_assigned.map((applicant, i) => 
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>{applicants[applicant]
                        ? applicants[applicant]['name']
                        : "undefined"    
                    }</b>
                </TableCell>
                <TableCell align="right">
                    <Button href={"/applicants/"+applicant} target="_blank" variant="contained">View</Button>
                </TableCell>
            </TableRow>
            )}

          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default connect((state) => {
    return {
        applicants: state.applicants.applicants,
    }
})(Team)