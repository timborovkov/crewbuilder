import Firebase from 'firebase/app'
import moment from 'moment'

export function createOpenPosition(position, user) {
    return function(dispatch) {
        var the_position = {...position, release_date: moment().toString()}
        Firebase.firestore().collection('company').doc(user.company).collection('openpositions').add(the_position).then( (doc) => {
            dispatch({type: 'OPENPOSTIONS_ADD', payload: {
                key: doc.id,
                position: the_position
            }});
            alert("New open position added")
        }).catch( error => {
            alert(`Whoops, couldn't create the project: ${error.message}`)
        })
    }
}

export function changeOpenPosition(positionId, user, payload, callback) {
    return function(dispatch) {
        var the_position = {...payload, release_date: moment().toString()}
        Firebase.firestore().collection('company').doc(user.company).collection('openpositions').doc(positionId).update(the_position).then(()=>{
            dispatch({type: "OPENPOSITION_CHANGE", payload: {positionId: positionId, content: the_position}})
            callback()
        })
    }
}

export function fetchOpenPositionToEdit(positionId) {
    return function(dispatch) {
        dispatch({type: 'SET_OPENPOSITION_TO_EDIT', payload: positionId})
    }
}