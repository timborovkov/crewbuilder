import React, {useState} from 'react'
import Firebase from 'firebase/app'
import {Grid, TextField, Button} from '@material-ui/core'

const Portal = (props) => {
    const applicantId = props.applicantId
    const applicant = props.applicant
    return (
    <div>
        <Grid container spacing={3} style={{maxWidth:1200, marginLeft: 'auto', marginRight: 'auto', paddingTop: 70}}>
            <Grid item xs={12}>
                <h1>Welcome, {applicant.name}!</h1>
                <h4>Application stage: {applicant.stage}</h4>
            </Grid>
            <Grid item md={8}>
                
            </Grid>
            <Grid item md={4}>
                
            </Grid>
        </Grid>
    </div>
    )
}

export default Portal