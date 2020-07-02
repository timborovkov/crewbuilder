import React from 'react'
import {Toolbar, AppBar} from '@material-ui/core'

const Nav = (props) => {
    const company = props.company
    return (
    <AppBar color="default">
        <Toolbar style={{marginLeft:'auto',marginRight:'auto'}}>
            <img src={company.logo} height={70} alt={company.name + " logo"} />
        </Toolbar>
    </AppBar>
    )
}

export default Nav