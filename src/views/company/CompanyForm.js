import React from 'react'
import Firebase from 'firebase/app'
import 'firebase/storage'
import FileUploader from 'react-firebase-file-uploader'

import { connect } from 'react-redux'

import {Grid, Button, TextField, LinearProgress, CircularProgress} from '@material-ui/core'

const CompanyForm = (props) => {
    var {company, uploadingLogo, uploadingLogoStatus, dispatch} = props
    return (
        <Grid container spacing={3}>
            <Grid item sm={6}>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <TextField label="Company name" fullWidth value={company.name} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {name: e.target.value}})}/>
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Business ID" fullWidth value={company.business_id} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {business_id: e.target.value}})}/>
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Industry" fullWidth value={company.industry} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {industry: e.target.value}})} />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Website" fullWidth value={company.website} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {website: e.target.value}})} />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Contact email" fullWidth value={company.contact_email} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {contact_email: e.target.value}})} />
                    </Grid>
                </Grid>
            </Grid>
            <Grid item sm={6}>
                <center>
                    <img src={company.logo ? company.logo :  "https://via.placeholder.com/640x360?text=Upload+your+logo"} alt="Company logo" style={{width:'100%',height:'auto'}} />
                </center>
                <Button variant="contained" component="label" fullWidth>
                    Upload a logo
                    <FileUploader
                        hidden
                        accept="image/*"
                        name="logo"
                        randomizeFilename
                        storageRef={Firebase.storage().ref("logos")}
                        onProgress={(progress)=>{
                            dispatch({ 'type': 'COMPANY_UPLOADING_LOGO_STATUS', 'payload': progress })
                        }}
                        onUploadStart={() => {
                            dispatch({ 'type': 'COMPANY_UPLOADING_LOGO_START' })
                        }}
                        onUploadSuccess={(filename)=>{
                            Firebase.storage().ref("logos").child(filename).getDownloadURL().then((url) => {
                                dispatch({ 'type': 'COMPANY_UPLOADING_LOGO_DONE', 'payload': url})
                            });
                        }}/>
                </Button>
                { uploadingLogo ? <center><br/><CircularProgress /><br/><LinearProgress variant="determinate" value={uploadingLogoStatus} /></center> : null }
            </Grid>
            <Grid item xs={12}>
                <TextField label="Description" fullWidth multiline rows={4} value={company.description} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {description: e.target.value}})} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="Billing address" fullWidth value={company.address} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {address: e.target.value}})} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="City" fullWidth value={company.city} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {city: e.target.value}})} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="State" fullWidth value={company.state} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {state: e.target.value}})} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="Postal code" fullWidth value={company.zip} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {zip: e.target.value}})} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="Country" fullWidth value={company.country} onChange={(e)=>dispatch({type: 'COMPANY_CHANGE', payload: {country: e.target.value}})} />
            </Grid>
        </Grid>
    )
}

export default connect((state) => {
    return {
      company: state.company.company,
      uploadingLogo: state.company.uploadingLogo,
      uploadingLogoStatus: state.company.uploadingLogoStatus,
    }
})(CompanyForm)