import React from 'react'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'
import IconButton from '@material-ui/core/IconButton'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import ListItem from '@material-ui/core/ListItem'
import List from '@material-ui/core/List'
import ListItemText from '@material-ui/core/ListItemText'

import CloseIcon from '@material-ui/icons/Close'

import CompanyForm from './CompanyForm'

import { Link, withRouter } from 'react-router-dom'

import { saveCompany, inviteToCompany, removeFromCompany, leaveCompany } from '../../redux/actions/companyActions'

const EditCompany = (props) => {
    var {user, company, emailToInviteToCompany, dispatch} = props
    return (
        <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
            <Grid item xs={12}>
                <h2>Edit company</h2> 
                <Button variant="contained" color="primary" to={'/mycompany/emailtemplates'} component={Link}>Edit email templates</Button>
            </Grid>
            <Grid item xs={12}>
                <CompanyForm />
            </Grid>
            <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={()=>dispatch(saveCompany(user, company))}>Update</Button>
            </Grid>
            <Grid item xs={12}>
                <hr/>
            </Grid>
            {user.role === "admin" ? ( 
            <Grid item xs={12}>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <h2>Invite member to company</h2>
                    </Grid>
                    <Grid item xs={12}>
                        <TextField label="Email to invite (user must be registered)" fullWidth value={emailToInviteToCompany} onChange={(e)=>{
                            dispatch({ 'type': 'COMPANY_CHANGE_EMAIL_TO_INVITE', 'payload': e.target.value})
                        }} />
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained" color="primary" onClick={()=>dispatch(inviteToCompany(user, company, emailToInviteToCompany))}>Invite</Button>
                    </Grid>
                    <Grid item xs={12}>
                        <h2>Members</h2>
                        <List>
                            {company.members.map((value, index) => {
                                if (value !== user.email) return (
                                    <ListItem key={`item-${index}`}>
                                        <ListItemText
                                            primary={value}
                                        />
                                        <ListItemSecondaryAction>
                                            <IconButton edge="end" aria-label="delete" onClick={()=>dispatch(removeFromCompany(user, company, value))}>
                                                <CloseIcon />
                                            </IconButton>
                                        </ListItemSecondaryAction>
                                    </ListItem>
                                )
                                return "";
                            })}
                        </List>
                    </Grid>
                </Grid>
            </Grid>
            ) : (
            <Grid item xs={12}>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <Button variant="contained" color="secondary" onClick={()=>dispatch(leaveCompany(user, company))}>Leave this company</Button>
                    </Grid>
                </Grid>
            </Grid>
            )}
        </Grid>
    )
}

export default withRouter(EditCompany)