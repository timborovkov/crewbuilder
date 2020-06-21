import React from 'react'

import { Grid, ListItemIcon, ListItemText, ListItem, List, ListItemSecondaryAction, IconButton, Fab } from '@material-ui/core'

import AddIcon from '@material-ui/icons/Add'
import FolderIcon from '@material-ui/icons/Folder'
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight'

import { Link, withRouter } from 'react-router-dom'

const ListOpenPositions = (props) => {
    var { positions } = props
    return (
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={7}>
                <h1>Open positions</h1>
            </Grid>
            <Grid item xs={5}>
                <Fab color="primary" aria-label="add" style={{float:'right', marginTop:10}} to='/openpositions/new' component={Link}>
                    <AddIcon />
                </Fab>
            </Grid>
            <Grid item xs={12}>
                <List>
                    {
                        Object.keys(positions).map(key => 
                            <ListItem key={key}>
                                <ListItemIcon>
                                    <FolderIcon />
                                </ListItemIcon>
                                <ListItemText
                                    primary={positions[key].title}
                                />
                                <ListItemSecondaryAction>
                                    <IconButton edge="end" aria-label="view" to={`/openpositions/${key}`} component={Link}>
                                        <KeyboardArrowRightIcon />
                                    </IconButton>
                                </ListItemSecondaryAction>
                            </ListItem>
                        )
                    }
                </List>
            </Grid>
        </Grid>
    )
}

export default withRouter(ListOpenPositions)