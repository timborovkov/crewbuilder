import React from 'react'
import { Grid, Button, IconButton } from '@material-ui/core'
import ArrowBack from '@material-ui/icons/ArrowBack'
import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import { createOpenPosition } from '../../redux/actions/openpositionsActions'
import OpenPositionForm from './OpenPositionForm'

const CreateOpenPositions = (props) => {
    var {user, new_position, skills, languages, loadingUser, loadingCompany, hasCompany, uploadingHeroBanner, uploadingHeroBannerStatus, dispatch} = props

    if (loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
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
                <Grid item xs={12} style={{paddingTop:20}}>
                    <h1>Create open position</h1>
                </Grid>
                <Grid item xs={12}>
                    <OpenPositionForm new_position={new_position} skills={skills} languages={languages} uploadingHeroBanner={uploadingHeroBanner} uploadingHeroBannerStatus={uploadingHeroBannerStatus} dispatch={dispatch} />
                </Grid>
                <Grid item xs={12}>
                    <Button variant="contained" color="primary" onClick={()=>dispatch(createOpenPosition(new_position, user))}>Create</Button>
                </Grid>
            </Grid>
            </div>
        )
        } else {
            return <h1>You need to create or join company before creating new open positions</h1>
        }
    }
} 

export default withRouter(connect((state) => {
    return {
        user: state.user.user,
        new_position: state.openpositions.new_position,
        uploadingHeroBanner: state.openpositions.uploadingHeroBanner,
        uploadingHeroBannerStatus: state.openpositions.uploadingHeroBannerStatus,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.user.loadingCompany,
        hasCompany: state.company.userHasCompany,
        skills: state.project.skills,
        languages: state.project.languages
    }
})(CreateOpenPositions))