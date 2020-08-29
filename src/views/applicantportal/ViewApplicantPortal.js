import React, {useState, useEffect} from 'react'
import Firebase from 'firebase/app'
import {Paper, Grid, CircularProgress} from '@material-ui/core'

import Nav from '../landingpage/view/components/Nav'

const ViewAppplicantPortal = (props) => {
    const { match: { params } } = props
    const companyId = params.companyId
    const applicantId = params.applicantId

    const [company, setCompany] = useState({})
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Fetch company data
        Firebase.firestore().collection("company").doc(companyId).get().then((doc) => {
            var theCompany = {}
            if (doc.exists) {
                theCompany = doc.data()
            }
            setCompany(theCompany)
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
            <Grid container spacing={3} style={{maxWidth:1200, marginLeft: 'auto', marginRight: 'auto', paddingTop: 70}}>
                <Grid item xs={12}>
                    <h1>{applicantId}</h1>
                </Grid>
            </Grid>
        </div>
    }
}

export default ViewAppplicantPortal