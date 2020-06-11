import React from 'react'
import { connect } from 'react-redux'

import Fab from '@material-ui/core/Fab'
import AddIcon from '@material-ui/icons/Add'
import Grid from '@material-ui/core/Grid'
import { Link, withRouter } from 'react-router-dom'
import ListApplicants from './ListApplicants'

import ApplicantBoard from './Board'

const Applicants = (props) => {
    var {applicants, positions, hasCompany, loadingApplicants, loadingCompany, loadingOpenPositions, loadingUser} = props
    
    if (loadingApplicants || loadingUser || loadingCompany || loadingOpenPositions) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            return (
            <div>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={7}>
                    <h1>Applicants</h1>
                </Grid>
                <Grid item xs={5}>
                    <Fab color="primary" aria-label="add" style={{float:'right', marginTop:10}} to='/applicants/new' component={Link}>
                        <AddIcon />
                    </Fab>
                </Grid>
                <Grid item xs={12}>
                    <ListApplicants applicants={applicants} positions={positions} />
                </Grid>
            </Grid>
            <ApplicantBoard />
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
        loadingApplicants: state.applicants.loadingApplicants,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.company.loadingCompany,
        loadingOpenPositions: state.openpositions.loadingOpenPositions,
        positions: state.openpositions.positions,
        hasCompany: state.company.userHasCompany,
    }
})(Applicants))