import React, { useState } from 'react'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import IconButton from '@material-ui/core/IconButton'
import ArrowBack from '@material-ui/icons/ArrowBack'
import AppBar from '@material-ui/core/AppBar'
import Tabs from '@material-ui/core/Tabs'
import Tab from '@material-ui/core/Tab'
import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import Overview from './position/Overview'
import Applicants from './position/Applicants'

const ViewOpenPositions = (props) => {
    const { match: { params } } = props
    const positionId = params.positionId
    const {positions, applicants, skills, loadingOpenPositions, loadingUser, loadingCompany, hasCompany} = props

    const [tabValue, setTabValue] = useState(0);
    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    }

    if (loadingUser || loadingCompany || loadingOpenPositions) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            var position = positions[positionId];
            return (
            <div>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" to="/openpositions" component={Link}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={6}>
                    <Button variant="contained">Edit</Button>
                </Grid>
                <Grid item xs={6}>
                    <Button variant="contained" style={{float:'right'}}>Preview</Button>
                </Grid>
                <Grid item xs={12}>
                    <h1>{position.title}</h1>
                    <AppBar position="static">
                        <Tabs value={tabValue} onChange={handleTabChange} aria-label="open position tabs">
                            <Tab label="Overview" id="overview" aria-controls="overview" />
                            <Tab label="Applicants" id="applicants" aria-controls="applicants" />
                        </Tabs>
                    </AppBar>
                </Grid>
                
                <Grid item xs={12} hidden={tabValue !== 0}>
                    <Overview position={position} skills={skills} />
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 1}>
                    <Applicants applicants={applicants} positionId={positionId} />
                </Grid>
            </Grid>
            </div>
            )
        } else {
            return <h1>User has no company assigned to it</h1>
        }
    }
}

export default withRouter(connect((state) => {
    return {
        positions: state.openpositions.positions,
        applicants: state.applicants.applicants,
        skills: state.project.skills,
        loadingOpenPositions: state.openpositions.loadingOpenPositions,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.company.loadingCompany,
        hasCompany: state.company.userHasCompany,
    }
})(ViewOpenPositions))