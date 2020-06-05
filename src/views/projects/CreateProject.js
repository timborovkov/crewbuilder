import React, { useState, useEffect } from 'react'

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

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import {createProject} from '../../redux/actions/projectActions'

var moment = require('moment');

const CreateProject = (props) => {
    var {user, new_project, skills, loadingUser, loadingCompany, hasCompany, dispatch} = props

    if (loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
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
            <MuiPickersUtilsProvider utils={MomentUtils}>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <h1>Create project</h1>
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Name" fullWidth value={new_project.name} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {name: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Description" fullWidth multiline rows={4} value={new_project.description} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {description: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Hourly billing in EUR" fullWidth value={new_project.hourly_billing} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {hourly_billing: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Estimated monthly hours" fullWidth value={new_project.hours_per_month} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {hours_per_month: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Required experience in years" fullWidth value={new_project.required_experience} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {required_experience: e.target.value}})} />
                </Grid>
                <Grid item xs={6}>
                    <KeyboardDatePicker margin="normal" label="Project start date" format="D.MM.yyyy" value={new_project.start_date}
                    onChange={(date)=>{
                        dispatch({type: "NEW_PROJECT_CHANGE", payload: {start_date: date.toString()}})
                    }}
                    />
                </Grid>
                <Grid item xs={6}>
                    <KeyboardDatePicker margin="normal" label="Project end date" format="D.MM.yyyy" value={new_project.end_date}
                    onChange={(date)=>{
                        dispatch({type: "NEW_PROJECT_CHANGE", payload: {end_date: date.toString()}})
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
                                            const checked = e.target.checked
                                            dispatch({type: "NEW_PROJECT_CHANGE_SKILLS", payload: {key: key, checked: checked}})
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
                    <Button variant="contained" color="primary" onClick={()=>dispatch(createProject(new_project, user))}>Create</Button>
                </Grid>
            </MuiPickersUtilsProvider> 
            </Grid>
            </div>
        )
        } else {
            return <h1>You need to create or join company before creating projects</h1>
        }
    }
} 

export default withRouter(connect((state) => {
    return {
        user: state.user.user,
        new_project: state.project.new_project,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.user.loadingCompany,
        hasCompany: state.company.userHasCompany,
        skills: state.project.skills
    }
})(CreateProject))

/*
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
*/