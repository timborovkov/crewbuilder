import React from 'react'

import Grid from '@material-ui/core/Grid'
import Card from '@material-ui/core/Card'
import CardActionArea from '@material-ui/core/CardActionArea'
import CardActions from '@material-ui/core/CardActions'
import CardContent from '@material-ui/core/CardContent'
import CardMedia from '@material-ui/core/CardMedia'
import Button from '@material-ui/core/Button'
import Typography from '@material-ui/core/Typography'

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
                <Typography variant="body2" color="textSecondary" component="p">{portfolio[key].description}</Typography>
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