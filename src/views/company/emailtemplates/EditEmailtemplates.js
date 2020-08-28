import React from 'react'
import { connect } from 'react-redux'
import {Grid, IconButton} from '@material-ui/core'
import { Link, withRouter } from 'react-router-dom'
import ArrowBack from '@material-ui/icons/ArrowBack'

import Wysiwyg from './Wysiwyg'

const EditEmailTemplates = (props) => {
    var { hasCompany, loadingUser, loadingCompany, loadingEmailtemplates } = props

    if (loadingUser || loadingCompany || loadingEmailtemplates) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            return (
            <div>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" to="/mycompany" component={Link}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12}>
                    <h1>Edit email templates</h1>
                    <h5>Insert tags (type this to insert): </h5>
                    <ul>
                        <li>$applicant_name = applicant name</li>
                        <li>$applicant_portal = portal for applicants</li>
                        <li>$applicant_portal_password = password to the portal</li>
                    </ul>
                </Grid>
                <Grid item xs={12}>
                    <Wysiwyg title="Thank you for your application" templateId="thank_you_for_your_application" />
                    <Wysiwyg title="Acceptance letter" templateId="acceptance_letter" />
                    <Wysiwyg title="Interview invitation" templateId="interview_invitation" />
                    <Wysiwyg title="Offer letter" templateId="offer_letter" />
                    <Wysiwyg title="Rejection letter" templateId="rejection_letter" />
                    <Wysiwyg title="Video call calendar invite" templateId="video_call_calendar_invite" />
                </Grid>
            </Grid>
            </div>
            )
        } else {
            return <h1>You need to create or join a company before editing the email templates</h1>
        }
    }
}

export default withRouter(connect((state) => {
    return {
      loadingUser: state.user.loadingUser,
      loadingCompany: state.company.loadingCompany,
      loadingEmailtemplates: state.emailtemplates.loadingEmailtemplates,
      hasCompany: state.company.userHasCompany,
    }
})(EditEmailTemplates))