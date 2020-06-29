import React from 'react'
import { Grid, TextField, InputLabel, Switch, FormControlLabel, Button, IconButton, Paper } from '@material-ui/core'
import DeleteIcon from '@material-ui/icons/Delete'
import MomentUtils from '@date-io/moment'
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers'
import moment from 'moment'

const Experience = (props) => {
    const {new_applicant, new_experience, dispatch} = props

    const ExperienceTimeIntervalWidget = (props) => {
        const {experience} = props
        var timeStart = ""
        var timeEnd = ""
        if (experience.date_start.seconds) {
            timeStart = moment(experience.date_start.seconds * 1000).format("DD.MM.YYYY")
            if (experience.current) {
                timeEnd = "Current"
            } else {
                timeEnd = moment(experience.date_end.seconds * 1000).format("DD.MM.YYYY")
            }
        } else {
            timeStart = moment(experience.date_start).format("DD.MM.YYYY")
            if (experience.current) {
                timeEnd = "Current"
            } else {
                timeEnd = moment(experience.date_end).format("DD.MM.YYYY")
            }
        }
        return <p>{timeStart} - {timeEnd}</p>
    }

    return (<Grid container>
        <MuiPickersUtilsProvider utils={MomentUtils}>
        <Grid item xs={12} style={{paddingTop: 20}}>
            <InputLabel>Experience</InputLabel>
        </Grid>
        <Grid item xs={12} style={{paddingTop:10}}>
            <Grid container>
                {new_applicant.experience.map((i, key)=>(
                    <Grid container style={{paddingTop:10, paddingBottom:10}} key={key}>
                        <Grid item xs={10}>
                            <p><strong>{new_applicant.experience[key].position} @ {new_applicant.experience[key].company} in {new_applicant.experience[key].location}</strong></p>
                            <p>{new_applicant.experience[key].description}</p>
                            <ExperienceTimeIntervalWidget experience={new_applicant.experience[key]} />
                        </Grid>
                        <Grid item xs={2}>
                            <IconButton aria-label="delete" style={{float:'right'}} onClick={()=>{
                                dispatch({type:'REMOVE_EXPERIENCE_FROM_NEW_APPLICANT', payload: key})
                            }}>
                                <DeleteIcon />
                            </IconButton>
                        </Grid>    
                        <hr/>
                    </Grid>
                ))}
            </Grid>
        </Grid>
        <Grid item xs={12}>
            <Grid container spacing={3} style={{paddingTop:0, paddingBottom: 20}} component={Paper}>
                <Grid item md={6}>
                    <KeyboardDatePicker fullWidth margin="normal" label="Position start date" format="D.MM.yyyy" value={new_experience.start_date}
                    onChange={(date)=>{
                        if (date !== null) dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {start_date: date.toString()}})
                    }}
                    />
                </Grid>
                <Grid item md={6}>
                    <KeyboardDatePicker fullWidth margin="normal" label="Position end date" format="D.MM.yyyy" value={new_experience.end_date}
                    onChange={(date)=>{
                        if (date !== null) dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {end_date: date.toString()}})
                    }}
                    />
                </Grid>
                <Grid item md={6}>
                    <TextField label="Company name" fullWidth value={new_experience.company} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {company: e.target.value}})} />
                </Grid>
                <Grid item md={6}>
                    <TextField label="Position" fullWidth value={new_experience.position} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {position: e.target.value}})} />
                </Grid>
                <Grid item md={6}>
                    <TextField label="Location" fullWidth value={new_experience.location} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {location: e.target.value}})} />
                </Grid>
                <Grid item md={6}>
                    <TextField label="Description" fullWidth value={new_experience.description} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {description: e.target.value}})} />
                </Grid>
                <Grid item xs={6}>
                    <FormControlLabel 
                        control={
                            <Switch checked={new_experience.current} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {current: e.target.checked}})} />
                        }
                        label="Current position"
                    />
                </Grid>
                <Grid item xs={6}>
                    <Button style={{float:'right'}} variant="contained" color="secondary" onClick={()=>{
                        dispatch({type: 'ADD_EXPERIENCE_TO_NEW_APPLICANT'})
                    }}>Add experience</Button>
                </Grid>
            </Grid>
        </Grid>
        </MuiPickersUtilsProvider>
    </Grid>)
}

export default Experience