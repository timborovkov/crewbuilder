import React, { useState } from 'react'

import { Grid, Button, IconButton, AppBar, Tabs, Tab } from '@material-ui/core'
import ArrowBack from '@material-ui/icons/ArrowBack'
import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import Overview from './position/Overview'
import Applicants from './position/Applicants'

import { changeOpenPosition } from '../../redux/actions/openpositionsActions'

const ViewOpenPositions = (props) => {
    const { match: { params } } = props
    const positionId = params.positionId
    const {user, positions, applicants, skills, languages, loadingOpenPositions, loadingUser, loadingCompany, hasCompany, dispatch} = props

    const [tabValue, setTabValue] = useState(0);
    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    }

    const togglePositionActive = (setTo) => {
        dispatch(changeOpenPosition(positionId, user, {active: setTo}, ()=>{
            if (setTo) {
                alert("This open position is now active")
            } else {
                alert("This open position is now disabled")
            }
        }))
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
                    <Button variant="contained" to={'/openpositions/'+positionId+'/edit'} component={Link}>Edit</Button>
                </Grid>
                <Grid item xs={6}>
                    { position.active
                    ? <Button variant="contained" style={{float:'right'}} onClick={()=>togglePositionActive(false)}>Disable</Button>
                    : <Button variant="contained" style={{float:'right'}} onClick={()=>togglePositionActive(true)}>Activate</Button>
                    } 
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
                    <Overview position={position} skills={skills} languages={languages} />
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
        user: state.user.user,
        positions: state.openpositions.positions,
        applicants: state.applicants.applicants,
        skills: state.project.skills,
        languages: state.project.languages,
        loadingOpenPositions: state.openpositions.loadingOpenPositions,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.company.loadingCompany,
        hasCompany: state.company.userHasCompany,
    }
})(ViewOpenPositions))