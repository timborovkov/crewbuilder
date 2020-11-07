import React, {useEffect} from 'react'
import { Grid, Button, IconButton } from '@material-ui/core'
import ArrowBack from '@material-ui/icons/ArrowBack'
import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import {fetchOpenPositionToEdit, changeOpenPosition} from '../../redux/actions/openpositionsActions'
import OpenPositionForm from './OpenPositionForm'

const EditOpenPositions = (props) => {
    const { match: { params } } = props
    const positionId = params.positionId
    const {user, new_position, skills, languages, loadingUser, loadingCompany, hasCompany, uploadingHeroBanner, uploadingHeroBannerStatus, dispatch} = props

    useEffect(() => {
        if (!loadingUser && !loadingCompany && hasCompany) {
            dispatch(fetchOpenPositionToEdit(positionId))
        }
    }, [positionId, loadingUser, loadingCompany, hasCompany, dispatch])

    if (loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
        return (
        <div>
        <Grid container>
            <Grid item xs={12}>
                <IconButton aria-label="back" to={'/openpositions/'+positionId} component={Link}>
                    <ArrowBack fontSize="large" />
                </IconButton>
            </Grid>
        </Grid>
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={12} style={{paddingTop:20}}>
                <h1>Edit open position</h1>
            </Grid>
            <Grid item xs={12}>
                <OpenPositionForm new_position={new_position} skills={skills} languages={languages} uploadingHeroBanner={uploadingHeroBanner} uploadingHeroBannerStatus={uploadingHeroBannerStatus} dispatch={dispatch} />
            </Grid>
            <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={()=>dispatch(changeOpenPosition(positionId, user, new_position, ()=>{
                    alert("Saved")
                }))}>Save</Button>
            </Grid>
        </Grid>
        </div>
        )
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
})(EditOpenPositions))