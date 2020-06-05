import Firebase from 'firebase/app'

export function createOpenPosition(position, user) {
    return function(dispatch) {
        Firebase.firestore().collection('company').doc(user.company).collection('openpositions').add(position).then( (doc) => {
            dispatch({type: 'OPENPOSTIONS_ADD', payload: {
                key: doc.id,
                position: position
            }});
            alert("New open position added")
        }).catch( error => {
            alert(`Whoops, couldn't create the project: ${error.message}`)
        })
    }
}