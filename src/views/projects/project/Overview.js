import React from 'react'

const Overview = (props) => {

    const project = props.project

    return (<div>
        <h2>{project.name}</h2>
    </div>)

}

export default Overview