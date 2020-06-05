import React from 'react'
import ListProjects from './ListProjects'
import { connect } from 'react-redux'

const Projects = (props) => {
    var {projects, projectError, loadingProjects, loadingUser, loadingCompany, hasCompany, dispatch} = props

    if (loadingProjects || loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            if (!projectError) {
                return <ListProjects projects={projects} dispatch={dispatch} />
            } else {
                return <h1>Error</h1>
            }
        } else {
            return <h1>You need to create or join company before viewing projects</h1>
        }
    }
} 

export default connect((state) => {
  return {
    projects: state.project.projects,
    projectError: state.project.error,
    loadingProjects: state.project.loading,
    loadingUser: state.user.loadingUser,
    loadingCompany: state.user.loadingCompany,
    hasCompany: state.company.userHasCompany,
  }
})(Projects)