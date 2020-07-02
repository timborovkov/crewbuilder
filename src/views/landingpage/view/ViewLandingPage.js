import React, {useState, useEffect} from 'react'
import Firebase from 'firebase/app'
import {Paper, Grid} from '@material-ui/core'

import Nav from './components/Nav'
import Hero from './components/Hero'
import Content from './components/Content'
import OpenPositions from './components/OpenPositions'

const ViewLandingPage = (props) => {
    const { match: { params } } = props
    const companyId = params.companyId

    const [landingpage, setLandingpage] = useState({})
    const [company, setCompany] = useState({})
    const [openpositions, setOpenpositions] = useState({})

    useEffect(() => {
        // Fetch landing page
        Firebase.firestore().collection("landingpages").where("company", "==", companyId).get().then((querySnapshot) => {
            var theLandingpage = {}
            querySnapshot.forEach((doc)=>{
                theLandingpage = doc.data()
            })
            setLandingpage(theLandingpage)
        }).catch((e)=>console.error(e))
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
        }).catch((e)=>console.error(e))
    }, [companyId, setLandingpage, setCompany])

    return <div>
        <Nav company={company} />
        <Hero landingpage={landingpage} />
        <Grid container spacing={3} style={{maxWidth:1200, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={12}>
                <Paper style={{marginTop: '-400px', padding: '50px 20px', boxShadow: 'rgba(0, 0, 0, .4) 0px 0px 30px'}}>
                    <Content landingpage={landingpage} />
                </Paper>
            </Grid>
            <Grid item xs={12}>
                <OpenPositions openpositions={openpositions} company={company} />
            </Grid>
        </Grid>
    </div>
}

export default ViewLandingPage