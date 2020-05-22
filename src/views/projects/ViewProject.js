import React, { useState, useEffect } from 'react'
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

const ViewProject = (props) => {
    const { match: { params } } = props;
    const projectId = params.projectId;

    const [project, setProject] = useState({})
    const [user, setUser] = useState({})
    const [auth, setAuth] = useState({})

    const [tabValue, setTabValue] = useState(0);
    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    // Similar to componentDidMount and componentDidUpdate:
    useEffect(() => {
        // Get auth 
        Firebase.auth().onAuthStateChanged((theAuth)=> {
            setAuth(theAuth)
            // Get the company ID
            var userRef = Firebase.firestore().collection("users").doc(theAuth.uid)
            userRef.get().then((doc) => {
                setUser(doc.data())
                // Get the project data
                var projectRef = Firebase.firestore().collection("company").doc(doc.data().company).collection("projects").doc(projectId)
                projectRef.get().then((doc) => {
                    setProject(doc.data())
                })
            })
        }, (error) => {
            console.error(error)
        })
    }, []); // Empty array to make it run only 1 time

    if (project.name !== undefined) {
        return(
            <div>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" href="/projects">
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
                    <OverviewView project={project} />
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 1}>
                    <TeamView project={project} />
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 2}>
                    <TasksView project={project} />
                </Grid>
            </Grid>
            </div>)
    } else {
        return (
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12}>
                    <h1>Loading...</h1>
                </Grid>
            </Grid>
        )
    }
}

export default ViewProject