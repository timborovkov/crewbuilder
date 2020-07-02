import React from 'react'

import { Editor } from '@tinymce/tinymce-react';

const Wysiwyg = (props) => {
    const {landingpage, dispatch} = props

    const handleEditorChange = (content, editor) => {
        dispatch({type: "CHANGE_LANDINGPAGE", payload: {content: content}})
    }

    return (
    <div>
        <h2>Recruitment page content</h2>
        <Editor
         apiKey="pjh3ym43cmqb8ilf2bb08q87mwzimndi8gspkvfi30p9zy37"
         value={landingpage.content}
         init={{
           height: 500,
           menubar: true,
           plugins: [
             'advlist autolink lists link image charmap print preview anchor',
             'searchreplace visualblocks code fullscreen',
             'insertdatetime media table paste code help wordcount'
           ],
           toolbar:
             'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist checklist | forecolor backcolor casechange permanentpen formatpainter removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media pageembed template link anchor codesample | a11ycheck ltr rtl | showcomments addcomment'
         }}
         onEditorChange={handleEditorChange}
       />
    </div>
    )
}

export default Wysiwyg