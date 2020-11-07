import React from 'react'

import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableRow from '@material-ui/core/TableRow'
import Paper from '@material-ui/core/Paper'
import moment from 'moment'

const Overview = (props) => {

    const position = props.position
    const skills = props.skills
    const languages = props.languages

    var skills_required = [];
    for (const key in position.skills_required) {
        if (position.skills_required.hasOwnProperty(key)) {
            skills_required.push(<li key={key}>{skills[position.skills_required[key]].title}</li>)
        }
    }

    var languages_required = [];
    for (const key in position.languages_required) {
        if (position.languages_required.hasOwnProperty(key)) {
            languages_required.push(<li key={key}>{languages[position.languages_required[key]].title}</li>)
        }
    }

    const release_date = moment(position.release_date).format("DD.MM.YYYY HH.mm");

    return (<div>

    <TableContainer component={Paper}>
      <Table aria-label="simple table">
        <TableBody>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Position created</b>
                </TableCell>
                <TableCell align="right">{release_date}</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Position hero image</b>
                </TableCell>
                <TableCell align="right">
                    <img height="100" width="auto" src={position.hero_banner} alt="Position hero banner" />
                </TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Position title</b>
                </TableCell>
                <TableCell align="right">{position.title}</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Position type</b>
                </TableCell>
                <TableCell align="right">{position.type}</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                <b>Position requirements</b>
                </TableCell>
                <TableCell align="left">{position.requirements}</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Required experience</b>
                </TableCell>
                <TableCell align="right">{position.required_experience} years</TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Required skills</b>
                </TableCell>
                <TableCell align="right">
                    <ul style={{listStyle: 'none'}}>
                        {skills_required}
                    </ul>
                </TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Required languages</b>
                </TableCell>
                <TableCell align="right">
                    <ul style={{listStyle: 'none'}}>
                        {languages_required}
                    </ul>
                </TableCell>
            </TableRow>
            <TableRow>
                <TableCell component="th" scope="row">
                    <b>Position description</b>
                </TableCell>
                <TableCell align="left">{position.description}</TableCell>
            </TableRow>
        </TableBody>
      </Table>
    </TableContainer>

    </div>)

}

export default Overview