import React from 'react'
import { connect } from 'react-redux'
import {Grid, Button, TextField} from '@material-ui/core'
import Firebase from 'firebase/app'
import 'firebase/storage'
import FileUploader from 'react-firebase-file-uploader'
import { Link, withRouter } from 'react-router-dom'
import { saveLandingpage } from '../../redux/actions/landingpageActions'
import Wysiwyg from './editor/Wysiwyg'
import ColorPicker from 'material-ui-color-picker'

const LandingPage = (props) => {
    var {user, company, landingpage, landingpageId, hasCompany, loadingUser, loadingCompany, loadingLandingpage, dispatch} = props

    if (loadingUser || loadingCompany || loadingLandingpage) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            return (
                <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                    <Grid item xs={12}>
                        <h1>Recruitment landing page</h1>
                        <Button component={Link} to={'/landingpage/view/'+user.company} target="_blank" variant="contained" color="primary" style={{float: 'right'}}>View</Button>
                        <h2>Page hero</h2>
                    </Grid>
                    <Grid item md={6}>
                        <TextField label="Hero title" fullWidth value={landingpage.hero_title} onChange={(e)=>dispatch({type: "CHANGE_LANDINGPAGE", payload: {hero_title: e.target.value}})} />
                    </Grid>
                    <Grid item md={6}>
                        <TextField label="Hero subtitle" fullWidth value={landingpage.hero_subtitle} onChange={(e)=>dispatch({type: "CHANGE_LANDINGPAGE", payload: {hero_subtitle: e.target.value}})} />
                    </Grid>
                    <Grid item xs={12}>
                        <ColorPicker label="Hero title colour" fullWidth defaultValue="Pick colour" value={landingpage.title_colour} onChange={(colour)=>dispatch({type: "CHANGE_LANDINGPAGE", payload: {title_colour: colour}})} />
                    </Grid>
                    <Grid item xs={12}>
                        <center>
                            <img src={landingpage.hero_image ? landingpage.hero_image :  "https://via.placeholder.com/1280x720?text=Upload+your+hero+image"} alt="Landing page hero" style={{width:'100%',height:'auto'}} />
                        </center>
                        <Button variant="contained" component="label" fullWidth>
                            Upload a hero image
                            <FileUploader
                                hidden
                                accept="image/*"
                                name="hero_image"
                                randomizeFilename
                                storageRef={Firebase.storage().ref("landingpage_hero")}
                                onUploadSuccess={(filename)=>{
                                    Firebase.storage().ref("landingpage_hero").child(filename).getDownloadURL().then((url) => {
                                        dispatch({ type: 'CHANGE_LANDINGPAGE', payload: {hero_image: url}})
                                    })
                                }}/>
                        </Button>
                    </Grid>
                    <Grid item xs={12}>
                        <Wysiwyg landingpage={landingpage} dispatch={dispatch}/>
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained" color="primary" onClick={()=>{
                            dispatch(saveLandingpage(landingpageId, landingpage))
                        }}>Save</Button>
                    </Grid>
                </Grid>
            )
        } else {
            return <h1>You need to create or join a company before editing the recruitment landing page</h1>
        }
    }
}

export default withRouter(connect((state) => {
    return {
      user: state.user.user,
      company: state.company.company,
      landingpages: state.landingpage.landingpages,
      landingpage: state.landingpage.landingpage,
      landingpageId: state.landingpage.landingpageId,
      loadingUser: state.user.loadingUser,
      loadingCompany: state.company.loadingCompany,
      loadingLandingpage: state.landingpage.loadingLandingpage,
      hasCompany: state.company.userHasCompany,
    }
})(LandingPage))