import React, {useState} from 'react'
import Firebase from 'firebase/app'
import {Grid, TextField, Button} from '@material-ui/core'

const Login = (props) => {
    const [password, setPassword] = useState('')
    const applicantId = props.applicantId
    const loginSuccess = props.loginSuccess
    const loginFailed = props.loginFailed

    const checkPassword = (thepassword) => {
        var loginToApplicantPortal = Firebase.functions().httpsCallable('loginToApplicantPortal');
        loginToApplicantPortal({password: thepassword, applicantId: applicantId}).then(function(result) {
            var data = result.data
            if (data.passwordCorrect) {
                loginSuccess({
                    ...data.profile,
                    password: password
                })
            } else {
                loginFailed()
            }
        })
    }

    return (
    <div>
        <Grid container spacing={3} style={{maxWidth:1200, marginLeft: 'auto', marginRight: 'auto', paddingTop: 70}}>
            <Grid item xs={12}>
                <h1>Applicant portal</h1>
                <h3>Sign in</h3>
                <TextField label="Password" type="password" fullWidth value={password} onChange={(e)=>setPassword(e.target.value)} style={{marginBottom:20}} />
                <Button variant="contained" color="primary" onClick={()=>checkPassword(password)}>Login</Button>
            </Grid>
        </Grid>
    </div>
    )
}

export default Login