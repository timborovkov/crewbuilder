import React, {useEffect} from 'react'

import { Grid, Button, IconButton } from '@material-ui/core'
import ArrowBack from '@material-ui/icons/ArrowBack'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import { fetchApplicantToEdit, editApplicant } from '../../redux/actions/applicantsActions'

import BasicInfo from './applicant_form/BasicInfo'
import PositionAppliedTo from './applicant_form/PositionAppliedTo'
import UploadCV from './applicant_form/UploadCV'
import PickSkills from './applicant_form/PickSkills'
import Experience from './applicant_form/Experience'
import Portfolio from './applicant_form/Portfolio'
import PickLanguages from './applicant_form/PickLanguages'
import Education from './applicant_form/Education'

const EditApplicant = (props) => {
    const { match: { params } } = props
    const applicantId = params.applicantId
    const { new_applicant, new_education, new_experience, new_portfolio, positions, loadingApplicants, applicants, loadingOpenPositions, loadingUser, loadingCompany, hasCompany, uploadingCV, uploadingCVStatus, languages, skills, dispatch} = props

    useEffect(() => {
        if (!loadingUser || !loadingCompany || !loadingOpenPositions || !loadingApplicants) {
            dispatch(fetchApplicantToEdit(applicantId))
        }
    }, [loadingUser, loadingCompany, loadingOpenPositions, loadingApplicants, applicantId, dispatch])

    if (loadingUser || loadingCompany || loadingOpenPositions || loadingApplicants || !new_applicant.skills) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            var applicant = applicants[applicantId];
            return (
            <div>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" to={'/applicants/'+applicantId} component={Link}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12}>
                    <h1>{applicant.name}</h1>
                </Grid>
                <Grid item xs={12}>
                    <BasicInfo dispatch={dispatch} new_applicant={new_applicant} />
                </Grid>
                <Grid item xs={12}>
                    <PositionAppliedTo dispatch={dispatch} new_applicant={new_applicant} positions={positions} />
                </Grid>
                <Grid item xs={12}>
                    <UploadCV dispatch={dispatch} new_applicant={new_applicant} uploadingCV={uploadingCV} uploadingCVStatus={uploadingCVStatus} />
                </Grid>
                <Grid item xs={12}>
                    <PickSkills dispatch={dispatch} new_applicant={new_applicant} skills={skills} />
                </Grid>
                <Grid item xs={12}>
                    <PickLanguages dispatch={dispatch} new_applicant={new_applicant} languages={languages} />
                </Grid>
                <Grid item xs={12}>
                    <Education dispatch={dispatch} new_applicant={new_applicant} new_education={new_education} />
                </Grid>
                <Grid item xs={12}>
                    <Experience dispatch={dispatch} new_applicant={new_applicant} new_experience={new_experience} />
                </Grid>
                <Grid item xs={12}>
                    <Portfolio dispatch={dispatch} new_applicant={new_applicant} new_portfolio={new_portfolio} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20, paddingBottom: 20}}>
                    <Button variant="contained" color="primary" onClick={()=>{
                        dispatch(editApplicant(new_applicant, applicantId))
                    }}>Save applicant</Button>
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
        new_applicant: state.applicants.new_applicant,
        new_experience: state.applicants.new_experience,
        new_portfolio: state.applicants.new_portfolio,
        new_education: state.applicants.new_education,
        applicants: state.applicants.applicants,
        positions: state.openpositions.positions,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.user.loadingCompany,
        loadingOpenPositions: state.openpositions.loadingOpenPositions,
        loadingApplicants: state.applicants.loadingApplicants,
        hasCompany: state.company.userHasCompany,
        uploadingCV: state.applicants.uploadingCV, 
        uploadingCVStatus: state.applicants.uploadingCVStatus,
        skills: state.project.skills,
        languages: state.project.languages
    }
})(EditApplicant))