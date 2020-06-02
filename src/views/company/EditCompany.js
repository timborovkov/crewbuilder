import React from 'react'
import Firebase from 'firebase/app'
import 'firebase/storage'
import FileUploader from "react-firebase-file-uploader"

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'
import LinearProgress from '@material-ui/core/LinearProgress'
import CircularProgress from '@material-ui/core/CircularProgress'
import IconButton from '@material-ui/core/IconButton'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import ListItem from '@material-ui/core/ListItem'
import List from '@material-ui/core/List'
import ListItemText from '@material-ui/core/ListItemText'

import CloseIcon from '@material-ui/icons/Close';

import Image from 'material-ui-image';

import {saveCompany} from '../../redux/actions/companyActions'

const EditCompany = (props) => {
    var {user, company, uploadingLogo, uploadingLogoStatus, emailToInviteToCompany, dispatch} = props
    return (
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={12}>
                <h2>Edit company</h2> 
            </Grid>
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
                </Grid>

            </Grid>
            <Grid item sm={6}>
                <center>
                    <Image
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
                            dispatch({ 'type': 'COMPANY_UPLOADING_LOGO_STATUS', 'payload': progress })
                        }}
                        onUploadStart={() => {
                            dispatch({ 'type': 'COMPANY_UPLOADING_LOGO_START' })
                        }}
                        onUploadSuccess={(filename)=>{
                            Firebase.storage().ref("logos").child(filename).getDownloadURL().then((url) => {
                                dispatch({ 'type': 'COMPANY_UPLOADING_LOGO_DONE', 'payload': {
                                    logo: url
                                }})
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
            <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={()=>dispatch(saveCompany(user, company))}>Update</Button>
            </Grid>
            <Grid item xs={12}>
                <hr/>
            </Grid>
            {user.role === "admin" ? ( 
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <h2>Invite member to company</h2>
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Email to invite (user must be registered)" fullWidth value={emailToInviteToCompany} onChange={(e)=>{
                            dispatch({ 'type': 'COMPANY_CHANGE_EMAIL_TO_INVITE', 'payload': e.target.value})
                        }} />
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained" color="primary">Invite</Button>
                    </Grid>
                    <Grid item xs={12}>
                        <h2>Members</h2>
                        <List>
                            {company.members.map((value, index) => {
                                if (value !== user.email) return <ListItem key={`item-${index}`}>
                                            <ListItemText
                                                primary={value}
                                            />
                                            <ListItemSecondaryAction>
                                                <IconButton edge="end" aria-label="delete">
                                                    <CloseIcon />
                                                </IconButton>
                                            </ListItemSecondaryAction>
                                        </ListItem>
                            })}
                        </List>
                    </Grid>
                </Grid>
            ) : (
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <Button variant="contained" color="secondary">Leave this company</Button>
                    </Grid>
                </Grid>
            )}
        </Grid>
    )
}

export default EditCompany

/*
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

const inviteToCompany = (email, companyId, company) => {
    const existingMembers = company.members
    var alreadyMember = false
    for (let i = 0; i < existingMembers.length; i++) {
        const member = existingMembers[i]
        if(member === email) alreadyMember=true
    }
    if (!alreadyMember) {
        var companyRef = Firebase.firestore().collection("company").doc(companyId);
        companyRef.update({
            members: [
                ...company.members,
                email
            ]
        })
        alert("Member successfully added")
    } else {
        alert("Member already added")
    }
}

const removeFromCompany = (email, companyId, company) => {
    var r = window.confirm(`Are you sure you want to remove ${email} from the company?`);
    if (r === true) {
        const existingMembers = company.members
        const newMembers = removeItemAll(existingMembers, email)
        var companyRef = Firebase.firestore().collection("company").doc(companyId);
        companyRef.update({
            members: newMembers
        })
        alert("Member successfully removed")
    }
}

const removeItemAll = (arr, value) => {
    var i = 0;
    while (i < arr.length) {
        if(arr[i] === value) {
            arr.splice(i, 1);
        } else {
            ++i;
        }
    }
    return arr;
}

const leaveCompany = (auth) => {
    var userRef = Firebase.firestore().collection("users").doc(auth.uid);
    userRef.update({
        role: "",
        company: "",
    })
}

const EditCompany = (props) => {
    const auth = props.auth;
    const companyId = props.companyId;
    const user = props.userData;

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
        zip:"",
        members:[
            auth.uid
        ],
    });
    const [uploadprogress, setUploadProgress] = useState(0);
    const [uploadingNow, setUploadingNow] = useState(false);
    const [emailToInvite, setEmailToInvite] = useState("");

    // Similar to componentDidMount and componentDidUpdate:
    useEffect(() => {
        var companyRef = Firebase.firestore().collection("company").doc(companyId);
        companyRef.get().then((doc) => {
            if (doc.exists) {
                setCompany(doc.data())
            }
        });
    }, []); // Empty array to make it run only 1 time

    return (
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={12}>
                <h2>Edit company</h2> 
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
            <Grid item xs={12}>
                <hr/>
            </Grid>
            {user.role === "admin" ? ( 
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <h2>Invite member to company</h2>
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Email to invite (user must be registered)" fullWidth value={emailToInvite} onChange={(e)=>{
                            setEmailToInvite(e.target.value)
                        }} />
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained" color="primary" onClick={()=>inviteToCompany(emailToInvite, companyId, company)}>Invite</Button>
                    </Grid>
                    <Grid item xs={12}>
                        <h2>Members</h2>
                        <List>
                            {company.members.map((value, index) => {
                                if (value !== auth.email) return <ListItem key={`item-${index}`}>
                                            <ListItemText
                                                primary={value}
                                            />
                                            <ListItemSecondaryAction>
                                                <IconButton edge="end" aria-label="delete" onClick={()=>removeFromCompany(value, companyId, company)}>
                                                    <CloseIcon />
                                                </IconButton>
                                            </ListItemSecondaryAction>
                                        </ListItem>
                            })}
                        </List>
                    </Grid>
                </Grid>
            ) : (
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <Button variant="contained" color="secondary" onClick={()=>leaveCompany(auth)}>Leave this company</Button>
                    </Grid>
                </Grid>
            )}
        </Grid>
    )
}

export default EditCompany
*/