import React from 'react';

import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';

import { logoutUser, changeUser, saveUser } from '../../redux/actions/userActions'

const Profile = (props) => {
    const {user, dispatch} = props
    return (
        <Grid container spacing={3} style={{maxWidth: '1200px', paddingBottom: '100px'}}>
            <Grid item md={4}>
            <img src={user.photoURL} alt={user.displayName} width="200" height="200" />
            <p><strong>{user.displayName}</strong></p>
            <p>{user.email}</p>
            <Button variant="contained" color="primary" onClick={() => dispatch(logoutUser()) }>log out</Button>
            </Grid>
            <Grid item md={8}>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                    <h2>Update profile</h2>
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="Phone" fullWidth value={user.phone} onChange={(e)=>dispatch(changeUser({'phone': e.target.value}))} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="Address" fullWidth value={user.address} onChange={(e)=>dispatch(changeUser({'address': e.target.value}))} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="City" fullWidth value={user.city} onChange={(e)=>dispatch(changeUser({'city': e.target.value}))} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="Postal code" fullWidth value={user.zip} onChange={(e)=>dispatch(changeUser({'zip': e.target.value}))} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="State" fullWidth value={user.state} onChange={(e)=>dispatch(changeUser({'state': e.target.value}))} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="Country" fullWidth value={user.country} onChange={(e)=>dispatch(changeUser({'country': e.target.value}))} />
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained" color="primary" onClick={()=>dispatch(saveUser(user))}>Update</Button>
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default Profile