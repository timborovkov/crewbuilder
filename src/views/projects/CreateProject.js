import React from 'react'

import {Grid, Button, TextField, ListItemIcon, ListItem, ListItemText, List, Checkbox, InputLabel, IconButton} from '@material-ui/core'

import ArrowBack from '@material-ui/icons/ArrowBack'

import MomentUtils from '@date-io/moment'
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers'
import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import {createProject} from '../../redux/actions/projectActions'

const CreateProject = (props) => {
    var {user, new_project, skills, languages, loadingUser, loadingCompany, hasCompany, dispatch} = props

    if (loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
        return (
            <MuiPickersUtilsProvider utils={MomentUtils}>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" to="/projects" component={Link}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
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
                    <InputLabel>Skills required</InputLabel>
                    <List style={{maxHeight: '300px', overflow: 'auto'}}>
                    {
                        Object.keys(skills).map(key => 
                            <ListItem key={key} style={{paddingTop: 5, paddingBottom: 5}}>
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
                <Grid item xs={12} style={{paddingTop:20}}>
                    <InputLabel>Languages required</InputLabel>
                    <List style={{maxHeight: '300px', overflow: 'auto'}}>
                    {
                        Object.keys(languages).map(key => 
                            <ListItem key={key} style={{paddingTop: 5, paddingBottom: 5}}>
                                <ListItemIcon>
                                    <Checkbox
                                        edge="start"
                                        tabIndex={-1}
                                        disableRipple
                                        onChange={(e)=>{
                                            const checked = e.target.checked
                                            dispatch({type: "NEW_PROJECT_CHANGE_LANGUAGES", payload: {key: key, checked: checked}})
                                        }}
                                    />
                                </ListItemIcon>
                                <ListItemText
                                    primary={languages[key].title}
                                />
                            </ListItem>
                        )
                    }
                    </List>
                </Grid>
                <Grid item xs={12}>
                    <Button variant="contained" color="primary" onClick={()=>dispatch(createProject(new_project, user))}>Create</Button>
                </Grid>
            </Grid>
            </MuiPickersUtilsProvider>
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
        skills: state.project.skills,
        languages: state.project.languages
    }
})(CreateProject))