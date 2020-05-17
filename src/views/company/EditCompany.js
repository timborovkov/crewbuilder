import React, { Component } from 'react';
import Firebase from 'firebase/app'
import 'firebase/storage';
import FileUploader from "react-firebase-file-uploader";

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField';

class EditCompany extends Component {
    constructor(props) {
        super(props);
        this.state = {
            companyId: "",
            logo: "",
            name: " ",
            business_id: " ",
            industry: " ",
            description: " ",
            address: " ",
            city: " ",
            state: " ",
            zip: " ",
            country: " "
        };
    }
    componentDidMount() {
        const auth = this.props.auth;
        const companyData = this.props.company;
        const companyId = this.props.companyId;

        this.setState({
            companyId: companyId,
            logo: companyData.logo,
            name: companyData.name,
            business_id: companyData.business_id,
            industry: companyData.industry,
            description: companyData.description,
            address: companyData.address,
            city: companyData.city,
            state: companyData.state,
            zip: companyData.zip,
            country: companyData.country,
        })
    }
    updateCompany(auth) {
        var companyRef = Firebase.firestore().collection("company").doc(this.state.companyId);
        companyRef.update({
            name: this.state.name,
            business_id: this.state.business_id,
            industry: this.state.industry,
            description: this.state.description,
            address: this.state.address,
            city: this.state.city,
            state: this.state.state,
            zip: this.state.zip,
            country: this.state.country,
            logo: this.state.logo
        })
        alert("Company updated")
    }
    handleUploadError(error) {
        console.error(error);
    }
    render() {
        const auth = this.props.auth;
        var self = this;
        return (
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12}>
                    <h1>Edit company</h1> 
                </Grid>
                <Grid item sm={6}>
                    <TextField label="Company name" fullWidth value={this.state.name} onChange={(e)=>{
                        this.setState({
                            name: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item sm={6}>
                    <TextField label="Business ID" fullWidth value={this.state.business_id} onChange={(e)=>{ 
                        this.setState({
                            business_id: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item sm={6}>
                    <TextField label="Industry" fullWidth value={this.state.industry} onChange={(e)=>{
                        this.setState({
                            industry: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item sm={6}>
                    <center>
                        <img src={this.state.logo} width={100} />
                    </center>
                    <Button variant="contained" component="label" fullWidth>
                        Upload a logo
                        <FileUploader
                            hidden
                            accept="image/*"
                            name="logo"
                            randomizeFilename
                            storageRef={Firebase.storage().ref("logos")}
                            onUploadError={this.handleUploadError}
                            onProgress={(progress)=>{
                                console.log(progress)
                            }}
                            onUploadSuccess={(filename)=>{
                                Firebase
                                .storage()
                                .ref("logos")
                                .child(filename)
                                .getDownloadURL()
                                .then((url) => {
                                    self.setState({
                                        logo: url
                                    })
                                });
                            }}
                        />
                    </Button>
                </Grid>
                <Grid item xs={12}>
                    <TextField label="Description" fullWidth multiline rows={4} value={this.state.description} onChange={(e)=>{
                        this.setState({
                            description: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item sm={6}>
                    <TextField label="Billing address" fullWidth value={this.state.address} onChange={(e)=>{
                        this.setState({
                            address: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item sm={6}>
                    <TextField label="City" fullWidth value={this.state.city} onChange={(e)=>{
                        this.setState({
                            city: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item sm={6}>
                    <TextField label="State" fullWidth value={this.state.state} onChange={(e)=>{
                        this.setState({
                            state: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item sm={6}>
                    <TextField label="Postal code" fullWidth value={this.state.zip} onChange={(e)=>{
                        this.setState({
                            zip: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item sm={6}>
                    <TextField label="Country" fullWidth value={this.state.country} onChange={(e)=>{
                        this.setState({
                            country: e.target.value
                        })
                    }} />
                </Grid>
                <Grid item xs={12}>
                    <Button variant="contained" color="primary" onClick={()=>this.updateCompany(auth)}>Update</Button>
                </Grid>
            </Grid>
        )
    }
}

export default EditCompany