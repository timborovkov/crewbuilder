import React from 'react'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'

import CompanyForm from './CompanyForm'

import { createCompany } from '../../redux/actions/companyActions'

const AddCompany = (props) => {
    var {user, company, dispatch} = props
    return (
    <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
        <Grid item xs={12}>
            <h1>Create company</h1>
            <h2>You are not yet member of any company, get started by creating a new one.</h2>
        </Grid>
        <Grid item xs={12}>
            <CompanyForm />
        </Grid>
        <Grid item xs={12}>
            <Button variant="contained" color="primary" onClick={()=>dispatch(createCompany(user, company))}>Create</Button>
        </Grid>
    </Grid>
    )
}

export default AddCompany