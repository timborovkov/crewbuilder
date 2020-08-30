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