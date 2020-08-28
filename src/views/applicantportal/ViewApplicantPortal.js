import React, {useState, useEffect} from 'react'
import Firebase from 'firebase/app'
import {Paper, Grid, CircularProgress} from '@material-ui/core'

const ViewAppplicantPortal = (props) => {
    const { match: { params } } = props
    const companyId = params.companyId
    const applicantId = params.applicantId
    
    return <div>
        <Grid container spacing={3} style={{maxWidth:1200, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={12}>
                <h1>{applicantId}</h1>
            </Grid>
        </Grid>
    </div>
}

export default ViewAppplicantPortal