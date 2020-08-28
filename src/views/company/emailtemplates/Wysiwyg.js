import React from 'react'
import { connect } from 'react-redux'
import { Editor } from '@tinymce/tinymce-react';

import {changeEmailtemplate} from '../../../redux/actions/emailtemplatesActions' 
import {Button, TextField} from '@material-ui/core'

const Wysiwyg = (props) => {
    const {title, templateId, emailtemplates, user, dispatch} = props

    const handleEditorChange = (content, editor) => {
        dispatch({type: "EMAILTEMPLATE_CHANGE", payload: {new_data: {content: content}, emailtemplateId: templateId}})
    }
    const handleSubjectChange = (subject) => {
        dispatch({type: "EMAILTEMPLATE_CHANGE", payload: {new_data: {subject: subject}, emailtemplateId: templateId}})
    }

    return (
    <div>
        <h2 style={{marginTop: '40px', marginBottom: '10px'}}>{title}</h2>
        <TextField label="Email subject line" fullWidth style={{marginBottom: '10px'}} value={emailtemplates[templateId].subject} onChange={(e)=>handleSubjectChange(e.target.value)}/>
        <Editor
         apiKey="pjh3ym43cmqb8ilf2bb08q87mwzimndi8gspkvfi30p9zy37"
         value={emailtemplates[templateId].content}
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
        <Button variant="contained" style={{marginTop:10}} onClick={()=>{
            dispatch(changeEmailtemplate(templateId, user, emailtemplates[templateId], ()=>{
                alert("Updated")
            }))
        }}>Save</Button>
    </div>
    )
}

export default connect((state) => {
    return {
      user: state.user.user, 
      emailtemplates: state.emailtemplates.emailtemplates,
    }
})(Wysiwyg)