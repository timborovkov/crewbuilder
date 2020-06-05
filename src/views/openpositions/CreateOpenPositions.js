import React from 'react'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'
import ListItemIcon from '@material-ui/core/ListItemIcon'
import ListItemText from '@material-ui/core/ListItemText'
import ListItem from '@material-ui/core/ListItem'
import List from '@material-ui/core/List'
import Checkbox from '@material-ui/core/Checkbox'
import IconButton from '@material-ui/core/IconButton'
import ArrowBack from '@material-ui/icons/ArrowBack'
import InputLabel from '@material-ui/core/InputLabel'
import NativeSelect from '@material-ui/core/NativeSelect'

import Firebase from 'firebase/app'
import 'firebase/storage'
import FileUploader from 'react-firebase-file-uploader'
import LinearProgress from '@material-ui/core/LinearProgress'
import CircularProgress from '@material-ui/core/CircularProgress'
import Image from 'material-ui-image'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import { createOpenPosition } from '../../redux/actions/openpositionsActions'

const CreateOpenPositions = (props) => {
    var {user, new_position, skills, loadingUser, loadingCompany, hasCompany, uploadingHeroBanner, uploadingHeroBannerStatus, dispatch} = props

    if (loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
        return (
            <div>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" to="/openpositions" component={Link}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <h1>Create open position</h1>
                </Grid>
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
                        <Image
                            src={new_position.hero_banner !== "" ? new_position.hero_banner :  "https://via.placeholder.com/1920x1080?text=Upload+your+banner"}
                            aspectRatio={(16/9)}
                        />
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
                <Grid item xs={12}>
                    <Button variant="contained" color="primary" onClick={()=>dispatch(createOpenPosition(new_position, user))}>Create</Button>
                </Grid>
            </Grid>
            </div>
        )
        } else {
            return <h1>You need to create or join company before creating new open positions</h1>
        }
    }
} 

export default withRouter(connect((state) => {
    return {
        user: state.user.user,
        new_position: state.openpositions.new_position,
        uploadingHeroBanner: state.openpositions.uploadingHeroBanner,
        uploadingHeroBannerStatus: state.openpositions.uploadingHeroBannerStatus,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.user.loadingCompany,
        hasCompany: state.company.userHasCompany,
        skills: state.project.skills
    }
})(CreateOpenPositions))