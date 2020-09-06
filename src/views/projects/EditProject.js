import React, { useEffect } from 'react'

import { Grid, Button, IconButton } from '@material-ui/core'
import ArrowBack from '@material-ui/icons/ArrowBack'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'

import {setProjectToEdit, editProject} from '../../redux/actions/projectActions'

import BasicInfo from './project_form/BasicInfo'
import StartEnd from './project_form/StartEnd'
import PickSkills from './project_form/PickSkills'
import PickLanguages from './project_form/PickLanguages'

const ViewProject = (props) => {
    const { match: { params } } = props
    const projectId = params.projectId
    const {new_project, projects, skills, languages, loadingProjects, loadingUser, loadingCompany, hasCompany, user, dispatch} = props

    useEffect(() => {
        if (!loadingProjects) {
            dispatch({type: 'SET_PROJECT_TO_EDIT', payload: projectId})
        }
    }, [loadingProjects, projectId, dispatch])

    if (loadingUser || loadingCompany || loadingProjects) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            var project = projects[projectId];
            if (project == null) {
                return <h1>Project not found</h1>
            } else {
                return (
                <div>
                <Grid container>
                    <Grid item xs={12}>
                        <IconButton aria-label="back" to={`/projects/${projectId}`} component={Link}>
                            <ArrowBack fontSize="large" />
                        </IconButton>
                    </Grid>
                </Grid>
                <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                    <Grid item xs={12}>
                        <h1>Edit {project.name} project</h1>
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
                        <Button variant="contained" color="primary" onClick={()=>dispatch(editProject(new_project, projectId, user))}>Save</Button>
                    </Grid>
                </Grid>
                </div>
                )
            }
        } else {
            return <h1>User has no company assigned to it</h1>
        }
    }
}

export default withRouter(connect((state) => {
    return {
      new_project: state.project.new_project,
      projects: state.project.projects,
      skills: state.project.skills,
      languages: state.project.languages,
      hasCompany: state.company.userHasCompany,
      loadingProjects: state.project.loadingProjects,
      loadingUser: state.user.loadingUser,
      loadingCompany: state.company.loadingCompany,
      user: state.user.user,
    }
})(ViewProject))