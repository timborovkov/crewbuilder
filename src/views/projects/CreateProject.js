import React, { useState, useEffect } from 'react'
import Firebase from 'firebase/app'
import FirebaseAuth from '../misc/FirebaseAuth'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'

import ListItemIcon from '@material-ui/core/ListItemIcon'
import ListItemText from '@material-ui/core/ListItemText'
import ListItem from '@material-ui/core/ListItem'
import List from '@material-ui/core/List'
import Checkbox from '@material-ui/core/Checkbox'

import MomentUtils from '@date-io/moment'
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers'

import IconButton from '@material-ui/core/IconButton'
import ArrowBack from '@material-ui/icons/ArrowBack'

var moment = require('moment');

Array.prototype.remove = function() {
    var what, a = arguments, L = a.length, ax;
    while (L && this.length) {
        what = a[--L];
        while ((ax = this.indexOf(what)) !== -1) {
            this.splice(ax, 1);
        }
    }
    return this;
};

const createProject = (project, companyId) => {
    console.log(project)
    Firebase.firestore().collection('company').doc(companyId).collection('projects').add(project)
    .then( (e) => {
        alert("Project created")
    })
    .catch( error => {
      alert(`Whoops, couldn't create the project: ${error.message}`)
    })
}

const CreateProject = (props) => {
    const [companyId, setCompanyId] = useState("")
    const [skills, setSkills] = useState({})
    const [project, setProject] = useState({
        name: "",
        description: "",
        applicants_assigned: [],
        skills_required: [],
        company_id: "",
        hourly_billing: "",
        hours_per_month: "",
        required_experience: "",
        end_date: moment().toString(),
        start_date: moment().toString()
    })

    useEffect(() => {
        // Get skills
        var companyRef = Firebase.firestore().collection("skills")
        companyRef.get().then((querySnapshot) => {
            var skillsFound = {}
            querySnapshot.forEach(function(doc) {
                skillsFound[doc.id] = doc.data()
            });
            setSkills(skillsFound)
        });
    }, [])

    return (
        <MuiPickersUtilsProvider utils={MomentUtils}>
        <Grid container>
            <Grid item xs={12}>
                <IconButton aria-label="back" href="/projects">
                    <ArrowBack fontSize="large" />
                </IconButton>
            </Grid>
        </Grid>
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
        <FirebaseAuth>
            { ({isLoading, error, auth}) => {
                if (!isLoading && !error && auth) {
                    var userRef = Firebase.firestore().collection("users").doc(auth.uid);
                    userRef.get().then((doc) => {
                        if (doc.exists) {
                            if(doc.data().company !== "") {
                                // User is assigned to a company
                                var theCompanyId = doc.data().company
                                if(theCompanyId) {
                                    setCompanyId(theCompanyId)
                                } else {
                                    setCompanyId("none")
                                }
                            } else {
                                // User is not assigned to a company
                                setCompanyId("none")
                            }
                        }
                    }).catch((error) => {
                        console.log("Error getting document:", error);
                    });

                    return (
                        <Grid container>
                            <Grid item xs={12} style={{paddingTop:20}}>
                                <h1>Create project</h1>
                            </Grid>
                            <Grid item xs={12} style={{paddingTop:20}}>
                                <TextField label="Name" fullWidth value={project.name} onChange={(e)=>{
                                    setProject({
                                        ...project,
                                        name: e.target.value
                                    })
                                }} />
                            </Grid>
                            <Grid item xs={12} style={{paddingTop:20}}>
                                <TextField label="Description" fullWidth multiline rows={4} value={project.description} onChange={(e)=>{
                                    setProject({
                                        ...project,
                                        description: e.target.value
                                    })
                                }} />
                            </Grid>
                            <Grid item xs={12} style={{paddingTop:20}}>
                                <TextField label="Hourly billing in EUR" fullWidth value={project.hourly_billing} onChange={(e)=>{
                                    setProject({
                                        ...project,
                                        hourly_billing: e.target.value
                                    })
                                }} />
                            </Grid>
                            <Grid item xs={12} style={{paddingTop:20}}>
                                <TextField label="Estimated monthly hours" fullWidth value={project.hours_per_month} onChange={(e)=>{
                                    setProject({
                                        ...project,
                                        hours_per_month: e.target.value
                                    })
                                }} />
                            </Grid>
                            <Grid item xs={12} style={{paddingTop:20}}>
                                <TextField label="Required experience in years" fullWidth value={project.required_experience} onChange={(e)=>{
                                    setProject({
                                        ...project,
                                        required_experience: e.target.value
                                    })
                                }} />
                            </Grid>
                            <Grid item xs={6}>
                                <KeyboardDatePicker
                                margin="normal"
                                id="date-picker-dialog"
                                label="Project start date"
                                format="D.MM.yyyy"
                                value={project.start_date}
                                onChange={(date)=>{
                                    setProject({
                                        ...project,
                                        start_date: date.toString()
                                    })
                                }}
                                KeyboardButtonProps={{
                                    'aria-label': 'change date',
                                }}
                                />
                            </Grid>
                            <Grid item xs={6}>
                                <KeyboardDatePicker
                                margin="normal"
                                id="date-picker-dialog"
                                label="Project end date"
                                format="D.MM.yyyy"
                                value={project.end_date}
                                onChange={(date)=>{
                                    setProject({
                                        ...project,
                                        end_date: date.toString()
                                    })
                                }}
                                KeyboardButtonProps={{
                                    'aria-label': 'change date',
                                }}
                                />
                            </Grid>
                            <Grid item xs={12} style={{paddingTop:20}}>
                                <h3>Skills required</h3>
                                <List>
                                {
                                    Object.keys(skills).map(key => 
                                        <ListItem key={key}>
                                            <ListItemIcon>
                                                <Checkbox
                                                    edge="start"
                                                    tabIndex={-1}
                                                    disableRipple
                                                    onChange={(e)=>{
                                                        var checked = e.target.checked
                                                        if (checked) { project.skills_required.push(key) } else { project.skills_required.remove(key) }
                                                    }}
                                                />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={skills[key].title}
                                            />
                                        </ListItem>
                                    )
                                }
                                </List>
                            </Grid>
                            <Grid item xs={12}>
                                <Button variant="contained" color="primary" onClick={()=>createProject(project, companyId)}>Create</Button>
                            </Grid>
                        </Grid>
                    )
                } else {
                    return <h1>Loading...</h1>
                }
            }}
        </FirebaseAuth>
        </Grid>
        </MuiPickersUtilsProvider>
    )
}

export default CreateProject