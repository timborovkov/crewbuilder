import React from 'react'
import { Button, Paper, Grid, TableRow, TableContainer, TableCell, TableBody, Table } from '@material-ui/core'
import moment from 'moment'
import { Link, withRouter } from 'react-router-dom'

const Overview = (props) => {

    const positions = props.positions
    const skills = props.skills
    const languages = props.languages
    const applicant = props.applicant
    const experience = props.experience
    const education = props.education

    var applicant_skills = [];
    for (let i = 0; i < applicant.skills.length; i++) {
        applicant_skills.push(<li key={i}>{skills[applicant.skills[i]].title}</li>)
    }

    var applicant_languages = [];
    for (let i = 0; i < applicant.languages.length; i++) {
        applicant_languages.push(<li key={i}>{languages[applicant.languages[i]].title}</li>)
    }

    const date_created = moment(new Date(applicant.date_created.seconds*1000)).format("DD.MM.YYYY HH.mm");

    return (<div>
    <div style={{marginBottom: '30px'}}>
        <h4>About</h4>
        {applicant.about_me}
    </div>
    <TableContainer component={Paper}>
        <Table aria-label="simple table">
            <TableBody>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Application created</b>
                    </TableCell>
                    <TableCell align="right">{date_created}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>CV</b>
                    </TableCell>
                    <TableCell align="right"><Button variant="contained" href={applicant.cv_url} target="_blank">View</Button></TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Portal password</b>
                    </TableCell>
                    <TableCell align="right">{applicant.portal_password}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Email</b>
                    </TableCell>
                    <TableCell align="right">{applicant.email}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Phone</b>
                    </TableCell>
                    <TableCell align="right">{applicant.phone}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Location</b>
                    </TableCell>
                    <TableCell align="right">{applicant.location}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row"><b>Applied to</b></TableCell>
                    <TableCell align="right"><Link style={{color:'#000'}} to={"/openpositions/"+applicant.position_applied_to}>{positions[applicant.position_applied_to].title}</Link></TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Skills</b>
                    </TableCell>
                    <TableCell align="right">
                        <ul style={{listStyle: 'none'}}>
                            {applicant_skills}
                        </ul>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Languages</b>
                    </TableCell>
                    <TableCell align="right">
                        <ul style={{listStyle: 'none'}}>
                            {applicant_languages}
                        </ul>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Experience</b>
                    </TableCell>
                    <TableCell align="right">{applicant.experience_in_years} years</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Availability</b>
                    </TableCell>
                    <TableCell align="right">{applicant.available_hours_per_month} hours/month</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Stage</b>
                    </TableCell>
                    <TableCell align="right">{applicant.stage}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Hourly rate</b>
                    </TableCell>
                    <TableCell align="right">{applicant.hourly_billing} € / hour VAT 0%</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Expected salary</b>
                    </TableCell>
                    <TableCell align="right">{applicant.expected_salary} € </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Experience</b>
                    </TableCell>
                    <TableCell align="right">
                        <Grid container>
                        {Object.keys(experience).map((key)=>(
                            <Grid item xs={12} style={{paddingTop:10, paddingBottom:10}} key={key}>
                                <p><strong>{experience[key].position} @ {experience[key].company} in {experience[key].location}</strong></p>
                                <p>{experience[key].description}</p>
                                {experience[key].current
                                ? <p>{moment(new Date(experience[key].date_start.seconds*1000)).format("DD.MM.YYYY")} - {"Current"}</p>
                                : <p>{moment(new Date(experience[key].date_start.seconds*1000)).format("DD.MM.YYYY")} - {moment(new Date(experience[key].date_end.seconds*1000)).format("DD.MM.YYYY")}</p>
                                }
                                <hr/>
                            </Grid>
                        ))}
                        </Grid>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell component="th" scope="row">
                        <b>Education</b>
                    </TableCell>
                    <TableCell align="right">
                        <Grid container>
                        {Object.keys(education).map((key)=>(
                            <Grid item xs={12} style={{paddingTop:10, paddingBottom:10}} key={key}>
                                <p><strong>{education[key].degree_and_field_of_studies} @ {education[key].school}</strong></p>
                                <p>{education[key].description}</p>
                                <p>{education[key].year_start} - {education[key].year_end}</p>
                                <hr/>
                            </Grid>
                        ))}
                        </Grid>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    </TableContainer>
    </div>)

}

export default withRouter(Overview)