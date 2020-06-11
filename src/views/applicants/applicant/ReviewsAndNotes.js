import React from 'react'

import Paper from '@material-ui/core/Paper'
import Button from '@material-ui/core/Button'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField';

import moment from 'moment'

import {createNewReview, removeReview} from '../../../redux/actions/applicantsActions'

const ReviewsAndNotes = (props) => {
    const applicantId = props.applicantId
    const reviews = props.reviews
    const new_review = props.new_review
    const dispatch = props.dispatch
    const user = props.user

    var averageRating = 0;
    var amountOfReviews = 0;
    Object.keys(reviews).map((key)=>{
        amountOfReviews++;
        averageRating += parseInt(reviews[key].rating)
        return true
    })
    averageRating = Math.round(averageRating / amountOfReviews)

    return (
    <Grid container>
        <Grid item xs={12}>
            <h1>Reviews and notes</h1>
            <h2>Average rating: {averageRating} / 10</h2>
        </Grid>
        <Grid item xs={12}>
        {Object.keys(reviews).map((key)=>(
        <Paper key={key} style={{marginBottom:20}}>
            <Grid container style={{padding:20}}>
                <Grid item xs={12}>
                    <p><strong>{reviews[key].creator}</strong></p>
                    <h2>{reviews[key].rating} / 10</h2>
                    <p>{reviews[key].note}</p>
                    <p>{moment(new Date(reviews[key].timestamp.seconds*1000)).format("DD.MM.YYYY HH.mm")}</p>
                    <Button variant="contained" color="secondary" style={{marginTop: 10}} onClick={()=>dispatch(removeReview(applicantId, key))}>Remove</Button>
                </Grid>
            </Grid>
        </Paper>
        ))}
        </Grid>
        <Grid item xs={12}>
            <h4>Leave a review</h4>
            <TextField label="Note" fullWidth multiline rows={4} value={new_review.note} onChange={(e)=>dispatch({type: "NEW_APPLICANT_REVIEW_CHANGE", payload: {note: e.target.value}})} />
        </Grid>
        <Grid item xs={12}>
            <TextField select label="Rating" fullWidth value={new_review.rating} onChange={(e)=>{
                dispatch({type: "NEW_APPLICANT_REVIEW_CHANGE", payload: {rating: e.target.value}})
            }} SelectProps={{
                native: true,
            }} style={{marginTop: 10}}>
                <option key={10} value={10}>{10}</option>
                <option key={9} value={9}>{9}</option>
                <option key={8} value={8}>{8}</option>
                <option key={7} value={7}>{7}</option>
                <option key={6} value={6}>{6}</option>
                <option key={5} value={5}>{5}</option>
                <option key={4} value={4}>{4}</option>
                <option key={3} value={3}>{3}</option>
                <option key={2} value={2}>{2}</option>
                <option key={1} value={1}>{1}</option>
                <option key={0} value={0}>{0}</option>
            </TextField>
        </Grid>
        <Grid item xs={12}>
            <Button variant="contained" color="primary" style={{marginTop: 10}} onClick={()=>dispatch(createNewReview(new_review, applicantId, user))}>Submit</Button>
        </Grid>
    </Grid>
    )
}

export default ReviewsAndNotes