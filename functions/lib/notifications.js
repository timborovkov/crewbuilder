const admin = require('firebase-admin')
const functions = require('firebase-functions')
const sgMail = require('@sendgrid/mail')

sgMail.setApiKey(functions.config().sendgrid.key)
const msg = {
  to: '',
  replyTo: functions.config().sendgrid.reply_to,
  from: functions.config().sendgrid.from,
  subject: '',
  html: ''
}

const formatMsg = (themsg, type, changeData, companyId) => {
  // Find replace certain tags

  switch (type) {
    case "thank_you_for_your_application": 
      themsg.html = themsg.html.replace("$applicant_name", changeData.name);
      themsg.html = themsg.html.replace("$applicant_portal_password", changeData.name);
      themsg.html = themsg.html.replace("$applicant_portal", `http://localhost:3000/landingpage/view/${companyId}/portal/${changeData.id}`);
    break;
    default: 

  }

  return themsg
}

exports.newApplicantCreated = (change, context) => {
    const applicantId = context.params.applicantId

    console.log("New application from " + applicantId)

    admin.firestore().collection("company").doc(change.data().company).collection('emailtemplates').doc('thank_you_for_your_application').get().then((doc) => {
      if (!change.data().createdManually) {
        msg.subject = doc.data().subject
        msg.to = change.data().email
        msg.html = doc.data().content
        sgMail.send(formatMsg(msg, 'thank_you_for_your_application', {...change.data(), id: applicantId}, change.data().company)).then((error) => {
          if (error.response) {
            console.error(error.response.body)
          }
          return "success"
        }).catch((error) => {
          if (error.response) {
            console.error(error.response.body)
          }
          return "failed"
        })
        sendNotificationToCompany()
      }
      return true
    }).catch((error)=>{
      console.error(error)
    })

    const sendNotificationToCompany = () => {
      admin.firestore().collection("company").doc(change.data().company).get().then((doc) => {
        msg.subject = 'Application received'
        msg.to = doc.data().contact_email
        msg.html = `
          <p>${doc.data().name} just received a new job application from ${change.data().name}</p>
        `
        sgMail.send(msg).then((error) => {
          if (error.response) {
            console.error(error.response.body)
          }
          return "success"
        }).catch((error) => {
          if (error.response) {
            console.error(error.response.body)
          }
          return "failed"
        })
        return true
      }).catch((error)=>{
        console.error(error)
      })
    }

    return true
}
