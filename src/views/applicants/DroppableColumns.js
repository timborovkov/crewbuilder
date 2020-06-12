import React from 'react'

import Grid from '@material-ui/core/Grid'
import Paper from '@material-ui/core/Paper'
import Button from '@material-ui/core/Button'

import { Link, withRouter } from 'react-router-dom'
import { Droppable, Draggable } from 'react-beautiful-dnd';

const DroppableColumns = (props) => {

    const droppableId = props.droppableId
    const title = props.title
    const items = props.items

    return (
        <Grid item md={2} style={{background: '#efefef',border: '1px solid #fff'}}>
            <h2>{title}</h2>
            <Droppable droppableId={droppableId}>
            {(provided, snapshot) => (
                <div ref={provided.innerRef} style={{paddingBottom:100}}>
                    {items.map((item, index) => (
                        <Draggable key={item.name} draggableId={item.name} index={index}>
                            {(provided, snapshot) => (
                                <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                                    <Paper style={{padding: 20, marginTop: 10}}>
                                        <Grid container>
                                        <Grid item lg={8}>
                                            <p style={{margin:0}}><strong>{item.name}</strong></p>
                                        </Grid>
                                        <Grid item lg={4}>
                                            <Button component={Link} to={'/applicants/'+item.key} variant="contained" color="primary" style={{float: 'right'}}>View</Button>
                                        </Grid>
                                        </Grid>
                                    </Paper>
                                </div>
                            )}
                        </Draggable>
                    ))}
                    {provided.placeholder}
                </div>
            )}
            </Droppable>
        </Grid>
    )

}

export default withRouter(DroppableColumns)