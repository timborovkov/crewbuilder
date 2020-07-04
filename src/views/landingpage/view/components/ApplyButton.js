import React from 'react'
import {Button} from '@material-ui/core'

const ApplyButton = (props) => {
    const companyId = props.companyId
    return (
    <div style={{textAlign:'center'}}>
        <Button variant="contained" color="primary" size="large" href={'/landingpage/view/'+companyId+'/apply'}>
            Apply
        </Button>
    </div>
    )
}

export default ApplyButton