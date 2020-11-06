import Firebase from 'firebase/app'
import moment from 'moment'

export function fetchChat(applicantId, companyId) {
    return function(dispatch) {
        dispatch({type: 'CHAT_FETCH_START', 'payload': {'applicant': applicantId, 'company': companyId}})
        
        Firebase.firestore().collection("chats").doc(companyId + applicantId).collection("messages").orderBy("timestamp", "asc").get().then((querySnapshot) => {
            var messagesFound = {}
            querySnapshot.forEach((messagedoc)=>{
                messagesFound[messagedoc.id] = messagedoc.data()
            })
            dispatch({type: 'CHAT_FETCHED', 'payload': messagesFound})
        })

    }
}

export function updateMessages(applicantId, companyId) {
    return function(dispatch) {        
        Firebase.firestore().collection("chats").doc(companyId + applicantId).collection("messages").orderBy("timestamp", "asc").get().then((querySnapshot) => {
            var messagesFound = {}
            querySnapshot.forEach((messagedoc)=>{
                messagesFound[messagedoc.id] = messagedoc.data()
            })
            dispatch({type: 'CHAT_FETCHED', 'payload': messagesFound})
        })

    }
}

export function sendNewMessage(newmessage, applicantId, companyId) {
    return function(dispatch) {
        var newMessageContent = {
            message: newmessage,
            sentByCompany: true,
            timestamp: moment().toString()
        }
        Firebase.firestore().collection("chats").doc(companyId + applicantId).collection("messages").add(newMessageContent).then((event)=>{
            dispatch({type: 'ADD_NEW_MESSAGE', 'payload': {id: event.id, content: newMessageContent}})
        }).catch(function(error) {
            console.error("Error adding document: ", error);
        })
    }
}