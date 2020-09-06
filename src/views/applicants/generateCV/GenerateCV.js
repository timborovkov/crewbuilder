import React, { useEffect } from 'react'
import { Grid, IconButton } from '@material-ui/core'
import { ArrowBack } from '@material-ui/icons'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'

import moment from 'moment'

import { Page, Text, Image, View, Document, PDFViewer, StyleSheet, Font } from '@react-pdf/renderer'

import {fetchApplicantExperience, fetchApplicantEducation, fetchApplicantPortfolio} from '../../../redux/actions/applicantsActions'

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
    title: {fontSize: '15px', marginTop: '10px', marginBottom: '10px', fontWeight: 600},
    container: {display:'flex',flexDirection: 'row',  flexWrap: 'wrap'},
    skill: {
        fontSize: '12px',
        margin: '0px 4px 4px 0px',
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
    const {skills, languages, applicants, company, experience, portfolio, education, loadingApplicants, loadingOpenPositions, loadingUser, loadingCompany, dispatch} = props

    useEffect(() => {
        dispatch(fetchApplicantExperience(params.applicantId))
        dispatch(fetchApplicantEducation(params.applicantId))
        dispatch(fetchApplicantPortfolio(params.applicantId))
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
                <Text style={styles.title}>Languages</Text>
                <View style={styles.container}>
                {Object.keys(applicant.languages).map((key)=>(
                    <Text style={styles.skill}>{languages[applicant.languages[key]].title}</Text>
                ))}
                </View>
                <Text style={styles.title}>Experience</Text>
                {Object.keys(experience).map((key)=>(
                <View style={{borderBottom: '1px solid #efefef', paddingBottom: '10px'}}>
                    <Text style={{...styles.text, ...styles.bold}}>{experience[key].position} @ {experience[key].company} in {experience[key].location}</Text>
                    <Text style={styles.text}>{experience[key].description}</Text>
                    <Text style={styles.text}>
                    {experience[key].current
                    ? <p>{moment(new Date(experience[key].date_start._seconds*1000)).format("DD.MM.YYYY")} - {"Current"}</p>
                    : <p>{moment(new Date(experience[key].date_start._seconds*1000)).format("DD.MM.YYYY")} - {moment(new Date(experience[key].date_end._seconds*1000)).format("DD.MM.YYYY")}</p>
                    }
                    </Text>
                </View>
                ))}
                <Text style={styles.title}>Education</Text>
                {Object.keys(education).map((key)=>(
                <View style={{borderBottom: '1px solid #efefef', paddingBottom: '10px'}}>
                    <Text style={{...styles.text, ...styles.bold}}>{education[key].degree_and_field_of_studies} @ {education[key].school}</Text>
                    <Text style={styles.text}>{education[key].description}</Text>
                    <Text style={styles.text}>{education[key].year_start} - {education[key].year_end}</Text>
                </View>
                ))}
                <Text style={styles.title}>Portfolio</Text>
                {Object.keys(portfolio).map((key)=>(
                <View style={{borderBottom: '1px solid #efefef', paddingBottom: '10px'}}>
                    <Text style={{...styles.text, ...styles.bold}}>{portfolio[key].title}</Text>
                    <Text style={{...styles.text, ...styles.bold}}>{portfolio[key].url}</Text>
                    <Text style={styles.text}>{portfolio[key].description}</Text>
                    <Text style={styles.text}>{moment(new Date(portfolio[key].date._seconds*1000)).format("DD.MM.YYYY")}</Text>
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
                <PDFViewer style={{width: '100%', minHeight: 1200, borderWidth: 0}}>
                    <TheCV />
                </PDFViewer>
            </Grid>
        </Grid>
        </div>)
    }
}

export default withRouter(connect((state) => {
    return {
        skills: state.project.skills,
        languages: state.project.languages,
        applicants: state.applicants.applicants,
        company: state.company.company,
        experience: state.applicants.experience,
        portfolio: state.applicants.portfolio,
        education: state.applicants.education,
        loadingApplicants: state.applicants.loadingApplicants,
        loadingOpenPositions: state.openpositions.loadingOpenPositions,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.company.loadingCompany,
    }
})(GenerateCV))