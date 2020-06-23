import React from 'react'
import { Grid, LinearProgress, CircularProgress, Button } from '@material-ui/core'
import Firebase from 'firebase/app'
import 'firebase/storage'
import FileUploader from 'react-firebase-file-uploader'

const PositionAppliedTo = (props) => {
    const {new_applicant, uploadingCVStatus, uploadingCV, dispatch} = props
    return (<Grid container>
        <Grid item xs={12} style={{paddingTop:20}}>
            <center>
                { new_applicant.cv_url !== '' &&
                    <p>CV Upload complete<br/></p>
                }
            </center>
            <Button variant="contained" component="label" fullWidth>
                Upload applicant CV
                <FileUploader
                    hidden
                    accept="application/pdf"
                    name="new_applicant_cv"
                    randomizeFilename
                    storageRef={Firebase.storage().ref("cv")}
                    onProgress={(progress)=>{
                        dispatch({ 'type': 'APPLICANT_CV_UPLOADING', 'payload': progress })
                    }}
                    onUploadStart={() => {
                        dispatch({ 'type': 'APPLICANT_CV_UPLOADING_START' })
                    }}
                    onUploadSuccess={(filename)=>{
                        Firebase.storage().ref("cv").child(filename).getDownloadURL().then((url) => {
                            dispatch({ 'type': 'APPLICANT_CV_UPLOADING_DONE', 'payload': url})
                        });
                    }}/>
            </Button>
            { uploadingCV ? <center><br/><CircularProgress /><br/><LinearProgress variant="determinate" value={uploadingCVStatus} /></center> : null }
        </Grid>
    </Grid>)
}

export default PositionAppliedTo