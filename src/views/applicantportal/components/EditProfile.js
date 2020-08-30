import React, {useEffect} from 'react'
import Firebase from 'firebase/app'

import { Grid, Button } from '@material-ui/core'

import { connect } from 'react-redux'
import { fetchApplicantPortalProfileEdit } from '../../../redux/actions/applicantsActions'

import BasicInfo from '../../applicants/applicant_form/BasicInfo'
import UploadCV from '../../applicants/applicant_form/UploadCV'
import PickSkills from '../../applicants/applicant_form/PickSkills'
import Experience from '../../applicants/applicant_form/Experience'
import Portfolio from '../../applicants/applicant_form/Portfolio'
import PickLanguages from '../../applicants/applicant_form/PickLanguages'
import Education from '../../applicants/applicant_form/Education'

const EditProfile = (props) => {
    const { password, applicantId, new_applicant, new_experience, new_portfolio, new_education, uploadingCV, uploadingCVStatus, skills, languages, applicant, portfolio, experience, education, dispatch } = props

    useEffect(() => {
        dispatch(fetchApplicantPortalProfileEdit(applicant, portfolio, experience, education))
    }, [applicant, portfolio, experience, education, dispatch])

    return (
    <div>
    <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100}}>
        <Grid item xs={12}>
            <BasicInfo dispatch={dispatch} new_applicant={new_applicant} />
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
                var updateApplicantPortal = Firebase.functions().httpsCallable('updateApplicantPortal');
                updateApplicantPortal({password: password, applicantId: applicantId, new_applicant: new_applicant}).then(function(result) {
                    var data = result.data
                    if (data.saved) {
                        alert("Saved")
                    } else if (!data.passwordCorrect) {
                        alert("Please login to the portal")
                    }
                })
            }}>Save</Button>
        </Grid>
    </Grid>
    </div>
    )
}

export default connect((state) => {
    return {
        new_applicant: state.applicants.new_applicant,
        new_experience: state.applicants.new_experience,
        new_portfolio: state.applicants.new_portfolio,
        new_education: state.applicants.new_education,
        uploadingCV: state.applicants.uploadingCV, 
        uploadingCVStatus: state.applicants.uploadingCVStatus,
        skills: state.project.skills,
        languages: state.project.languages
    }
})(EditProfile)