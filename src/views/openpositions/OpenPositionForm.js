import React from 'react'
import { Grid, Button, TextField, ListItemIcon, ListItemText, ListItem, List, Checkbox, InputLabel, NativeSelect, LinearProgress, CircularProgress } from '@material-ui/core'

import Firebase from 'firebase/app'
import 'firebase/storage'
import FileUploader from 'react-firebase-file-uploader'

const OpenPositionForm = (props) => {
    const {new_position, skills, uploadingHeroBanner, uploadingHeroBannerStatus, dispatch} = props

    return (
    <Grid container>
        <Grid item xs={12} style={{paddingTop:20}}>
            <TextField label="Title" fullWidth value={new_position.title} onChange={(e)=>dispatch({type: "NEW_OPENPOSTION_CHANGE", payload: {title: e.target.value}})} />
        </Grid>
        <Grid item xs={12} style={{paddingTop:20}}>
            <TextField label="Location eg. Helsinki, remote" fullWidth value={new_position.location} onChange={(e)=>dispatch({type: "NEW_OPENPOSTION_CHANGE", payload: {location: e.target.value}})} />
        </Grid>
        <Grid item xs={12} style={{paddingTop:20}}>
            <InputLabel>Position type</InputLabel>
            <NativeSelect fullWidth value={new_position.type} onChange={(e)=>dispatch({type: "NEW_OPENPOSTION_CHANGE", payload: {type: e.target.value}})}>
                <option value="contract">Contract</option>
                <option value="freelance">Freelance</option>
                <option value="single project">Single project</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="internship">Internship</option>
                <option value="summer job">Summer job</option>
            </NativeSelect>
        </Grid>
        <Grid item xs={12} style={{paddingTop:20}}>
            <TextField label="Description" fullWidth multiline rows={4} value={new_position.description} onChange={(e)=>dispatch({type: "NEW_OPENPOSTION_CHANGE", payload: {description: e.target.value}})} />
        </Grid>
        <Grid item xs={12} style={{paddingTop:20}}>
            <TextField label="Requirements" fullWidth multiline rows={4} value={new_position.requirements} onChange={(e)=>dispatch({type: "NEW_OPENPOSTION_CHANGE", payload: {requirements: e.target.value}})} />
        </Grid>
        <Grid item xs={12} style={{paddingTop:20}}>
            <TextField label="Required experience in years" fullWidth value={new_position.required_experience} onChange={(e)=>dispatch({type: "NEW_OPENPOSTION_CHANGE", payload: {required_experience: e.target.value}})} />
        </Grid>
        <Grid item md={6} style={{paddingTop:20}}>
            <InputLabel>Skills required</InputLabel>
            <List style={{maxHeight: '300px', overflow: 'auto'}}>
            {
                Object.keys(skills).map(key => 
                    <ListItem key={key} style={{paddingTop: 5, paddingBottom: 5}}>
                        <ListItemIcon>
                            <Checkbox
                                edge="start"
                                tabIndex={-1}
                                disableRipple
                                onChange={(e)=>{
                                    const checked = e.target.checked
                                    dispatch({type: "NEW_OPENPOSTION_CHANGE_SKILLS", payload: {key: key, checked: checked}})
                                }}
                            />
                        </ListItemIcon>
                        <ListItemText
                            primary={skills[key].title}
                        />
                    </ListItem>
                )
            }
            </List>
        </Grid>
        <Grid item md={6}>
            <center>
                <img src={new_position.hero_banner ? new_position.hero_banner :  "https://via.placeholder.com/640x360?text=Upload+your+banner"} alt="Open position banner" style={{width:'100%',height:'auto'}} />
            </center>
            <Button variant="contained" component="label" fullWidth>
                Upload a hero banner for this position
                <FileUploader
                    hidden
                    accept="image/*"
                    name="openposition_hero_banner"
                    randomizeFilename
                    storageRef={Firebase.storage().ref("openposition_hero_banners")}
                    onProgress={(progress)=>{
                        dispatch({ 'type': 'POSITION_UPLOADING_HERO_STATUS', 'payload': progress })
                    }}
                    onUploadStart={() => {
                        dispatch({ 'type': 'POSITION_UPLOADING_HERO_START' })
                    }}
                    onUploadSuccess={(filename)=>{
                        Firebase.storage().ref("openposition_hero_banners").child(filename).getDownloadURL().then((url) => {
                            dispatch({ 'type': 'POSITION_UPLOADING_HERO_DONE', 'payload': url})
                        });
                    }}/>
            </Button>
            { uploadingHeroBanner ? <center><br/><CircularProgress /><br/><LinearProgress variant="determinate" value={uploadingHeroBannerStatus} /></center> : null }
        </Grid>
    </Grid>
    )
}

export default OpenPositionForm