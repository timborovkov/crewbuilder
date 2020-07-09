import React from 'react'
import {Toolbar, AppBar} from '@material-ui/core'

const Nav = (props) => {
    const company = props.company
    return (
    <AppBar color="default">
        <Toolbar style={{marginLeft:'auto',marginRight:'auto'}}>
            <a href={company.website} style={{height: '70px'}}>
                <img src={company.logo} height={70} alt={company.name + " logo"} />
            </a>
        </Toolbar>
    </AppBar>
    )
}

export default Nav