import React from 'react'
import { Button, CardMedia, Grid, Card, CardActionArea, CardActions, CardContent, Typography } from '@material-ui/core'
import moment from 'moment'

const Portfolio = (props) => {
    const portfolio = props.portfolio
    return (
    <Grid container>
        {Object.keys(portfolio).map((key)=>(
        <Grid item xs={6} key={key}>
        <Card style={{margin: 10}}>
            <CardActionArea>
              <CardMedia component="img" alt={portfolio[key].title} height="280" image={portfolio[key].thumbnail} title={portfolio[key].title} />
              <CardContent>
                <Typography gutterBottom variant="h5" component="h2">{portfolio[key].title}</Typography>
                <Typography variant="body2" color="textSecondary" component="p">{moment(portfolio[key].date.seconds*1000).format("DD.MM.YYYY")} <br/> {portfolio[key].description}</Typography>
              </CardContent>
            </CardActionArea>
            <CardActions>
              <Button size="small" color="primary" href={portfolio[key].url} target="_blank"> Learn More </Button>
            </CardActions>
        </Card>
        </Grid>
        ))}
    </Grid>
    )
}

export default Portfolio