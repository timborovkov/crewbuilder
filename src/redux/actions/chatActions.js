import Firebase from 'firebase/app'

export function fetchChat(applicantId, companyId) {
    return function(dispatch) {
        dispatch({type: 'CHAT_FETCH_START', 'payload': {'applicantId': applicantId, 'companyId': companyId}})
        
        Firebase.firestore().collection("chats").doc(companyId + applicantId).collection("messages").orderBy("timestamp", "asc").get().then((querySnapshot) => {
            var messagesFound = {}
            querySnapshot.forEach((messagedoc)=>{
                messagesFound[messagedoc.id] = messagedoc.data()
            })
            dispatch({type: 'CHAT_FETCHED', 'payload': messagesFound})
        })

    }
}