import React, {useState, useEffect} from 'react'
import { connect } from 'react-redux'
import Firebase from 'firebase/app'
import {Grid, IconButton, CircularProgress, Stepper, Step, StepLabel, Button} from '@material-ui/core'
import ArrowBack from '@material-ui/icons/ArrowBack'

import Nav from './components/Nav'

import BasicInfo from '../../applicants/applicant_form/BasicInfo'
import PositionAppliedTo from '../../applicants/applicant_form/PositionAppliedTo'
import UploadCV from '../../applicants/applicant_form/UploadCV'
import PickSkills from '../../applicants/applicant_form/PickSkills'
import PickLanguages from '../../applicants/applicant_form/PickLanguages'
import Experience from '../../applicants/applicant_form/Experience'
import Education from '../../applicants/applicant_form/Education'
import Portfolio from '../../applicants/applicant_form/Portfolio'

import { createNewApplicant } from '../../../redux/actions/applicantsActions'

const ViewLandingPageApply = (props) => {
    const { match: { params } } = props
    const companyId = params.companyId

    var {new_applicant, new_portfolio, new_experience, new_education, uploadingCV, uploadingCVStatus, skills, languages, dispatch} = props

    const [company, setCompany] = useState({})
    const [openpositions, setOpenpositions] = useState({})
    const [loading, setLoading] = useState(true)
    const [activeStep, setActiveStep] = useState(0)

    useEffect(() => {
        // Fetch company data
        Firebase.firestore().collection("company").doc(companyId).get().then((doc) => {
            var theCompany = {}
            if (doc.exists) {
                theCompany = doc.data()
            }
            setCompany(theCompany)
        }).catch((e)=>console.error(e))
        // Fetch open positions
        Firebase.firestore().collection("company").doc(companyId).collection("openpositions").get().then((querySnapshot) => {
            var positionsFound = {}
            querySnapshot.forEach(function(doc) {
                positionsFound[doc.id] = doc.data()
            })
            setOpenpositions(positionsFound)
            setLoading(false)
        }).catch((e)=>console.error(e))
    }, [companyId])

    if (loading) {
        return <div style={{textAlign: 'center', padding: '100px 20px'}}>
            <CircularProgress />
        </div>
    } else {
        return <div>
            <Nav company={company} />
            <Grid container style={{paddingTop:100}}>
                <Grid item xs={12}>
                    <IconButton aria-label="back" href={'/landingpage/view/'+companyId} style={{marginLeft: 20}}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth:800, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12}>
                    <h1 style={{textAlign:'center'}}>Apply to {company.name}</h1>

                    <Stepper activeStep={activeStep}>
                        <Step key="BasicInfo">
                            <StepLabel>Basic Info</StepLabel>
                        </Step>
                        <Step key="SkillsAndLanguages">
                            <StepLabel>Skills and languages</StepLabel>
                        </Step>
                        <Step key="Experience">
                            <StepLabel>Experience</StepLabel>
                        </Step>
                        <Step key="Education">
                            <StepLabel>Education</StepLabel>
                        </Step>
                        <Step key="BasicInfo">
                            <StepLabel>Portfolio</StepLabel>
                        </Step>
                    </Stepper>

                    {activeStep === 0 && <div>
                        <BasicInfo new_applicant={new_applicant} dispatch={dispatch} />
                        <PositionAppliedTo dispatch={dispatch} new_applicant={new_applicant} positions={openpositions} />
                        <UploadCV dispatch={dispatch} new_applicant={new_applicant} uploadingCV={uploadingCV} uploadingCVStatus={uploadingCVStatus} />
                    </div>}
                    {activeStep === 1 && <div>
                        <PickSkills dispatch={dispatch} new_applicant={new_applicant} skills={skills} />
                        <PickLanguages dispatch={dispatch} new_applicant={new_applicant} languages={languages} />
                    </div>}
                    {activeStep === 2 && <div>
                        <Experience dispatch={dispatch} new_applicant={new_applicant} new_experience={new_experience} />
                    </div>}
                    {activeStep === 3 && <div>
                        <Education dispatch={dispatch} new_applicant={new_applicant} new_education={new_education} />
                    </div>}
                    {activeStep === 4 && <div>
                        <Portfolio dispatch={dispatch} new_applicant={new_applicant} new_portfolio={new_portfolio} />
                    </div>}
                    {activeStep === 5 && <div>
                        <h1>Thank you for your application!</h1>
                        <h2>We will be in touch sohrtly.</h2>
                        <p>If you have any questions, please contact us</p>
                    </div>}

                    <div style={{paddingTop: '50px', paddingBottom: '200px', float: 'right'}}>
                        <Button disabled={activeStep === 0 || activeStep >= 5} size="large" onClick={() => {
                            setActiveStep(activeStep - 1)
                        }}>
                            Back
                        </Button>
                        <Button disabled={activeStep >= 5} variant="contained" color="primary" size="large" onClick={() => {
                            if (activeStep !== 4) {
                                setActiveStep(activeStep + 1)
                            } else if(activeStep === 4) {
                                dispatch(createNewApplicant(new_applicant, {
                                    company: companyId
                                }))
                                setActiveStep(activeStep + 1)
                            }
                        }}>
                            {activeStep === 4 ? 'Send application' : 'Next'}
                        </Button>
                    </div>
                </Grid>
            </Grid>
        </div>
    }
}

export default connect((state) => {
    return {
        new_applicant: state.applicants.new_applicant,
        new_experience: state.applicants.new_experience,
        new_education: state.applicants.new_education,
        new_portfolio: state.applicants.new_portfolio,
        uploadingCV: state.applicants.uploadingCV,
        uploadingCVStatus: state.applicants.uploadingCVStatus,
        skills: state.project.skills,
        languages: state.project.languages
    }
})(ViewLandingPageApply)