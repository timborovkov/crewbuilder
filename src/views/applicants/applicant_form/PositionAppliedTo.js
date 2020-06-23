import React from 'react'
import { Grid, InputLabel, Select } from '@material-ui/core'

const PositionAppliedTo = (props) => {
    const {new_applicant, positions, dispatch} = props
    return (<Grid container>
        <Grid item xs={12} style={{paddingTop:20}}>
            <InputLabel>Position applied to</InputLabel>
            <Select native fullWidth value={new_applicant.position_applied_to} onChange={(e)=>dispatch({type: "NEW_APPLICANT_CHANGE", payload: {position_applied_to: e.target.value}})}>
                <option value="">Please choose an open postion</option>
                {Object.keys(positions).map((key) => {
                    return (
                        <option key={key} value={key}>{positions[key].title}</option>
                    )
                })}
            </Select>
        </Grid>
    </Grid>)
}

export default PositionAppliedTo