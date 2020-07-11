import React, {useState} from 'react'
import {Grid, Card, CardActionArea, CardContent, CardMedia, Typography, Dialog, DialogTitle, DialogContentText, DialogContent} from '@material-ui/core'

const OpenPositions = (props) => {
    const openpositions = props.openpositions
    const company = props.company
    const [popupOpen, setPopupOpen] = useState(false)
    const [popupContent, setPopupContent] = useState({
        title: '',
        description: ''
    })

const PositionPopup = (props) => {
    const { onClose, open, position } = props;
    
    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>{position.title}</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    <p><b>Description:</b></p>
                    {position.description}<br/><br/>
                    <p><b>Requirements:</b></p>
                    {position.requirements}
                </DialogContentText>
            </DialogContent>
        </Dialog>
        )
    }

    return (
    <Grid container style={{paddingBottom: '20px'}}>
    <Grid item xs={12} style={{padding: '10px 20px'}}>
        <h2>Open positions in {company.name} </h2>
    </Grid>
    {
        Object.keys(openpositions).map((key) => {
        if ( openpositions[key].active ) {
            return (
            <Grid item xs={12} md={6} style={{padding: '10px 20px'}} key={key} >
                    <Card style={{height: '100%', width: '100%'}} onClick={()=>{
                        setPopupContent(openpositions[key])
                        setPopupOpen(!popupOpen)
                    }}>
                        <CardActionArea>
                        <CardMedia image={openpositions[key].hero_banner} title={openpositions[key].title} style={{height:300}}/>
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="h2">
                                {openpositions[key].title}
                            </Typography>
                        </CardContent>
                        </CardActionArea>
                    </Card>
            </Grid>
            )
        } else {
            return true
        }
        })
    }
    <Grid item xs={12}>
        <PositionPopup position={popupContent} open={popupOpen} onClose={()=>{
            setPopupOpen(false)
        }} />
    </Grid>
    </Grid>
    )
}

export default OpenPositions