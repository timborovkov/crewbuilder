import React from "react";

import {
  Grid,
  ListItemText,
  ListItem,
  List,
  ListItemSecondaryAction,
  IconButton,
  Paper
} from "@material-ui/core";
import KeyboardArrowRightIcon from "@material-ui/icons/KeyboardArrowRight";

import { Link, withRouter } from 'react-router-dom';

const ApplicantList = ({applicants}) => {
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
        <List>
          {Object.keys(applicants).map((key) => (
            <ListItem key={key} component={Paper}>
              <ListItemText primary={applicants[key].name} />
              <ListItemText primary={applicants[key].stage} />
              <ListItemSecondaryAction>
                <IconButton
                  edge="end"
                  aria-label="view"
                  to={`/applicants/${key}`}
                  component={Link}
                >
                  <KeyboardArrowRightIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      </Grid>
    </Grid>
  );
};

export default withRouter(ApplicantList)