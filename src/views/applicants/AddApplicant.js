import React, {useEffect,useState} from 'react'

import { Grid, Button, TextField, IconButton, Chip, LinearProgress, CircularProgress, Switch, FormControlLabel, Paper, Card, CardActionArea, CardMedia, CardContent, CardActions, Typography, NativeSelect, Select, InputLabel } from '@material-ui/core'
import Autocomplete from '@material-ui/lab/Autocomplete'
import ArrowBack from '@material-ui/icons/ArrowBack'
import DeleteIcon from '@material-ui/icons/Delete'

import Firebase from 'firebase/app'
import 'firebase/storage'
import FileUploader from 'react-firebase-file-uploader'
import Image from 'material-ui-image'

import MomentUtils from '@date-io/moment'
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers'

import { connect } from 'react-redux'
import { Link, withRouter } from 'react-router-dom'
import { createNewApplicant } from '../../redux/actions/applicantsActions'

import moment from 'moment'

const AddApplicant = (props) => {
    var {user, new_applicant, new_portfolio, new_experience, positions, skills, uploadingCV, uploadingCVStatus, loadingUser, loadingCompany, hasCompany, dispatch} = props

    const [skillOptions, setSkillOptions] = useState([''])
    const [skillToAdd, setSkillToAdd] = useState('')

    useEffect(() => {
        var newSkillOptions = []
        Object.keys(skills).map((objectKey) => {
            newSkillOptions.push({title: skills[objectKey].title, key: objectKey})
            return true
        })
        setSkillOptions(newSkillOptions)
    }, [skills])

    if (loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            return (
            <MuiPickersUtilsProvider utils={MomentUtils}>
            <Grid container>
                <Grid item xs={12}>
                    <IconButton aria-label="back" to="/applicants" component={Link}>
                        <ArrowBack fontSize="large" />
                    </IconButton>
                </Grid>
            </Grid>
            <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <h1>Create applicant</h1>
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Name" fullWidth value={new_applicant.name} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {name: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Website URL" fullWidth value={new_applicant.website} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {website: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Linkedin URL" fullWidth value={new_applicant.linkedin} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {linkedin: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Github URL" fullWidth value={new_applicant.github} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {github: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Email" fullWidth value={new_applicant.email} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {email: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Phone" fullWidth value={new_applicant.phone} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {phone: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Location" fullWidth value={new_applicant.location} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {location: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Experience in years" type="number" fullWidth value={new_applicant.experience_in_years} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {experience_in_years: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Available hours per month" type="number" fullWidth value={new_applicant.available_hours_per_month} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {available_hours_per_month: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Hourly billing € VAT 0%" type="number" fullWidth value={new_applicant.hourly_billing} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {hourly_billing: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="Expected monthly salary €" type="number" fullWidth value={new_applicant.expected_salary} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {expected_salary: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <TextField label="About" fullWidth multiline rows={4} value={new_applicant.about_me} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {about_me: e.target.value}})} />
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <InputLabel>Position applied to</InputLabel>
                    <Select native fullWidth value={new_applicant.position_applied_to} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {position_applied_to: e.target.value}})}>
                        <option value="">Please choose an open postion</option>
                        {Object.keys(positions).map((key) => {
                            return (
                                <option key={key} value={key}>{positions[key].title}</option>
                            )
                        })}
                    </Select>
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <center>
                        { new_applicant.cv_url !== '' &&
                            <p>CV Upload complete<br/></p>
                        }
                    </center>
                    <Button variant="contained" component="label" fullWidth>
                        Upload applicant CV
                        <FileUploader
                            hidden
                            accept="application/pdf"
                            name="new_applicant_cv"
                            randomizeFilename
                            storageRef={Firebase.storage().ref("cv")}
                            onProgress={(progress)=>{
                                dispatch({ 'type': 'APPLICANT_CV_UPLOADING', 'payload': progress })
                            }}
                            onUploadStart={() => {
                                dispatch({ 'type': 'APPLICANT_CV_UPLOADING_START' })
                            }}
                            onUploadSuccess={(filename)=>{
                                Firebase.storage().ref("cv").child(filename).getDownloadURL().then((url) => {
                                    dispatch({ 'type': 'APPLICANT_CV_UPLOADING_DONE', 'payload': url})
                                });
                            }}/>
                    </Button>
                    { uploadingCV ? <center><br/><CircularProgress /><br/><LinearProgress variant="determinate" value={uploadingCVStatus} /></center> : null }
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <InputLabel style={{paddingBottom: 10}}>Skills</InputLabel>
                    <Grid container spacing={3}>
                        <Grid item xs={9}>
                            <Autocomplete
                            options={skillOptions}
                            value={skillToAdd}
                            onChange={(event, newValue) => {
                                setSkillToAdd(newValue);
                            }}
                            getOptionLabel={(option) => {
                                if (option.title === undefined) { return ''; } else { return option.title; }
                            }}
                            fullWidth
                            renderInput={(params) => <TextField {...params} label="Applicant skills" variant="outlined" />}
                            />
                        </Grid>
                        <Grid item xs={3}>
                            <Button variant="contained" color="primary" style={{height: '100%', width: '100%'}} onClick={()=>{
                                var newSkills = [...new_applicant.skills]
                                if (!newSkills.includes(skillToAdd.key)) {
                                    newSkills.push(skillToAdd.key)
                                    dispatch({type: "NEW_APPLICANT_CHANGE", payload: {skills: newSkills}})
                                }
                            }}>Add</Button>
                        </Grid>
                    </Grid>
                    <ul style={{display: 'flex', flexWrap: 'wrap', listStyle: 'none', margin: 0, padding: 0, marginTop: 10, marginBottom: 20}}>
                        {new_applicant.skills.map((key) => {
                            return (
                                <li key={key} style={{padding: 5}}>
                                    <Chip label={skills[key].title} onDelete={()=>{
                                        var newSkills = [...new_applicant.skills]
                                        newSkills = newSkills.filter(e => e !== key)
                                        dispatch({type: "NEW_APPLICANT_CHANGE", payload: {skills: newSkills}})
                                    }}/>
                                </li>
                            )
                        })}
                    </ul>
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <InputLabel style={{paddingBottom: 10}}>Experience</InputLabel>
                    <Grid container>
                        {new_applicant.experience.map((i, key)=>(
                            <Grid container style={{paddingTop:10, paddingBottom:10}} key={key}>
                                <Grid item xs={10}>
                                    <p><strong>{new_applicant.experience[key].position} @ {new_applicant.experience[key].company} in {new_applicant.experience[key].location}</strong></p>
                                    <p>{new_applicant.experience[key].description}</p>
                                    {new_applicant.experience[key].current
                                    ? <p>{moment(new_applicant.experience[key].date_start).format("DD.MM.YYYY")} - {"Current"}</p>
                                    : <p>{moment(new_applicant.experience[key].date_start).format("DD.MM.YYYY")} - {moment(new_applicant.experience[key].date_end).format("DD.MM.YYYY")}</p>
                                    }
                                </Grid>
                                <Grid item xs={2}>
                                    <IconButton aria-label="delete" style={{float:'right'}} onClick={()=>{
                                        dispatch({type:'REMOVE_EXPERIENCE_FROM_NEW_APPLICANT', payload: key})
                                    }}>
                                        <DeleteIcon />
                                    </IconButton>
                                </Grid>
                                <hr/>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
                <Grid item xs={12}>
                    <Grid container spacing={3} style={{paddingTop:0, paddingBottom: 20}} component={Paper}>
                        <Grid item md={6}>
                            <KeyboardDatePicker fullWidth margin="normal" label="Position start date" format="D.MM.yyyy" value={new_experience.start_date}
                            onChange={(date)=>{
                                if (date !== null) dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {start_date: date.toString()}})
                            }}
                            />
                        </Grid>
                        <Grid item md={6}>
                            <KeyboardDatePicker fullWidth margin="normal" label="Position end date" format="D.MM.yyyy" value={new_experience.end_date}
                            onChange={(date)=>{
                                if (date !== null) dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {end_date: date.toString()}})
                            }}
                            />
                        </Grid>
                        <Grid item md={6}>
                            <TextField label="Company name" fullWidth value={new_experience.company} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {company: e.target.value}})} />
                        </Grid>
                        <Grid item md={6}>
                            <TextField label="Position" fullWidth value={new_experience.position} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {position: e.target.value}})} />
                        </Grid>
                        <Grid item md={6}>
                            <TextField label="Location" fullWidth value={new_experience.location} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {location: e.target.value}})} />
                        </Grid>
                        <Grid item md={6}>
                            <TextField label="Description" fullWidth value={new_experience.description} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {description: e.target.value}})} />
                        </Grid>
                        <Grid item xs={6}>
                            <FormControlLabel 
                                control={
                                    <Switch checked={new_experience.current} onChange={(e)=>dispatch({type: "NEW_EXPERIENCE_CHANGE", payload: {current: e.target.checked}})} />
                                }
                                label="Current position"
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <Button style={{float:'right'}} variant="contained" color="secondary" onClick={()=>{
                                dispatch({type: 'ADD_EXPERIENCE_TO_NEW_APPLICANT'})
                            }}>Add experience</Button>
                        </Grid>
                    </Grid>
                </Grid>
                <Grid item xs={12} style={{paddingTop:20}}>
                    <InputLabel style={{paddingBottom: 10}}>Portfolio</InputLabel>
                    <Grid container>
                        {new_applicant.portfolio.map((i, key)=>(
                            <Grid item xs={6} key={key}>
                                <Card style={{margin: 10}}>
                                    <CardActionArea>
                                        <CardMedia component="img" alt={new_applicant.portfolio[key].title} height="280" image={new_applicant.portfolio[key].thumbnail} title={new_applicant.portfolio[key].title} />
                                        <CardContent>
                                            <Typography gutterBottom variant="h5" component="h2">{new_applicant.portfolio[key].title}</Typography>
                                            <Typography variant="body2" color="textSecondary" component="p">{moment(new_applicant.portfolio[key].date).format("DD.MM.YYYY")} <br/> {new_applicant.portfolio[key].description}</Typography>
                                        </CardContent>
                                    </CardActionArea>
                                    <CardActions>
                                        <Button size="small" color="primary" href={new_applicant.portfolio[key].url} target="_blank"> Learn More </Button>
                                        <IconButton aria-label="delete" onClick={()=>{
                                            dispatch({type:'REMOVE_PORTFOLIO_FROM_NEW_APPLICANT', payload: key})
                                        }}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
                <Grid item xs={12}>
                    <Grid container spacing={3} style={{paddingTop:0, paddingBottom: 20}} component={Paper}>
                        <Grid item md={6}>
                            <Grid container>
                                <Grid item xs={12}>
                                    <TextField label="Title" fullWidth value={new_portfolio.title} onChange={(e)=>dispatch({type: "NEW_PORTFOLIO_CHANGE", payload: {title: e.target.value}})} />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField label="URL" fullWidth value={new_portfolio.url} onChange={(e)=>dispatch({type: "NEW_PORTFOLIO_CHANGE", payload: {url: e.target.value}})} />
                                </Grid>
                                <Grid item xs={12}>
                                    <KeyboardDatePicker fullWidth margin="normal" label="Date" format="D.MM.yyyy" value={new_portfolio.date}
                                    onChange={(date)=>{
                                        if (date !== null) dispatch({type: "NEW_PORTFOLIO_CHANGE", payload: {date: date.toString()}})
                                    }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField rows={4} label="Description" fullWidth value={new_portfolio.description} onChange={(e)=>dispatch({type: "NEW_PORTFOLIO_CHANGE", payload: {description: e.target.value}})} />
                                </Grid>
                            </Grid>
                        </Grid>
                        <Grid item md={6}>
                            <center>
                                <Image
                                    src={new_portfolio.thumbnail ? new_portfolio.thumbnail :  "https://via.placeholder.com/640x360?text=Upload+your+thumbnail"}
                                    aspectRatio={(16/9)}
                                />
                            </center>
                            <Button variant="contained" component="label" fullWidth>
                                Upload a thumbnail
                                <FileUploader
                                    hidden
                                    accept="image/*"
                                    name="thumbnail"
                                    randomizeFilename
                                    storageRef={Firebase.storage().ref("portfolio")}
                                    onUploadSuccess={(filename)=>{
                                        Firebase.storage().ref("portfolio").child(filename).getDownloadURL().then((url) => {
                                            dispatch({type: "NEW_PORTFOLIO_CHANGE", payload: {thumbnail: url}})
                                        })
                                    }}/>
                            </Button>
                        </Grid>
                        <Grid item xs={12}>
                            <Button style={{float:'right'}} variant="contained" color="secondary" onClick={()=>{
                                dispatch({type: 'ADD_PORTFOLIO_TO_NEW_APPLICANT'})
                            }}>Add portfolio item</Button> 
                        </Grid>
                    </Grid>
                </Grid>
                <Grid item xs={12} style={{paddingTop:20, paddingBottom: 20}}>
                    <Button variant="contained" color="primary" onClick={()=>{
                        dispatch(createNewApplicant(new_applicant, user))
                    }}>Create applicant</Button>
                </Grid>
            </Grid>
            </MuiPickersUtilsProvider>
            )
        } else {
            return <h1>You need to create or join company before creating new applicants</h1>
        }
    }
}

export default withRouter(connect((state) => {
    return {
        user: state.user.user,
        new_applicant: state.applicants.new_applicant,
        new_experience: state.applicants.new_experience,
        new_portfolio: state.applicants.new_portfolio,
        positions: state.openpositions.positions,
        loadingUser: state.user.loadingUser,
        loadingCompany: state.user.loadingCompany,
        hasCompany: state.company.userHasCompany,
        uploadingCV: state.applicants.uploadingCV, 
        uploadingCVStatus: state.applicants.uploadingCVStatus,
        skills: state.project.skills
    }
})(AddApplicant))