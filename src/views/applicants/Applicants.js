import React, {useState, useEffect} from 'react'
import { connect } from 'react-redux'
import { Fab, Grid } from '@material-ui/core'
import { Add } from '@material-ui/icons'
import { Link, withRouter } from 'react-router-dom'
import ApplicantBoard from './Board'
import ApplicantFilters from './ApplicantFilters'

const Applicants = (props) => {
    var {applicants, skills, languages, hasCompany, loadingApplicants, loadingCompany, loadingUser, dispatch} = props
    
    const [filteredApplicants, setFilteredApplicants] = useState({})

    useEffect(() => {
        setFilteredApplicants(applicants)
    }, [applicants])

    if (loadingApplicants || loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            return (
            <div>
            <Grid container spacing={3} style={{maxWidth: 1100, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={7}>
                    <h1>Applicants</h1>
                </Grid>
                <Grid item xs={5}>
                    <Fab color="primary" aria-label="add" style={{float:'right', marginTop:10}} to='/applicants/new' component={Link}>
                        <Add />
                    </Fab>
                </Grid>
                <Grid item xs={12}>
                    <ApplicantFilters applicants={applicants} setFilteredApplicants={setFilteredApplicants} skills={skills} languages={languages} />
                </Grid>
                <Grid item xs={12}>
                    <ApplicantBoard applicants={filteredApplicants} dispatch={dispatch} />
                </Grid>
            </Grid>
            </div>
            )
        } else {
            return <h1>You need to create or join company before viewing applicants</h1>
        }
    }
}

export default withRouter(connect((state) => {
    return {
        applicants: state.applicants.applicants,
        skills: state.project.skills,
        languages: state.project.languages,
        loadingApplicants: state.applicants.loadingApplicants,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.company.loadingCompany,
        hasCompany: state.company.userHasCompany,
    }
})(Applicants))