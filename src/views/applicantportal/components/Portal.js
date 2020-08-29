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
            </Grid>
        </Grid>
    </div>
    )
}

export default Portal