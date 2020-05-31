import React from 'react'
import Firebase from 'firebase/app'

import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableRow from '@material-ui/core/TableRow'
import Paper from '@material-ui/core/Paper'

import moment from 'moment'

const Overview = (props) => {

    const project = props.project

    const printSkills = () => {
        
    }

    return (<div>

    <TableContainer component={Paper}>
      <Table aria-label="simple table">
        <TableBody>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Project name</b>
                </TableCell>
                <TableCell align="right">{project.name}</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Hours per month</b>
                </TableCell>
                <TableCell align="right">{project.hours_per_month} h</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Hourly billing</b>
                </TableCell>
                <TableCell align="right">{project.hourly_billing} € VAT 0%</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Timeline</b>
                </TableCell>
                <TableCell align="right">{moment(project.start_date).format("DD.MM.YYYY")} - {moment(project.end_date).format("DD.MM.YYYY")}</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Required skills</b>
                </TableCell>
                <TableCell align="right">{printSkills()}</TableCell>
            </TableRow>
        </TableBody>
      </Table>
    </TableContainer>

    </div>)

}

export default Overview