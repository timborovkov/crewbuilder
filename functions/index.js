const admin = require('firebase-admin')
const functions = require('firebase-functions')

admin.initializeApp(functions.config().firebase)

const company = require('./lib/company')
exports.updateCompanyMembers = functions
  .firestore
  .document('company/{companyId}')
  .onUpdate(company.updateCompanyMembers)

const notifications = require('./lib/notifications')
exports.notifyNewApplicants = functions
  .firestore
  .document('applicants/{applicantId}')
  .onCreate(notifications.newApplicantCreated)

const applicantPortal = require('./lib/applicantPortal')
exports.loginToApplicantPortal = functions
  .https
  .onCall(applicantPortal.loginToApplicantPortal)
exports.updateApplicantPortal = functions
  .https
  .onCall(applicantPortal.updateApplicantPortal)

const chat = require('./lib/chat')
exports.createChat = functions
  .firestore
  .document('applicants/{applicantId}')
  .onCreate(chat.createChat)
exports.fetchMessagesChat = functions
  .https
  .onCall(chat.fetchMessagesChat)
exports.sendMessageChat = functions
  .https
  .onCall(chat.sendMessageChat)