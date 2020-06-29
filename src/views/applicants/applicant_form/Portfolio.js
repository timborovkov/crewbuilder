import React from 'react'
import { Grid, TextField, InputLabel, Button, IconButton, Paper, Typography, Card, CardContent, CardActions, CardActionArea, CardMedia } from '@material-ui/core'
import DeleteIcon from '@material-ui/icons/Delete'
import MomentUtils from '@date-io/moment'
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers'
import Firebase from 'firebase/app'
import 'firebase/storage'
import FileUploader from 'react-firebase-file-uploader'
import Image from 'material-ui-image'
import moment from 'moment'

const Portfolio = (props) => {
    const {new_applicant, new_portfolio, dispatch} = props

    const PortfolioTimeWidget = (props) => {
        const {portfolio} = props
        var time = ""
        if (portfolio.date.seconds) {
            time = moment(portfolio.date.seconds * 1000).format("DD.MM.YYYY")
        } else {
            time = moment(portfolio.date).format("DD.MM.YYYY")
        }
        return <Typography variant="body2" color="textSecondary" component="p"><b>{time}</b></Typography>
    }

    return (<Grid container>
        <MuiPickersUtilsProvider utils={MomentUtils}>
        <Grid item xs={12} style={{paddingTop: 20}}>
            <InputLabel>Portfolio</InputLabel>
        </Grid>
        <Grid item xs={12} style={{paddingTop:10}}>
            <Grid container>
                {new_applicant.portfolio.map((i, key)=>(
                    <Grid item xs={6} key={key}>
                        <Card style={{margin: 10}}>
                            <CardActionArea>
                                <CardMedia component="img" alt={new_applicant.portfolio[key].title} height="280" image={new_applicant.portfolio[key].thumbnail} title={new_applicant.portfolio[key].title} />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="h2">{new_applicant.portfolio[key].title}</Typography>
                                    <PortfolioTimeWidget portfolio={new_applicant.portfolio[key]} />
                                    <Typography variant="body2" color="textSecondary" component="p">{new_applicant.portfolio[key].description}</Typography>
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
            <Grid container spacing={3} style={{marginTop:20, paddingBottom: 20}} component={Paper}>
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
        </MuiPickersUtilsProvider>
    </Grid>)
}

export default Portfolio