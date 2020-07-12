const admin = require('firebase-admin')
const sgMail = require('@sendgrid/mail')

sgMail.setApiKey('SENDGRID_API_KEY_REMOVED')
const msg = {
  to: '',
  bcc: ['reply-to@example.com'],
  replyTo: 'reply-to@example.com',
  from: 'noreply@example.com',
  subject: '',
  html: ''
}

exports.newApplicantCreated = (change, context) => {
    const applicantId = context.params.applicantId

    msg.subject = 'Application received'
    msg.to = change.data().email
    msg.html = '<h1>New applicant</h1>'

    sgMail.send(msg).then((error) => {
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
}