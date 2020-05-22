import React from 'react'

const Tasks = (props) => {

    const project = props.project

    return (<div>
        <h2>{project.name}</h2>
    </div>)

}

export default Tasks