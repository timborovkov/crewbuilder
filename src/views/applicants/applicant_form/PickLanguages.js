import React, {useEffect,useState} from 'react'
import { Grid, TextField, InputLabel, Button, Chip } from '@material-ui/core'
import Autocomplete from '@material-ui/lab/Autocomplete'

const PickLanguages = (props) => {
    const {new_applicant, languages, dispatch} = props

    const [skillOptions, setSkillOptions] = useState([])
    const [skillToAdd, setSkillToAdd] = useState('')

    useEffect(() => {
        var newSkillOptions = []
        Object.keys(languages).map((objectKey) => {
            newSkillOptions.push({title: languages[objectKey].title, key: objectKey})
            return true
        })
        setSkillOptions(newSkillOptions)
    }, [languages])

    return (<Grid container>
    <Grid item xs={12} style={{paddingTop:20}}>
        <InputLabel style={{paddingBottom: 10}}>Languages</InputLabel>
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
                renderInput={(params) => <TextField {...params} label="Applicant languages" variant="outlined" />}
                />
            </Grid>
            <Grid item xs={3}>
                <Button variant="contained" color="primary" style={{height: '100%', width: '100%'}} onClick={()=>{
                    var newLanguages = [...new_applicant.languages]
                    if (!newLanguages.includes(skillToAdd.key)) {
                        newLanguages.push(skillToAdd.key)
                        dispatch({type: "NEW_APPLICANT_CHANGE", payload: {languages: newLanguages}})
                    }
                }}>Add</Button>
            </Grid>
        </Grid>
        <ul style={{display: 'flex', flexWrap: 'wrap', listStyle: 'none', margin: 0, padding: 0, marginTop: 10, marginBottom: 20}}>
            {new_applicant.languages.map((key) => {
                return (
                    <li key={key} style={{padding: 5}}>
                        <Chip label={languages[key].title} onDelete={()=>{
                            var newLanguages = [...new_applicant.languages]
                            newLanguages = newLanguages.filter(e => e !== key)
                            dispatch({type: "NEW_APPLICANT_CHANGE", payload: {languages: newLanguages}})
                        }}/>
                    </li>
                )
            })}
        </ul>
    </Grid>
    </Grid>)
}

export default PickLanguages