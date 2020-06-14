import React from 'react'

import Paper from '@material-ui/core/Paper'
import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableHead from '@material-ui/core/TableHead'
import TableRow from '@material-ui/core/TableRow'
import Button from '@material-ui/core/Button'

import { Link, withRouter } from 'react-router-dom'

import moment from 'moment'

const Applicants = (props) => {
    const {applicants, positionId} = props
    return (
        <div>
        <Paper>
        <TableContainer>
            <Table stickyHeader aria-label="sticky table">
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Stage</TableCell>
                    <TableCell>Date created</TableCell>
                    <TableCell>Actions</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
            {Object.keys(applicants).map((key) => {
                if (applicants[key].position_applied_to === positionId) {
                    return (
                        <TableRow hover key={key}>
                            <TableCell>{applicants[key].name}</TableCell>
                            <TableCell>{applicants[key].stage}</TableCell>
                            <TableCell>{moment(new Date(applicants[key].date_created.seconds*1000)).format("DD.MM.YYYY HH.mm")}</TableCell>
                            <TableCell><Button component={Link} to={'/applicants/'+key} style={{textDecoration: 'none'}}>View</Button></TableCell>
                        </TableRow>
                    )
                } else {
                    return ""
                }
            })}
            </TableBody>
            </Table>
        </TableContainer>
        </Paper>
        </div>
    )
}


export default withRouter(Applicants)