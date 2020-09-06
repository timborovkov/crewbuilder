import React from 'react'

import {Grid, Button, IconButton} from '@material-ui/core'

import ArrowBack from '@material-ui/icons/ArrowBack'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import {createProject} from '../../redux/actions/projectActions'

import BasicInfo from './project_form/BasicInfo'
import StartEnd from './project_form/StartEnd'
import PickSkills from './project_form/PickSkills'
import PickLanguages from './project_form/PickLanguages'

const CreateProject = (props) => {
    var {user, new_project, skills, languages, loadingUser, loadingCompany, hasCompany, dispatch} = props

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
            <Grid item xs={12} style={{paddingTop:20}}>
                <h1>Create project</h1>
            </Grid>
            <Grid item xs={12}>
                <BasicInfo new_project={new_project} dispatch={dispatch} />
            </Grid>
            <Grid item xs={12}>
                <StartEnd new_project={new_project} dispatch={dispatch} />
            </Grid>
            <Grid item xs={12}>
                <PickSkills new_project={new_project} skills={skills} dispatch={dispatch} />
            </Grid>
            <Grid item xs={12}>
                <PickLanguages new_project={new_project} languages={languages} dispatch={dispatch} />
            </Grid>
            <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={()=>dispatch(createProject(new_project, user))}>Create</Button>
            </Grid>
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
        skills: state.project.skills,
        languages: state.project.languages
    }
})(CreateProject))