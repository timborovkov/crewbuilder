import React, { useEffect, useState } from 'react'
import { Button, Grid, IconButton, AppBar, Tabs, Tab } from '@material-ui/core'
import { ArrowBack, LinkedIn, GitHub, Web } from '@material-ui/icons'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'

import Overview from './applicant/Overview'
import ReviewsAndNotes from './applicant/ReviewsAndNotes'
import Portfolio from './applicant/Portfolio'

import {fetchApplicantReviews, fetchApplicantPortfolio, fetchApplicantExperience, fetchApplicantEducation} from '../../redux/actions/applicantsActions'

const ViewApplicant = (props) => {
    const { match: { params } } = props
    const applicantId = params.applicantId
    const {user, positions, skills, languages, applicants, experience, education, portfolio, reviews, new_review, loadingApplicants, loadingOpenPositions, loadingUser, loadingCompany, hasCompany, dispatch} = props

    const [tabValue, setTabValue] = useState(0)
    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    }

    useEffect(() => {
        dispatch(fetchApplicantReviews(params.applicantId))
        dispatch(fetchApplicantPortfolio(params.applicantId))
        dispatch(fetchApplicantExperience(params.applicantId))
        dispatch(fetchApplicantEducation(params.applicantId))
    }, [params.applicantId, dispatch])

    if (loadingUser || loadingCompany || loadingOpenPositions || loadingApplicants) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            var applicant = applicants[applicantId];
            return (
            <div>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" to="/applicants" component={Link}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12}>
                    <h1>{applicant.name}</h1>
                    { applicant.linkedin !== '' && <a href={applicant.linkedin} rel="noopener noreferrer" style={{color:'black'}} target="_blank"><LinkedIn style={{marginRight: 10}}/></a> }
                    { applicant.github !== '' && <a href={applicant.github} rel="noopener noreferrer" style={{color:'black'}} target="_blank"><GitHub style={{marginRight: 10}}/></a> }
                    { applicant.website !== '' && <a href={applicant.website} rel="noopener noreferrer" style={{color:'black'}} target="_blank"><Web style={{marginRight: 10}}/></a> }
                </Grid>
                <Grid item xs={12}>
                    <Button variant="contained" component={Link} to={`/applicants/${applicantId}/edit`}>Edit</Button>
                    <Button variant="contained" style={{marginLeft: 10}} href={`/applicants/${applicantId}/cv`}>Generate branded CV</Button>
                    <Button variant="contained" component={Link} style={{marginLeft: 10}} to={`/applicants/${applicantId}/chat`}>Chat</Button>
                    <Button variant="contained" style={{marginLeft: 10}} href={`/landingpage/view/${user.company}/portal/${applicantId}`} target='_blank'>Applicant portal</Button>
                </Grid>
                <Grid item xs={12}>
                    <AppBar position="static">
                        <Tabs value={tabValue} onChange={handleTabChange} aria-label="applicant tabs">
                            <Tab label="Overview" id="overview" aria-controls="overview" />
                            <Tab label="Reviewes" id="reviewes_notes" aria-controls="reviewes_notes" />
                            <Tab label="Portfolio" id="portfolio" aria-controls="portfolio" />
                            <Tab label="Contracts" id="contracts" aria-controls="contracts" />
                        </Tabs>
                    </AppBar>
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 0}>
                    <Overview positions={positions} experience={experience} education={education} skills={skills} languages={languages} applicant={applicant} />
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 1}>
                    <ReviewsAndNotes applicantId={applicantId} reviews={reviews} new_review={new_review} user={user} dispatch={dispatch} />
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 2}>
                    <Portfolio portfolio={portfolio} />
                </Grid>
                <Grid item xs={12} hidden={tabValue !== 3}>
                    <h1>Contracts</h1>
                    <ul>
                        <li>NDA</li>
                        <li>Työsopimus</li>
                        <li>Puitesopimus</li>
                        <li>Toimeeksiantosopimus</li>
                    </ul>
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
        skills: state.project.skills,
        languages: state.project.languages,
        applicants: state.applicants.applicants,
        portfolio: state.applicants.portfolio,
        experience: state.applicants.experience,
        education: state.applicants.education,
        reviews: state.applicants.reviews,
        new_review: state.applicants.new_review,
        loadingApplicants: state.applicants.loadingApplicants,
        loadingOpenPositions: state.openpositions.loadingOpenPositions,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.company.loadingCompany,
        hasCompany: state.company.userHasCompany,
    }
})(ViewApplicant))