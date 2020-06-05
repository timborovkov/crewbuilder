import React, { useState } from 'react'
import Firebase from 'firebase/app'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'

import IconButton from '@material-ui/core/IconButton'
import ArrowBack from '@material-ui/icons/ArrowBack'

import AppBar from '@material-ui/core/AppBar'
import Tabs from '@material-ui/core/Tabs'
import Tab from '@material-ui/core/Tab'

import OverviewView from './project/Overview'
import TeamView from './project/Team'
import TasksView from './project/Tasks'

import { connect } from 'react-redux'

import { Link, withRouter } from 'react-router-dom'

const ViewProject = (props) => {
    const { match: { params } } = props;
    const projectId = params.projectId;
    const {projects, loadingProjects, loadingUser, loadingCompany, hasCompany, dispatch} = props

    const [tabValue, setTabValue] = useState(0);
    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    if (loadingUser || loadingCompany || loadingProjects) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            var project = projects[projectId];
            return (
            <div>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" to="/projects" component={Link}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12}>
                    <Button variant="contained">Edit</Button>
                    <h1>{project.name}</h1>
                    <p>{project.description}</p>
                    <AppBar position="static">
                        <Tabs value={tabValue} onChange={handleTabChange} aria-label="project tabs">
                            <Tab label="Overview" id="overview" aria-controls="overview" />
                            <Tab label="Team" id="team" aria-controls="team" />
                            <Tab label="Tasks" id="tasks" aria-controls="tasks" />
                        </Tabs>
                    </AppBar>
                </Grid>
                
                <Grid item xs={12} hidden={tabValue !== 0}>
                    <OverviewView project={project} dispatch={dispatch} />
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 1}>
                    <TeamView project={project} dispatch={dispatch} />
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 2}>
                    <TasksView project={project} dispatch={dispatch} />
                </Grid>
            </Grid>
            </div>
            )
        } else {
            return <h1>User has no company assigned to it</h1>
        }
    }
}

export default withRouter(connect((state) => {
    return {
      projects: state.project.projects,
      project: state.project.project,
      projectError: state.project.error,
      loadingProjects: state.project.loading,
      loadingUser: state.user.loadingUser,
      loadingCompany: state.user.loadingCompany,
      hasCompany: state.company.userHasCompany,
    }
})(ViewProject))