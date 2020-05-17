import React, { useState } from 'react';
import Firebase from 'firebase/app';
import 'firebase/storage';
import FileUploader from "react-firebase-file-uploader";

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField';

const createCompany = (company, auth) => {
    Firebase.firestore().collection('company').add(company)
    .then( (e) => {
        const companyId = e.id
        var userRef = Firebase.firestore().collection("users").doc(auth.uid);
        userRef.update({
            company: companyId,
            role: "admin"
        });
        alert("Company created")
    })
    .catch( error => {
      alert(`Whoops, couldn't create the post: ${error.message}`)
    })
}

const handleUploadError = error => {
  console.error(error);
};

const AddCompany = (props) => {
    var auth = props.auth;

    const [company, setCompany] = useState({});

    return <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
        <Grid item xs={12}>
            <h1>You are not yet member of any company, get started by creating a new one.</h1>
        </Grid>
        <Grid item sm={6}>
            <TextField label="Company name" fullWidth value={company.name} onChange={(e)=>{
                setCompany({
                    ...company,
                    name: e.target.value
                })
            }} />
        </Grid>
        <Grid item sm={6}>
            <TextField label="Business ID" fullWidth value={company.business_id} onChange={(e)=>{
                setCompany({
                    ...company,
                    business_id: e.target.value
                })
            }} />
        </Grid>
        <Grid item sm={6}>
            <Button variant="contained" component="label" fullWidth style={{height:'100%'}}>
                Upload a logo
                <FileUploader
                    hidden
                    accept="image/*"
                    name="logo"
                    randomizeFilename
                    storageRef={Firebase.storage().ref("logos")}
                    onUploadError={handleUploadError}
                    onUploadSuccess={(filename)=>{
                        Firebase
                        .storage()
                        .ref("logos")
                        .child(filename)
                        .getDownloadURL()
                        .then((url) => {
                            setCompany({
                                ...company,
                                logo: url
                            })
                        });
                    }}
                />
            </Button>
        </Grid>
        <Grid item sm={6}>
            <TextField label="Industry" fullWidth value={company.industry} onChange={(e)=>{
                setCompany({
                    ...company,
                    industry: e.target.value
                })
            }} />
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
            <TextField label="State" fullWidth  value={company.state} onChange={(e)=>{
                setCompany({
                    ...company,
                    state: e.target.value
                })
            }} />
        </Grid>
        <Grid item sm={6}>
            <TextField label="Postal code" fullWidth  value={company.zip} onChange={(e)=>{
                setCompany({
                    ...company,
                    zip: e.target.value
                })
            }} />
        </Grid>
        <Grid item sm={6}>
            <TextField label="Country" fullWidth  value={company.country} onChange={(e)=>{
                setCompany({
                    ...company,
                    country: e.target.value
                })
            }} />
        </Grid>
        <Grid item xs={12}>
            <Button variant="contained" color="primary" onClick={()=>createCompany(company, auth)}>Create</Button>
        </Grid>
    </Grid>
}

export default AddCompany