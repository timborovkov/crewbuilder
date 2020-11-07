import React, {useEffect,useState} from 'react'
import { Grid, TextField, InputLabel, Button, Chip } from '@material-ui/core'
import Autocomplete from '@material-ui/lab/Autocomplete'

const PickLanguages = (props) => {
    const {new_position, languages, dispatch} = props

    const [languageOptions, setLanguageOptions] = useState([])
    const [languageToAdd, setLanguageToAdd] = useState('')

    useEffect(() => {
        var newLanguageOptions = []
        Object.keys(languages).map((objectKey) => {
            newLanguageOptions.push({title: languages[objectKey].title, key: objectKey})
            return true
        })
        setLanguageOptions(newLanguageOptions)
    }, [languages])

    return (<Grid container>
    <Grid item xs={12} style={{paddingTop:20}}>
        <InputLabel style={{paddingBottom: 10}}>Languages required</InputLabel>
        <Grid container spacing={3}>
            <Grid item xs={9}>
                <Autocomplete
                options={languageOptions}
                value={languageToAdd}
                onChange={(event, newValue) => {
                    setLanguageToAdd(newValue)
                }}
                getOptionSelected={(option, value) => true}
                getOptionLabel={(option) => {
                    if (option.title === undefined) { return ''; } else { return option.title; }
                }}
                fullWidth
                renderInput={(params) => <TextField {...params} label="Required languages for the position" variant="outlined" />}
                />
            </Grid>
            <Grid item xs={3}>
                <Button variant="contained" color="primary" style={{height: '100%', width: '100%'}} onClick={()=>{
                   dispatch({type: "NEW_OPENPOSTION_CHANGE_LANGUAGES", payload: {key: languageToAdd.key, checked: true}})
                }}>Add</Button>
            </Grid>
        </Grid>
        <ul style={{display: 'flex', flexWrap: 'wrap', listStyle: 'none', margin: 0, padding: 0, marginTop: 10, marginBottom: 20}}>
            {new_position.languages_required.map((key) => {
                return (
                    <li key={key} style={{padding: 5}}>
                        <Chip label={languages[key].title} onDelete={()=>{
                            dispatch({type: "NEW_OPENPOSTION_CHANGE_LANGUAGES", payload: {key: key, checked: false}})
                        }}/>
                    </li>
                )
            })}
        </ul>
    </Grid>
    </Grid>)
}

export default PickLanguages