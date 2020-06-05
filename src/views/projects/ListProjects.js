import React from 'react'

import Grid from '@material-ui/core/Grid'
import ListItemIcon from '@material-ui/core/ListItemIcon'
import ListItemText from '@material-ui/core/ListItemText'
import ListItem from '@material-ui/core/ListItem'
import List from '@material-ui/core/List'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import IconButton from '@material-ui/core/IconButton'
import Fab from '@material-ui/core/Fab'

import AddIcon from '@material-ui/icons/Add'
import FolderIcon from '@material-ui/icons/Folder'
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight'

import { Link, withRouter } from 'react-router-dom'

const ListProjects = (props) => {
    var { projects, dispatch } = props
    return (
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={7}>
                <h1>Project list</h1>
            </Grid>
            <Grid item xs={5}>
                <Fab color="primary" aria-label="add" style={{float:'right', marginTop:10}} href="/projects/new">
                    <AddIcon />
                </Fab>
            </Grid>
            <Grid item xs={12}>
                <List>
                    {
                        Object.keys(projects).map(key => 
                            <ListItem key={key}>
                                <ListItemIcon>
                                    <FolderIcon />
                                </ListItemIcon>
                                <ListItemText
                                    primary={projects[key].name}
                                />
                                <ListItemSecondaryAction>
                                    <IconButton edge="end" aria-label="view" to={`/projects/${key}`} component={Link}>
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

export default withRouter(ListProjects)

/*
const ListProjects = (props) => {
    const companyId = props.companyId
    const [projects, setProjects] = useState({})

    // Similar to componentDidMount and componentDidUpdate:
    useEffect(() => {
        var companyRef = Firebase.firestore().collection("company").doc(companyId).collection("projects")
        companyRef.get().then((querySnapshot) => {
            var projectsFound = {}
            querySnapshot.forEach(function(doc) {
                projectsFound[doc.id] = doc.data()
            });
            setProjects(projectsFound)
        });
    }, []); // Empty array to make it run only 1 time

    return (
    <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
        <Grid item xs={8}>
            <h1>Project list</h1>
        </Grid>
        <Grid item xs={4}>
            <Fab color="primary" aria-label="add" style={{float:'right', marginTop:10}} href="/projects/new">
                <AddIcon />
            </Fab>
        </Grid>
        <Grid item xs={12}>
            <List>
                {
                    Object.keys(projects).map(key => 
                        <ListItem key={key}>
                            <ListItemIcon>
                                <FolderIcon />
                            </ListItemIcon>
                            <ListItemText
                                primary={projects[key].name}
                            />
                            <ListItemSecondaryAction>
                                <IconButton edge="end" aria-label="view"  href={"/projects/"+key}>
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
export default ListProjects;
*/