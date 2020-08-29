const admin = require('firebase-admin')

exports.loginToApplicantPortal = (data, context) => {
    const password = data.password
    const applicantId = data.applicantId

    return admin.firestore().collection("applicants").doc(applicantId).get().then((doc) => {
        if (password === doc.data().portal_password) {
            // Password is correct
            return({
                profile: doc.data(),
                passwordCorrect: true
            })
        } else {
            // Password is incorrect
            return({
                passwordCorrect: false
            })
        }
    }).catch((e)=>{
        console.error(e)
        return({
            passwordCorrect: false
        })
    })
}