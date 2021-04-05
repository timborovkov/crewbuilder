import React from "react";
import { connect } from "react-redux";
import {addApplicantToProject, removeApplicantFromProject} from '../../../redux/actions/projectActions';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Button,
  IconButton,
  Fab,
  Grid,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@material-ui/core";
import Autocomplete from '@material-ui/lab/Autocomplete';

import AddIcon from "@material-ui/icons/Add";
import DeleteIcon from "@material-ui/icons/Delete";

const MatchPercent = (project, applicant) => {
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
};

const AddToTeamDialog = ({ open, handleOpen, handleClose, applicants, project, addToProject }) => {
  const applicants_keys = Object.keys(applicants);
  const [value, setValue] = React.useState(applicants_keys[0]);
  const [inputValue, setInputValue] = React.useState('');
  return (
    <Dialog open={open} onClose={handleClose} fullWidth>
      <DialogTitle>Add to the team</DialogTitle>
      <DialogContent>
        <Autocomplete
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
          inputValue={inputValue}
          onInputChange={(event, newInputValue) => {
            setInputValue(newInputValue);
          }}
          options={applicants_keys}
          getOptionLabel={(applicant_key) => `${applicants[applicant_key].name} (${MatchPercent(project, applicants[applicant_key])})`}
          renderInput={(params) => <TextField {...params} label="Find applicant" variant="outlined" />}
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="primary">
          Cancel
        </Button>
        <Button onClick={()=>{
          addToProject(value);
          handleClose();
        }} color="primary">
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const Team = (props) => {
  const { user, applicants, project, loadingApplicants, projectId, dispatch } = props;

  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const addToProject = (applicantId) => {
    dispatch(addApplicantToProject(user, projectId, project, applicantId));
  }

  const removeFromProject = (applicantId) => {
    dispatch(removeApplicantFromProject(user, projectId, project, applicantId));
  }

  if (loadingApplicants) return <h1>Loading...</h1>;

  return (
    <>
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
        <Grid item xs={7}>
          <h3>Assigned team</h3>
        </Grid>
        <Grid item xs={5}>
          <Fab
            color="primary"
            aria-label="add"
            style={{ float: "right", marginTop: 10, marginBottom: 10 }}
            onClick={handleOpen}
          >
            <AddIcon />
          </Fab>
        </Grid>
        <Grid item xs={12}>
          <TableContainer component={Paper}>
            <Table aria-label="assigned team from applicants">
              <TableBody>
                {project.applicants_assigned.map((applicant, i) => (
                  <TableRow key={i}>
                    <TableCell component="th" scope="row">
                      <b>
                        {applicants[applicant] ? (
                          <div>
                            {applicants[applicant]["name"]} <br />{" "}
                            {applicants[applicant]["hourly_billing"] +
                              " € / h VAT 0%"}
                          </div>
                        ) : (
                          "undefined"
                        )}
                      </b>
                    </TableCell>
                    <TableCell align="right">
                      <p style={{ display: "inline", marginLeft: 10 }}>
                        Match: {" "}
                        {MatchPercent(project, applicants[applicant])}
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
                      <IconButton
                        aria-label="delete"
                        style={{ marginLeft: 10 }}
                        onClick={()=>{
                          removeFromProject(applicant)
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
      <AddToTeamDialog
        open={open}
        handleClose={handleClose}
        handleOpen={handleOpen}
        applicants={applicants}
        project={project}
        addToProject={addToProject}
      />
    </>
  );
};

export default connect((state) => {
  return {
    applicants: state.applicants.applicants,
    loadingApplicants: state.applicants.loadingApplicants,
  };
})(Team);
