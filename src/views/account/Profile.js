import React, { Component } from 'react';
import { Route } from 'react-router-dom'
import Firebase from 'firebase/app'

import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';

import logOut from '../../actions/logOut'

class Profile extends Component {
    constructor(props) {
        super(props);
        this.state = {
            phone: "",
            address: "",
            city: "",
            zip: "",
            country: "",
            state: ""
        };
    }

    componentDidMount() {
        const auth = this.props.auth;
        var userRef = Firebase.firestore().collection("users").doc(auth.uid);
        userRef.get().then((doc) => {
            if (doc.exists) {
                this.setState({phone: doc.data().phone})
                this.setState({address: doc.data().address})
                this.setState({city: doc.data().city})
                this.setState({zip: doc.data().zip})
                this.setState({country: doc.data().country})
                this.setState({state: doc.data().state})
            } else {
                console.log("No such document!");
            }
        }).catch((error) => {
            console.log("Error getting document:", error);
        });
    }

    updateProfile(auth) {
        var userRef = Firebase.firestore().collection("users").doc(auth.uid);
        userRef.update({
            phone: this.state.phone,
            address: this.state.address,
            city: this.state.city,
            zip: this.state.zip,
            country: this.state.country,
            state: this.state.state
        });
        alert("Your profile has been updated")
    }

    render() {
        const auth = this.props.auth;
    
        return (
        <Route render={({history}) => (
            <div>
            <Grid container spacing={3} style={{maxWidth: '1200px', paddingBottom: '100px'}}>
                <Grid item md={4}>
                <img src={auth.photoURL} alt={auth.displayName} width="200" height="200" />
                <p><strong>{auth.displayName}</strong></p>
                <p>{auth.email}</p>
                <Button variant="contained" color="primary" onClick={() => logOut().then( () => history.push(`/`)) }>log out</Button>
                </Grid>
                <Grid item md={8}>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                        <h2>Update profile</h2>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField label="Phone" fullWidth value={this.state.phone} onChange={(e)=>this.setState({phone: e.target.value})} />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField label="Address" fullWidth value={this.state.address} onChange={(e)=>this.setState({address: e.target.value})} />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField label="City" fullWidth value={this.state.city} onChange={(e)=>this.setState({city: e.target.value})} />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField label="Postal code" fullWidth value={this.state.zip} onChange={(e)=>this.setState({zip: e.target.value})} />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField label="State" fullWidth value={this.state.state} onChange={(e)=>this.setState({state: e.target.value})} />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField label="Country" fullWidth value={this.state.country} onChange={(e)=>this.setState({country: e.target.value})} />
                        </Grid>
                        <Grid item xs={12}>
                            <Button variant="contained" color="primary" onClick={()=>this.updateProfile(auth)}>Update</Button>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
            </div>
        )} />
        )
    }
}
 
export default Profile;