import React from 'react'
import { Grid, FormControlLabel, Switch } from '@material-ui/core'

import MomentUtils from '@date-io/moment'
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers'

const StartEnd = (props) => {
    const {new_project, dispatch} = props
    return (
    <MuiPickersUtilsProvider utils={MomentUtils}>
    <Grid container>
    <Grid item xs={6}>
        <KeyboardDatePicker style={{width: '100%'}} margin="normal" label="Project start date" format="D.MM.yyyy" value={new_project.start_date}
        onChange={(date)=>{
            dispatch({type: "NEW_PROJECT_CHANGE", payload: {start_date: date.toString()}})
        }}
        />
    </Grid>
    <Grid item xs={6}>
        {!new_project.no_end_date &&
            <KeyboardDatePicker style={{width: '100%'}}  margin="normal" label="Project end date" format="D.MM.yyyy" value={new_project.end_date}
            onChange={(date)=>{
                dispatch({type: "NEW_PROJECT_CHANGE", payload: {end_date: date.toString()}})
            }}
            />
        }
    </Grid>
    <Grid item xs={12}>
        <FormControlLabel
            control={
            <Switch
                checked={new_project.no_end_date}
                onChange={(e)=>dispatch({type: "NEW_PROJECT_CHANGE", payload: {no_end_date: e.target.checked}})}
                color="primary"
            />
            }
            label="No end date for project"
        />
    </Grid>
    </Grid>
    </MuiPickersUtilsProvider>)
}

export default StartEnd