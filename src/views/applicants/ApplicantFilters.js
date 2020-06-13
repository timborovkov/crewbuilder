import React, {useState} from 'react'

import { Grid, TextField } from '@material-ui/core'

const ApplicantFilters = (props) => {
    const {applicants, setFilteredApplicants} = props
    const [filters, setFilters] = useState({
        query: '',
        minSalary: 0,
        maxSalary: 10000,
        minHourly: 0,
        maxHourly: 200,
        minHours: 0,
        maxHours: 250
    })
    const changeFilter = (query, type) => {
        var newFilters = {...filters}
        newFilters[type] = query
        setFilters(newFilters)
        var newApplicants = {}
        Object.keys(applicants).map(function(objectKey) {
            var value = applicants[objectKey];
            if (value.name.toUpperCase().includes(newFilters.query.toUpperCase())) {
                if (value.expected_salary > newFilters.minSalary) {
                    if (value.expected_salary < newFilters.maxSalary) {
                        if (value.hourly_billing > newFilters.minHourly) {
                            if (value.hourly_billing < newFilters.maxHourly) {
                                if (value.available_hours_per_month > newFilters.minHours) {
                                    console.log("god")
                                    if (value.available_hours_per_month < newFilters.maxHours) {
                                        newApplicants[objectKey] = value
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })
        setFilteredApplicants(newApplicants)
    }
    return (
        <Grid container style={{paddingBottom: 50}} spacing={3}>
            <Grid item xs={12} style={{paddingBottom: 50}}>
                <TextField label="Search" variant="outlined" fullWidth value={filters.query} onChange={(e)=>changeFilter(e.target.value, 'query')} />
            </Grid>
            <Grid item md={4}>
                <p>Expected monthly wage €</p>
                <Grid container spacing={3}>
                    <Grid item xs={6}>
                        <TextField label="Min" type="number" variant="outlined" fullWidth value={filters.minSalary} onChange={(e)=>changeFilter(e.target.value, 'minSalary')} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="Max" type="number" variant="outlined" fullWidth value={filters.maxSalary} onChange={(e)=>changeFilter(e.target.value, 'maxSalary')} />
                    </Grid>
                </Grid>
            </Grid>
            <Grid item md={4}>
                <p>Expected hourly billing €</p>
                <Grid container spacing={3}>
                    <Grid item xs={6}>
                        <TextField label="Min" type="number" variant="outlined" fullWidth value={filters.minHourly} onChange={(e)=>changeFilter(e.target.value, 'minHourly')} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="Max" type="number" variant="outlined" fullWidth value={filters.maxHourly} onChange={(e)=>changeFilter(e.target.value, 'maxHourly')} />
                    </Grid>
                </Grid>
            </Grid>
            <Grid item md={4}>
                <p>Available hours monthly</p>
                <Grid container spacing={3}>
                    <Grid item xs={6}>
                        <TextField label="Min" type="number" variant="outlined" fullWidth value={filters.minHours} onChange={(e)=>changeFilter(e.target.value, 'minHours')} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField label="Max" type="number" variant="outlined" fullWidth value={filters.maxHours} onChange={(e)=>changeFilter(e.target.value, 'maxHours')} />
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default ApplicantFilters