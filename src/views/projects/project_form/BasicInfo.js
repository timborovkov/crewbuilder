import React from 'react'
import { Grid, TextField } from '@material-ui/core'

const BasicInfo = (props) => {
    const {new_project, dispatch} = props
    return (<Grid container>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Name" fullWidth value={new_project.name} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {name: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Description" fullWidth multiline rows={4} value={new_project.description} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {description: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Hourly billing in EUR" fullWidth value={new_project.hourly_billing} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {hourly_billing: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Estimated monthly hours" fullWidth value={new_project.hours_per_month} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {hours_per_month: e.target.value}})} />
    </Grid>
    <Grid item xs={12} style={{paddingTop:20}}>
        <TextField label="Required experience in years" fullWidth value={new_project.required_experience} onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {required_experience: e.target.value}})} />
    </Grid>
    </Grid>)
}

export default BasicInfo