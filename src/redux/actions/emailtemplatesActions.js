import Firebase from 'firebase/app'

export function changeEmailtemplate(emailtemplateId, user, payload, callback) {
    return function(dispatch) {
        Firebase.firestore().collection('company').doc(user.company).collection('emailtemplates').doc(emailtemplateId).update(payload).then(()=>{
            dispatch({type: "EMAILTEMPLATES_CHANGE", payload: {emailtemplateId: emailtemplateId, content: payload}})
            callback()
        })
    }
}