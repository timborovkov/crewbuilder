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