const admin = require('firebase-admin')

exports.createChat = (change, context) => {
    // Create chat
    const applicantId = context.params.applicantId
    const companyId = change.data().company

    admin.firestore().collection("chats").doc(companyId + applicantId).set({
        applicantId: applicantId,
        companyId: companyId
    }).then(function() {
        console.log("Chat created")
        return true
    }).catch(function(error) {
        console.error("Error adding document: ", error);
    })

    return true
}

exports.fetchMessagesChat = (data, context) => {
    // Fetch messages in chat
    const applicantId = data.applicantId
    const companyId = data.company
    const portalPassword = data.portalPassword

    return admin.firestore().collection("applicants").doc(applicantId).get().then(async (applicantdoc) => {
        const promise = new Promise((resolve, reject) => {
            var theResult = {
                passwordCorrect: false,
                messages: {}
            }
            if (portalPassword === applicantdoc.data().portal_password) {
                // Password is correct
                theResult.passwordCorrect = true
                admin.firestore().collection("chats").doc(companyId + applicantId).collection("messages").orderBy("timestamp", "asc").get().then(async (querySnapshot) => {
                    var messagesFound = {}
                    querySnapshot.forEach((messagedoc)=>{
                        messagesFound[messagedoc.id] = messagedoc.data()
                    })
                    theResult.messages = messagesFound
                    resolve(theResult)
                    return true
                }).catch((e)=>{
                    console.error(e)
                    resolve(theResult)
                })
            } else {
                // Password is incorrect
                resolve(theResult)
            }
        })
        const result = await promise
        return result
    }).catch((e)=>{
        console.error(e)
        return false
    })
}

exports.sendMessageChat = (data, context) => {
    // Send message to chat
    const applicantId = data.applicantId
    const companyId = data.company
    const portalPassword = data.portalPassword
    const newMessageContent = data.newMessageContent
    newMessageContent.timestamp = new Date()
    return admin.firestore().collection("applicants").doc(applicantId).get().then(async (applicantdoc) => {
        const promise = new Promise((resolve, reject) => {
            var theResult = {
                passwordCorrect: false,
                sent: false
            }
            if (portalPassword === applicantdoc.data().portal_password) {
                // Password is correct
                theResult.passwordCorrect = true
                admin.firestore().collection("chats").doc(companyId + applicantId).collection("messages").add(newMessageContent).then((event)=>{
                    console.log("New message: " + event.id)
                    return true
                }).catch(function(error) {
                    console.error("Error adding document: ", error);
                })
            } else {
                // Password is incorrect
                resolve(theResult)
            }
        })
        const result = await promise
        return result
    }).catch((e)=>{
        console.error(e)
        return false
    })
}