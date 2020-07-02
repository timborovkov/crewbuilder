import React from 'react'
import {Grid, Card, CardActionArea, CardActions, CardContent, CardMedia, Button, Typography} from '@material-ui/core'

const OpenPositions = (props) => {
    const openpositions = props.openpositions
    const company = props.company
    return (
    <Grid container style={{paddingTop:0,paddingBottom:100,paddingLeft:20,paddingRight:20}}>
    <Grid item xs={12}>
        <h2>Open positions in {company.name} </h2>
    </Grid>
    {
        Object.keys(openpositions).map(key => 
        <Grid item md={6}>
            <Card key={key} style={{width:'100%'}}>
                <CardActionArea>
                  <CardMedia image={openpositions[key].hero_banner} title={openpositions[key].title} style={{height:300}}/>
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="h2">
                        {openpositions[key].title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" component="p">
                        {openpositions[key].description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
                <CardActions>
                  <Button size="small" color="primary">
                    Share
                  </Button>
                  <Button size="small" color="primary">
                    Learn More
                  </Button>
                </CardActions>
            </Card>
        </Grid>
        )
    }
    </Grid>
    )
}

export default OpenPositions