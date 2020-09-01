import React, {useEffect} from 'react'

import { Grid, TextField, Paper, Button, IconButton } from '@material-ui/core'
import ArrowBack from '@material-ui/icons/ArrowBack'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import { fetchChat } from '../../redux/actions/chatActions'

const EditApplicant = (props) => {
    const { match: { params } } = props
    const applicantId = params.applicantId
    const { user, loadingUser, applicants, loadingApplicants, messages, dispatch} = props

    useEffect(() => {
        if (!loadingUser && !loadingApplicants) {
            dispatch(fetchChat(applicantId, user.company))
        }
    }, [applicantId, loadingUser, loadingApplicants, dispatch])

    if (loadingUser || loadingApplicants) {
        return (<h1>Loading...</h1>)
    } else {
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
                <h1>Chat with {applicant.name}</h1>
            </Grid>
        </Grid>
        </div>
        )
    }
}

export default withRouter(connect((state) => {
    return {
        user: state.user.user,
        loadingUser: state.user.loadingUser,
        applicants: state.applicants.applicants,
        loadingApplicants: state.applicants.loadingApplicants,
        messages: state.chat.messages,
    }
})(EditApplicant))