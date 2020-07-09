import React, { useEffect, useState } from 'react'
import { Grid, IconButton, Button } from '@material-ui/core'
import { ArrowBack } from '@material-ui/icons'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'

import moment from 'moment'

import { Page, Text, Image, View, Document, PDFViewer, StyleSheet, Font } from '@react-pdf/renderer'

import {fetchApplicantExperience} from '../../../redux/actions/applicantsActions'

Font.register({
    family: 'Open Sans',
    fonts: [
        { src: 'https://cdn.jsdelivr.net/npm/open-sans-all@0.1.3/fonts/open-sans-regular.ttf' },
        { src: 'https://cdn.jsdelivr.net/npm/open-sans-all@0.1.3/fonts/open-sans-600.ttf', fontWeight: 600 }
    ]
})

const styles = StyleSheet.create({
    page: { backgroundColor: 'white', fontFamily: 'Open Sans', padding: '20px 20px', float:'left'},
    logo: {width: '150px'},
    applicant_name: {fontWeight: 600, fontSize: '25px', marginTop: '10px'},
    text: {fontSize: '12px', marginTop: '10px'},
    bold: {fontWeight: 600},
    title: {fontSize: '15px', marginTop: '10px', fontWeight: 600},
    container: {display:'flex',flexDirection: 'row',  flexWrap: 'wrap'},
    skill: {
        fontSize: '12px',
        margin: '2px 2px',
        color: '#fff',
        backgroundColor: '#000',
        padding: '5px',
        textAlign: 'center',
        width: '105px',
        display: 'inline-block'
    }
})

const GenerateCV = (props) => {
    const { match: { params } } = props
    const applicantId = params.applicantId
    const {user, positions, skills, applicants, company, experience, loadingApplicants, loadingOpenPositions, loadingUser, loadingCompany, hasCompany, dispatch} = props

    useEffect(() => {
        dispatch(fetchApplicantExperience(params.applicantId))
    }, [params.applicantId, dispatch])
    
    if (loadingUser || loadingCompany || loadingOpenPositions || loadingApplicants) {
        return <h1>Loading...</h1>
    } else {
        const TheCV = () => (
            <Document>
              <Page size="A4" style={styles.page}>
                <View>
                    <Image src={company.logo} style={styles.logo} />
                    <Text style={styles.applicant_name}>{applicant.name}</Text>
                    <Text style={styles.text}>{applicant.about_me}</Text>
                </View>
                <Text style={styles.title}>Skills</Text>
                <View style={styles.container}>
                {Object.keys(applicant.skills).map((key)=>(
                    <Text style={styles.skill}>{skills[applicant.skills[key]].title}</Text>
                ))}
                </View>
                <Text style={styles.title}>Experience</Text>
                {Object.keys(experience).map((key)=>(
                <View style={{borderBottom: '1px solid #efefef', paddingBottom: '10px'}}>
                    <Text style={{...styles.text, ...styles.bold}}>{experience[key].position} @ {experience[key].company} in {experience[key].location}</Text>
                    <Text style={styles.text}>{experience[key].description}</Text>
                    <Text style={styles.text}>
                    {experience[key].current
                    ? <p>{moment(new Date(experience[key].date_start.seconds*1000)).format("DD.MM.YYYY")} - {"Current"}</p>
                    : <p>{moment(new Date(experience[key].date_start.seconds*1000)).format("DD.MM.YYYY")} - {moment(new Date(experience[key].date_end.seconds*1000)).format("DD.MM.YYYY")}</p>
                    }
                    </Text>
                </View>
                ))}
              </Page>
            </Document>
        )
        var applicant = applicants[applicantId]
        return(<div>
        <Grid container>
            <Grid item xs={12}>
                <IconButton aria-label="back" to={'/applicants/'+applicantId} component={Link}>
                    <ArrowBack fontSize="large" />
                </IconButton>
            </Grid>
        </Grid>
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={12}>
                <h1>{applicant.name}´s CV</h1>
            </Grid>
            <Grid item xs={12}>
                <PDFViewer style={{width: '100%', minHeight: 1200}}>
                    <TheCV />
                </PDFViewer>
            </Grid>
        </Grid>
        </div>)
    }
}

export default withRouter(connect((state) => {
    return {
        user: state.user.user,
        positions: state.openpositions.positions,
        skills: state.project.skills,
        applicants: state.applicants.applicants,
        company: state.company.company,
        experience: state.applicants.experience,
        loadingApplicants: state.applicants.loadingApplicants,
        loadingOpenPositions: state.openpositions.loadingOpenPositions,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.company.loadingCompany,
    }
})(GenerateCV))