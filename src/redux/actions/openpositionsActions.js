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

export function changeOpenPosition(positionId, user, payload, callback) {
    return function(dispatch) {
        Firebase.firestore().collection('company').doc(user.company).collection('openpositions').doc(positionId).update(payload).then(()=>{
            dispatch({type: "OPENPOSITION_CHANGE", payload: {positionId: positionId, content: payload}})
            callback()
        })
    }
}

export function fetchOpenPositionToEdit(positionId) {
    return function(dispatch) {
        dispatch({type: 'SET_OPENPOSITION_TO_EDIT', payload: positionId})
    }
}