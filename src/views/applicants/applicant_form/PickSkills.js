import React, {useEffect,useState} from 'react'
import { Grid, TextField, InputLabel, Button, Chip } from '@material-ui/core'
import Autocomplete from '@material-ui/lab/Autocomplete'

const PickSkills = (props) => {
    const {new_applicant, skills, dispatch} = props

    const [skillOptions, setSkillOptions] = useState([])
    const [skillToAdd, setSkillToAdd] = useState('')

    useEffect(() => {
        var newSkillOptions = []
        Object.keys(skills).map((objectKey) => {
            newSkillOptions.push({title: skills[objectKey].title, key: objectKey})
            return true
        })
        setSkillOptions(newSkillOptions)
    }, [skills])

    return (<Grid container>
    <Grid item xs={12} style={{paddingTop:20}}>
        <InputLabel style={{paddingBottom: 10}}>Skills</InputLabel>
        <Grid container spacing={3}>
            <Grid item xs={9}>
                <Autocomplete
                options={skillOptions}
                value={skillToAdd}
                onChange={(event, newValue) => {
                    setSkillToAdd(newValue)
                }}
                getOptionSelected={(option, value) => true}
                getOptionLabel={(option) => {
                    if (option.title === undefined) { return ''; } else { return option.title; }
                }}
                fullWidth
                renderInput={(params) => <TextField {...params} label="Applicant skills" variant="outlined" />}
                />
            </Grid>
            <Grid item xs={3}>
                <Button variant="contained" color="primary" style={{height: '100%', width: '100%'}} onClick={()=>{
                    var newSkills = [...new_applicant.skills]
                    if (!newSkills.includes(skillToAdd.key)) {
                        newSkills.push(skillToAdd.key)
                        dispatch({type: "NEW_APPLICANT_CHANGE", payload: {skills: newSkills}})
                    }
                }}>Add</Button>
            </Grid>
        </Grid>
        <ul style={{display: 'flex', flexWrap: 'wrap', listStyle: 'none', margin: 0, padding: 0, marginTop: 10, marginBottom: 20}}>
            {new_applicant.skills.map((key) => {
                return (
                    <li key={key} style={{padding: 5}}>
                        <Chip label={skills[key].title} onDelete={()=>{
                            var newSkills = [...new_applicant.skills]
                            newSkills = newSkills.filter(e => e !== key)
                            dispatch({type: "NEW_APPLICANT_CHANGE", payload: {skills: newSkills}})
                        }}/>
                    </li>
                )
            })}
        </ul>
    </Grid>
    </Grid>)
}

export default PickSkills