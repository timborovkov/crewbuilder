import React from 'react'
import { Grid, TextField } from '@material-ui/core'

const BasicInfo = (props) => {
    const {new_applicant, dispatch} = props
    return (<Grid container>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Name" fullWidth value={new_applicant.name || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {name: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Website URL" fullWidth value={new_applicant.website || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {website: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Linkedin URL" fullWidth value={new_applicant.linkedin || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {linkedin: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Github URL" fullWidth value={new_applicant.github || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {github: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Email" fullWidth value={new_applicant.email || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {email: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Phone" fullWidth value={new_applicant.phone || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {phone: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Location" fullWidth value={new_applicant.location || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {location: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Experience in years" type="number" fullWidth value={new_applicant.experience_in_years || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {experience_in_years: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Available hours per month" type="number" fullWidth value={new_applicant.available_hours_per_month || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {available_hours_per_month: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Hourly billing € VAT 0%" type="number" fullWidth value={new_applicant.hourly_billing || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {hourly_billing: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Expected monthly salary €" type="number" fullWidth value={new_applicant.expected_salary || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {expected_salary: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="About" fullWidth multiline rows={4} value={new_applicant.about_me || ''} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {about_me: e.target.value}})} />
    </Grid>
    </Grid>)
}

export default BasicInfo