import React, { useState, useEffect } from 'react';
import Firebase from 'firebase/app'
import 'firebase/storage';
import FileUploader from "react-firebase-file-uploader";

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField';
import LinearProgress from '@material-ui/core/LinearProgress';
import CircularProgress from '@material-ui/core/CircularProgress'

import Image from 'material-ui-image';

const updateCompany = (companyId, company) => {
    var companyRef = Firebase.firestore().collection("company").doc(companyId);
    companyRef.update({
        name: company.name,
        business_id: company.business_id,
        industry: company.industry,
        description: company.description,
        address: company.address,
        city: company.city,
        state: company.state,
        zip: company.zip,
        country: company.country,
        logo: company.logo
    })
    alert("Company updated")
}

const EditCompany = (props) => {
    const auth = props.auth;
    const companyId = props.companyId;

    const [company, setCompany] = useState({
        address:"",
        business_id:"",
        city:"",
        country:"",
        description:"",
        industry:"",
        logo:"",
        name:"",
        state:"",
        zip:"00180"
    });
    const [uploadprogress, setUploadProgress] = useState(0);
    const [uploadingNow, setUploadingNow] = useState(false);

    // Similar to componentDidMount and componentDidUpdate:
    useEffect(() => {
        var companyRef = Firebase.firestore().collection("company").doc(companyId);
        companyRef.get().then((doc) => {
            if (doc.exists) {
                setCompany(doc.data())
                console.log(JSON.stringify(doc.data()))
            }
        });
    }, []); // Empty array to make it run only 1 time

    return (
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={12}>
                <h1>Edit company</h1> 
            </Grid>
            <Grid item sm={6}>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <TextField label="Company name" fullWidth value={company.name} onChange={(e)=>{
                            setCompany({
                                ...company,
                                name: e.target.value
                            })
                        }} />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Business ID" fullWidth value={company.business_id} onChange={(e)=>{ 
                            setCompany({
                                ...company,
                                business_id: e.target.value
                            })
                        }} />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Industry" fullWidth value={company.industry} onChange={(e)=>{
                            setCompany({
                                ...company,
                                industry: e.target.value
                            })
                        }} />
                    </Grid>
                </Grid>

            </Grid>
            <Grid item sm={6}>
                <center>
                    <Image
                        onClick={() => console.log('onClick')}
                        src={company.logo ? company.logo :  "https://via.placeholder.com/640x360?text=Upload+your+logo"}
                        aspectRatio={(16/9)}
                    />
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
                            setUploadProgress(progress)
                        }}
                        onUploadStart={() => {
                            setUploadingNow(true)
                        }}
                        onUploadSuccess={(filename)=>{
                            Firebase
                            .storage()
                            .ref("logos")
                            .child(filename)
                            .getDownloadURL()
                            .then((url) => {
                                alert("Image uploaded")
                                setUploadingNow(false)
                                setCompany({
                                    ...company,
                                    logo: url
                                })
                            });
                        }}
                    />
                </Button>
                { uploadingNow ? <center><br/><CircularProgress /><br/><LinearProgress variant="determinate" value={uploadprogress} /></center> : null }
            </Grid>
            <Grid item xs={12}>
                <TextField label="Description" fullWidth multiline rows={4} value={company.description} onChange={(e)=>{
                    setCompany({
                        ...company,
                        description: e.target.value
                    })
                }} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="Billing address" fullWidth value={company.address} onChange={(e)=>{
                    setCompany({
                        ...company,
                        address: e.target.value
                    })
                }} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="City" fullWidth value={company.city} onChange={(e)=>{
                    setCompany({
                        ...company,
                        city: e.target.value
                    })
                }} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="State" fullWidth value={company.state} onChange={(e)=>{
                    setCompany({
                        ...company,
                        state: e.target.value
                    })
                }} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="Postal code" fullWidth value={company.zip} onChange={(e)=>{
                    setCompany({
                        ...company,
                        zip: e.target.value
                    })
                }} />
            </Grid>
            <Grid item sm={6}>
                <TextField label="Country" fullWidth value={company.country} onChange={(e)=>{
                    setCompany({
                        ...company,
                        country: e.target.value
                    })
                }} />
            </Grid>
            <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={()=>updateCompany(companyId,company)}>Update</Button>
            </Grid>
        </Grid>
    )
}

export default EditCompany