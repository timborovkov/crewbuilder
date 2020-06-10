import Firebase from 'firebase/app'

export function fetchApplicantReviews(applicant) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).collection('reviews').get().then((querySnapshot) => {
            var reviewsFound = {}
            querySnapshot.forEach((reviewdoc)=>{
                reviewsFound[reviewdoc.id] = reviewdoc.data()
            })
            dispatch({type: 'APPLICANTREVIEWES_FETCHED', 'payload': reviewsFound})
        })
    }
}

export function createNewReview(new_review, applicant, user) {
    return function(dispatch) {
        const newReview = {
            ...new_review,
            creator: user.name,
            timestamp: new Date()
        }
        Firebase.firestore().collection('applicants').doc(applicant).collection('reviews').add(newReview).then( (doc) => {
            var thePayload = {}
            thePayload[doc.id] = newReview
            dispatch({type: 'ADD_APPLICANT_REVIEW', payload: thePayload})
        }).catch( error => {
            alert(`Whoops, couldn't create the project: ${error.message}`)
        })
    }
}

export function removeReview(applicant, key) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).collection('reviews').doc(key).delete().then(function() {
            dispatch({type: 'REMOVE_APPLICANT_REVIEW', payload: key})
        }).catch(function(error) {
            console.error("Error removing document: ", error);
        });
    }
}