import React, {useState, useEffect} from 'react'
import Firebase from 'firebase/app'
import {CircularProgress} from '@material-ui/core'

import Nav from '../landingpage/view/components/Nav'
import Login from './components/Login'
import Portal from './components/Portal'

const ViewAppplicantPortal = (props) => {
    const { match: { params } } = props
    const companyId = params.companyId
    const applicantId = params.applicantId

    const [company, setCompany] = useState({})
    const [loading, setLoading] = useState(true)
    const [signedIn, setSignedIn] = useState(false)
    const [password, setPassword] = useState('')
    const [applicant, setApplicant] = useState({})
    const [portfolio, setPortfolio] = useState({})
    const [experience, setExperience] = useState({})
    const [education, setEducation] = useState({})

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
        if (!signedIn) {
            return <div>
                <Nav company={company} />
                <Login applicantId={applicantId} loginSuccess={(theProfile)=>{
                    setApplicant(theProfile.applicant)
                    setPortfolio(theProfile.portfolio)
                    setExperience(theProfile.experience)
                    setEducation(theProfile.education)
                    setPassword(theProfile.password)
                    setSignedIn(true)
                }} loginFailed={() => {
                    alert('Incorrect password')
                }} />
            </div>
        } else {
            console.log(applicant, portfolio, experience, education)
            return <div>
                <Nav company={company} />
                <Portal applicantId={applicantId} password={password} applicant={applicant} portfolio={portfolio} experience={experience} education={education} company={company} />
            </div>
        }
    }
}

export default ViewAppplicantPortal