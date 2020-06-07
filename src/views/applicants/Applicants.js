import React from 'react'
import { connect } from 'react-redux'

import Grid from '@material-ui/core/Grid'

import ListApplicants from './ListApplicants'

const Applicants = (props) => {
    var {applicants, positions, hasCompany, loadingApplicants, loadingCompany, loadingOpenPositions, loadingUser} = props
    
    if (loadingApplicants || loadingUser || loadingCompany || loadingOpenPositions) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            return (
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12}>
                    <h1>Applicants</h1>
                </Grid>
                <Grid item xs={12}>
                    <ListApplicants applicants={applicants} positions={positions} />
                </Grid>
            </Grid>
            )
        } else {
            return <h1>You need to create or join company before viewing applicants</h1>
        }
    }
} 

export default connect((state) => {
    return {
      applicants: state.applicants.applicants,
      loadingApplicants: state.applicants.loadingApplicants,
      loadingUser: state.user.loadingUser,
      loadingCompany: state.company.loadingCompany,
      loadingOpenPositions: state.openpositions.loadingOpenPositions,
      positions: state.openpositions.positions,
      hasCompany: state.company.userHasCompany,
    }
})(Applicants)