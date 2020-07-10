import React from 'react'
import { Grid, TextField, InputLabel, Button, IconButton, Paper } from '@material-ui/core'
import DeleteIcon from '@material-ui/icons/Delete'

const Education = (props) => {
    const {new_applicant, new_education, dispatch} = props

    return (<Grid container>
        <Grid item xs={12} style={{paddingTop: 20}}>
            <InputLabel>Education</InputLabel>
        </Grid>
        <Grid item xs={12} style={{marginTop:40}}>
            <Grid container>
                {new_applicant.education.map((i, key)=>(
                    <Grid container style={{paddingTop:10, paddingBottom:10}} key={key}>
                        <Grid item xs={10}>
                            <p><strong>{new_applicant.education[key].degree_and_field_of_studies} @ {new_applicant.education[key].school}</strong></p>
                            <p>{new_applicant.education[key].description}</p>
                            <p>{new_applicant.education[key].year_start} - {new_applicant.education[key].year_end}</p>
                        </Grid>
                        <Grid item xs={2}>
                            <IconButton aria-label="delete" style={{float:'right'}} onClick={()=>{
                                dispatch({type:'REMOVE_EDUCATION_FROM_NEW_APPLICANT', payload: key})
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
                    <TextField label="School name" fullWidth value={new_education.school} onChange={(e)=>dispatch({type: "NEW_EDUCATION_CHANGE", payload: {school: e.target.value}})} />
                </Grid>
                <Grid item md={6}>
                    <TextField label="Degree and field of studies" fullWidth value={new_education.degree_and_field_of_studies} onChange={(e)=>dispatch({type: "NEW_EDUCATION_CHANGE", payload: {degree_and_field_of_studies: e.target.value}})} />
                </Grid>
                <Grid item md={6}>
                    <TextField label="Year start" fullWidth value={new_education.year_start} onChange={(e)=>dispatch({type: "NEW_EDUCATION_CHANGE", payload: {year_start: e.target.value}})} />
                </Grid>
                <Grid item md={6}>
                    <TextField label="Year end" fullWidth value={new_education.year_end} onChange={(e)=>dispatch({type: "NEW_EDUCATION_CHANGE", payload: {year_end: e.target.value}})} />
                </Grid>
                <Grid item xs={12}>
                    <TextField label="Description" fullWidth value={new_education.description} onChange={(e)=>dispatch({type: "NEW_EDUCATION_CHANGE", payload: {description: e.target.value}})} />
                </Grid>
                <Grid item xs={12}>
                    <Button style={{float:'right'}} variant="contained" color="secondary" onClick={()=>{
                        dispatch({type: 'ADD_EDUCATION_TO_NEW_APPLICANT'})
                    }}>Add education</Button>
                </Grid>
            </Grid>
        </Grid>
    </Grid>)
}

export default Education