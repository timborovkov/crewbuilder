const admin = require('firebase-admin')
const sgMail = require('@sendgrid/mail')

sgMail.setApiKey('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')
const msg = {
  to: '',
  bcc: ['tim@tecci.fi'],
  replyTo: 'tim@tecci.fi',
  from: 'noreply@tecci.fi',
  subject: '',
  html: ''
}

const formatMsg = (themsg, type, changeData, companyId) => {
  // TODO: find replace certain tags

  switch (type) {
    case "thank_you_for_your_application": 
      
    break;
    default: 

  }

  return themsg
}

exports.newApplicantCreated = (change, context) => {
    const applicantId = context.params.applicantId

    admin.firestore().collection("company").doc(change.data().company).collection('emailtemplates').doc('thank_you_for_your_application').get().then((doc) => {
      msg.subject = 'Application received'
      msg.to = change.data().email
      msg.html = doc.data().content
      sgMail.send(formatMsg(msg, 'thank_you_for_your_application', change.data(), change.data().company)).then((error) => {
        console.error(error);
        if (error.response) {
          console.error(error.response.body)
        }
        return "success"
      }).catch((error) => {
        console.error(error);
        if (error.response) {
          console.error(error.response.body)
        }
        return "failed"
      })
      return true
    }).catch((error)=>{
      console.error(error)
    })

    return true
}