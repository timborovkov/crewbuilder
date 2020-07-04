import React from 'react'
import Parser from 'html-react-parser'

const Content = (props) => {
    const landingpage = props.landingpage

    if (landingpage.content) {
        return (
            <div style={{minHeight:550}}>
                {Parser(landingpage.content)}
            </div>
        )
    } else {
        return <div/>
    }
}

export default Content