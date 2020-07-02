import Firebase from 'firebase/app'

export function saveLandingpage(landingpageId, payload) {
    return function(dispatch) {
        Firebase.firestore().collection('landingpages').doc(landingpageId).update(payload).then(()=>{
            dispatch({ 'type': 'LANDINGPAGE_SAVE' })
            alert('saved')
        })
    }
}