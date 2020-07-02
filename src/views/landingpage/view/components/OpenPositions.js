import React from 'react'
import {Card, CardActionArea, CardActions, CardContent, CardMedia, Button, Typography} from '@material-ui/core'

const OpenPositions = (props) => {
    const openpositions = props.openpositions
    const company = props.company
    return (
    <div style={{paddingTop:0,paddingBottom:100,paddingLeft:20,paddingRight:20}}>
    <h2>Open positions in {company.name} </h2>
    {
        Object.keys(openpositions).map(key => 
            <Card key={key} style={{maxWidth:'50%'}}>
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
        )
    }
    </div>
    )
}

export default OpenPositions